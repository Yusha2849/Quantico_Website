<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const CAREERS_RECIPIENT_EMAIL = 'info@quanticosecurity.co.za';
const CAREERS_FROM_EMAIL = 'noreply@quanticosecurity.co.za';
const MAX_FILE_BYTES = 5242880; // 5 MB per file
const MAX_TOTAL_ATTACHMENT_BYTES = 26214400; // 25 MB total attachments
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 900; // 15 minutes
const RESTRICTED_EXPERIENCE = 'Security Guard / Armed Response / Patrol';

function respond(int $status, bool $ok, string $error = ''): void
{
    http_response_code($status);
    if ($ok) {
        echo json_encode(['ok' => true]);
    } else {
        echo json_encode(['ok' => false, 'error' => $error]);
    }
    exit;
}

function clean_single_line(?string $value, int $maxLength = 250): string
{
    if ($value === null) {
        return '';
    }
    $stripped = str_replace(["\r", "\n", "\0"], ' ', trim($value));
    $stripped = preg_replace('/\s+/', ' ', $stripped) ?? '';
    return mb_substr($stripped, 0, $maxLength, 'UTF-8');
}

function clean_multiline(?string $value, int $maxLength = 3000): string
{
    if ($value === null) {
        return '';
    }
    $cleaned = str_replace("\0", '', trim($value));
    return mb_substr($cleaned, 0, $maxLength, 'UTF-8');
}

function enforce_rate_limit(): void
{
    $remoteIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $key = hash('sha256', 'quantico_careers_' . $remoteIp);
    $rateFile = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . $key . '.json';

    $handle = @fopen($rateFile, 'c+');
    if ($handle === false) {
        return; // Fail open if temp directory is unavailable
    }

    if (flock($handle, LOCK_EX)) {
        $raw = stream_get_contents($handle);
        $timestamps = is_string($raw) && $raw !== '' ? json_decode($raw, true) : [];
        if (!is_array($timestamps)) {
            $timestamps = [];
        }

        $now = time();
        $recent = array_values(array_filter(
            $timestamps,
            static fn($ts): bool => is_int($ts) && ($now - $ts) < RATE_LIMIT_WINDOW_SECONDS
        ));

        if (count($recent) >= RATE_LIMIT_MAX_ATTEMPTS) {
            flock($handle, LOCK_UN);
            fclose($handle);
            respond(429, false, 'Too many applications submitted from your connection. Please wait 15 minutes and try again.');
        }

        $recent[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, json_encode($recent));
        fflush($handle);
        flock($handle, LOCK_UN);
    }

    fclose($handle);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

$contentLength = isset($_SERVER['CONTENT_LENGTH']) ? (int) $_SERVER['CONTENT_LENGTH'] : 0;
if ($contentLength > (MAX_TOTAL_ATTACHMENT_BYTES + 2097152)) {
    respond(413, false, 'Uploaded files exceed the maximum allowed total upload size.');
}

enforce_rate_limit();

// Honeypot field check
$honeypot = trim((string) ($_POST['website'] ?? ''));
if ($honeypot !== '') {
    respond(400, false, 'Unable to process application submission.');
}

$fullName = clean_single_line($_POST['fullName'] ?? '', 120);
$phone = clean_single_line($_POST['phone'] ?? '', 40);
$email = clean_single_line($_POST['email'] ?? '', 160);
$idNumber = clean_single_line($_POST['idNumber'] ?? '', 60);
$area = clean_single_line($_POST['area'] ?? '', 120);
$position = clean_single_line($_POST['position'] ?? '', 160);
$yearsExperience = clean_single_line($_POST['yearsExperience'] ?? '', 80);
$primaryExperience = clean_single_line($_POST['primaryExperience'] ?? '', 120);
$hasTransport = clean_single_line($_POST['hasTransport'] ?? '', 20);
$coverNote = clean_multiline($_POST['coverNote'] ?? '', 2500);
$popiaConsent = clean_single_line($_POST['popiaConsent'] ?? '', 10);

if (strcasecmp($primaryExperience, RESTRICTED_EXPERIENCE) === 0) {
    respond(400, false, 'Quantico is currently recruiting qualified electronic security technicians only. Applications for guarding or armed-response positions cannot be accepted.');
}

if (mb_strlen($fullName, 'UTF-8') < 2) {
    respond(400, false, 'Please enter your full name.');
}

$phoneDigits = preg_replace('/[^\d+]/', '', $phone) ?? '';
if (strlen($phoneDigits) < 9) {
    respond(400, false, 'Please enter a valid contact phone number.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, false, 'Please enter a valid email address.');
}

if (mb_strlen($idNumber, 'UTF-8') < 6) {
    respond(400, false, 'Please enter a valid ID or passport number.');
}

if (mb_strlen($area, 'UTF-8') < 2) {
    respond(400, false, 'Please enter the area or suburb you live in.');
}

if ($position === '') {
    respond(400, false, 'Please select the position you are applying for.');
}

if ($yearsExperience === '') {
    respond(400, false, 'Please select your years of technical experience.');
}

if ($primaryExperience === '') {
    respond(400, false, 'Please select your primary technical experience.');
}

if (!in_array($hasTransport, ['Yes', 'No'], true)) {
    respond(400, false, 'Please indicate whether you have your own reliable transport.');
}

if ($popiaConsent !== 'true') {
    respond(400, false, 'POPIA consent is required to submit your application.');
}

$documentSlots = [
    'cv' => [
        'label' => 'Curriculum Vitae (CV)',
        'required' => true,
        'extensions' => ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'],
        'mimes' => [
            'application/pdf',
            'image/jpeg',
            'image/png',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/zip',
            'application/x-ole-storage',
        ],
    ],
    'id_copy' => [
        'label' => 'Certified ID / Passport & Work Permit',
        'required' => true,
        'extensions' => ['pdf', 'jpg', 'jpeg', 'png'],
        'mimes' => ['application/pdf', 'image/jpeg', 'image/png'],
    ],
    'psira_cert' => [
        'label' => 'PSIRA Registration Certificate',
        'required' => true,
        'extensions' => ['pdf', 'jpg', 'jpeg', 'png'],
        'mimes' => ['application/pdf', 'image/jpeg', 'image/png'],
    ],
    'drivers_licence' => [
        'label' => "Valid Driver's Licence (Front & Back)",
        'required' => true,
        'extensions' => ['pdf', 'jpg', 'jpeg', 'png'],
        'mimes' => ['application/pdf', 'image/jpeg', 'image/png'],
    ],
    'trade_certs' => [
        'label' => 'Technical / Trade Qualifications',
        'required' => false,
        'extensions' => ['pdf', 'jpg', 'jpeg', 'png'],
        'mimes' => ['application/pdf', 'image/jpeg', 'image/png'],
    ],
    'references' => [
        'label' => 'Reference Letters',
        'required' => false,
        'extensions' => ['pdf', 'jpg', 'jpeg', 'png'],
        'mimes' => ['application/pdf', 'image/jpeg', 'image/png'],
    ],
    'police_clearance' => [
        'label' => 'Police Clearance Certificate',
        'required' => false,
        'extensions' => ['pdf', 'jpg', 'jpeg', 'png'],
        'mimes' => ['application/pdf', 'image/jpeg', 'image/png'],
    ],
];

$finfo = function_exists('finfo_open') ? finfo_open(FILEINFO_MIME_TYPE) : false;
$attachments = [];
$totalAttachmentBytes = 0;

foreach ($documentSlots as $fieldName => $rules) {
    if (!isset($_FILES[$fieldName]) || $_FILES[$fieldName]['error'] === UPLOAD_ERR_NO_FILE) {
        if ($rules['required']) {
            if ($finfo !== false) {
                finfo_close($finfo);
            }
            respond(400, false, 'Missing required document: ' . $rules['label'] . '.');
        }
        continue;
    }

    $file = $_FILES[$fieldName];
    if (!is_array($file) || !isset($file['error'], $file['tmp_name'], $file['name'], $file['size'])) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, 'Invalid upload data for ' . $rules['label'] . '.');
    }

    if ($file['error'] === UPLOAD_ERR_INI_SIZE || $file['error'] === UPLOAD_ERR_FORM_SIZE) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, $rules['label'] . ' exceeds the 5 MB file size limit.');
    }

    if ($file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, 'Upload failed for ' . $rules['label'] . '. Please try again.');
    }

    $size = (int) $file['size'];
    if ($size <= 0 || $size > MAX_FILE_BYTES) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, $rules['label'] . ' must be between 1 byte and 5 MB.');
    }

    $totalAttachmentBytes += $size;
    if ($totalAttachmentBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, 'Combined file uploads exceed the maximum allowed total size of 25 MB.');
    }

    $originalName = basename((string) $file['name']);
    $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
    if (!in_array($ext, $rules['extensions'], true)) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, $rules['label'] . ' has an unsupported file extension (.' . $ext . ').');
    }

    $detectedMime = $finfo !== false ? (string) finfo_file($finfo, $file['tmp_name']) : (string) ($file['type'] ?? '');
    if ($detectedMime === '' || !in_array($detectedMime, $rules['mimes'], true)) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, $rules['label'] . ' file contents do not match an allowed format.');
    }

    // Extra guard: only allow zip/ole container MIME when paired with doc/docx extension on CV
    if (in_array($detectedMime, ['application/zip', 'application/x-ole-storage'], true) && !in_array($ext, ['doc', 'docx'], true)) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(400, false, $rules['label'] . ' file contents do not match an allowed format.');
    }

    $safeFileName = preg_replace('/[^A-Za-z0-9._-]/', '_', $originalName) ?? ($fieldName . '.' . $ext);
    if ($safeFileName === '' || $safeFileName === '.' || $safeFileName === '..') {
        $safeFileName = $fieldName . '.' . $ext;
    }

    $content = @file_get_contents($file['tmp_name']);
    if ($content === false) {
        if ($finfo !== false) {
            finfo_close($finfo);
        }
        respond(500, false, 'Could not read uploaded file ' . $rules['label'] . '.');
    }

    $attachments[] = [
        'slotLabel' => $rules['label'],
        'filename' => $fieldName . '_' . $safeFileName,
        'mime' => $detectedMime,
        'content' => $content,
    ];
}

if ($finfo !== false) {
    finfo_close($finfo);
}

$boundary = '=_QuanticoCareers_' . bin2hex(random_bytes(16));
$subjectPosition = str_replace(["\r", "\n"], ' ', $position);
$subjectName = str_replace(["\r", "\n"], ' ', $fullName);
$subject = 'Quantico Careers Application: ' . $subjectPosition . ' - ' . $subjectName;

$headers = [
    'MIME-Version: 1.0',
    'From: Quantico Security Website <' . CAREERS_FROM_EMAIL . '>',
    'Reply-To: ' . $email,
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
    'X-Mailer: PHP/' . phpversion(),
];

$textBody = "New Technician Application Received\r\n"
    . "====================================\r\n\r\n"
    . "Full Name: {$fullName}\r\n"
    . "Phone / Mobile: {$phone}\r\n"
    . "Email: {$email}\r\n"
    . "ID / Passport Number: {$idNumber}\r\n"
    . "Area / Suburb: {$area}\r\n"
    . "Position Applying For: {$position}\r\n"
    . "Years of Technical Experience: {$yearsExperience}\r\n"
    . "Primary Technical Experience: {$primaryExperience}\r\n"
    . "Own Reliable Transport: {$hasTransport}\r\n"
    . "POPIA Consent Confirmed: Yes\r\n"
    . "Submitted At (UTC): " . gmdate('Y-m-d H:i:s') . "\r\n\r\n"
    . "Cover Note:\r\n"
    . ($coverNote !== '' ? $coverNote : 'None provided.') . "\r\n\r\n"
    . "Attached Documents (" . count($attachments) . "):\r\n";

foreach ($attachments as $att) {
    $textBody .= "- {$att['slotLabel']}: {$att['filename']}\r\n";
}

$mimeBody = "--{$boundary}\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: 8bit\r\n\r\n"
    . $textBody . "\r\n\r\n";

foreach ($attachments as $att) {
    $encoded = chunk_split(base64_encode($att['content']));
    $safeMime = str_replace(["\r", "\n"], '', $att['mime']);
    $safeName = str_replace(["\r", "\n", '"'], '', $att['filename']);
    $mimeBody .= "--{$boundary}\r\n"
        . "Content-Type: {$safeMime}; name=\"{$safeName}\"\r\n"
        . "Content-Transfer-Encoding: base64\r\n"
        . "Content-Disposition: attachment; filename=\"{$safeName}\"\r\n\r\n"
        . $encoded . "\r\n";
}

$mimeBody .= "--{$boundary}--\r\n";

$sent = @mail(CAREERS_RECIPIENT_EMAIL, $subject, $mimeBody, implode("\r\n", $headers));
if (!$sent) {
    respond(500, false, 'The server could not send the application email at this time. Please email your documents directly.');
}

respond(200, true);
