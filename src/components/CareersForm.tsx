import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  Send,
  Trash2,
  Upload,
} from 'lucide-react';
import careersData from '../data/careersData.json';
import siteConfig from '../data/siteConfig.json';
import { navigateTo } from '../utils/router';

interface CareersFormProps {
  selectedPosition?: string;
}

interface DocumentSpec {
  id: string;
  inputName: string;
  label: string;
  description: string;
  accept: string;
  formatsLabel: string;
  required: boolean;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  idNumber: string;
  area: string;
  position: string;
  yearsExperience: string;
  primaryExperience: string;
  hasTransport: string;
  coverNote: string;
  popiaConsent: boolean;
  website: string; // Honeypot field
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  idNumber?: string;
  area?: string;
  position?: string;
  yearsExperience?: string;
  primaryExperience?: string;
  hasTransport?: string;
  popiaConsent?: string;
}

const MAX_FILE_BYTES = careersData.documents.maxSizeMB * 1024 * 1024;
const UPLOADABLE_REQUIRED_DOCUMENTS: DocumentSpec[] =
  careersData.documents.required.filter((doc) => doc.id !== 'id_copy');
const ALL_DOCUMENTS: DocumentSpec[] = [
  ...UPLOADABLE_REQUIRED_DOCUMENTS,
  ...careersData.documents.optional,
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getAllowedExtensions(accept: string): string[] {
  return accept
    .split(',')
    .map((ext) => ext.trim().toLowerCase())
    .filter(Boolean);
}

export function CareersForm({ selectedPosition = '' }: CareersFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    idNumber: '',
    area: '',
    position: selectedPosition,
    yearsExperience: '',
    primaryExperience: '',
    hasTransport: '',
    coverNote: '',
    popiaConsent: false,
    website: '',
  });

  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedFilesSummary, setSubmittedFilesSummary] = useState<string[]>([]);
  const [submitError, setSubmitError] = useState<string>('');
  const [showEmailFallback, setShowEmailFallback] = useState(false);

  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    if (selectedPosition) {
      setValues((prev) => ({ ...prev, position: selectedPosition }));
      setErrors((prev) => ({ ...prev, position: undefined }));
    }
  }, [selectedPosition]);

  const isRestrictedSelection =
    values.primaryExperience === careersData.form.restrictedExperienceOption;

  const positionOptions = [
    ...careersData.vacancies.map((v) => v.title),
    careersData.form.generalPoolOption,
  ];

  const handleFileChange = (doc: DocumentSpec, event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files?.[0] || null;
    if (!picked) return;

    const allowedExtensions = getAllowedExtensions(doc.accept);
    const dotIndex = picked.name.lastIndexOf('.');
    const ext = dotIndex >= 0 ? picked.name.slice(dotIndex).toLowerCase() : '';

    if (!allowedExtensions.includes(ext)) {
      setFileErrors((prev) => ({
        ...prev,
        [doc.inputName]: `Unsupported file format. Accepted: ${doc.formatsLabel}.`,
      }));
      setFiles((prev) => ({ ...prev, [doc.inputName]: null }));
      event.target.value = '';
      return;
    }

    if (picked.size > MAX_FILE_BYTES) {
      setFileErrors((prev) => ({
        ...prev,
        [doc.inputName]: `File exceeds the ${careersData.documents.maxSizeMB} MB limit (${formatBytes(picked.size)}).`,
      }));
      setFiles((prev) => ({ ...prev, [doc.inputName]: null }));
      event.target.value = '';
      return;
    }

    setFileErrors((prev) => {
      const next = { ...prev };
      delete next[doc.inputName];
      return next;
    });
    setFiles((prev) => ({ ...prev, [doc.inputName]: picked }));
  };

  const handleRemoveFile = (inputName: string) => {
    setFiles((prev) => ({ ...prev, [inputName]: null }));
    setFileErrors((prev) => {
      const next = { ...prev };
      delete next[inputName];
      return next;
    });
    const inputEl = fileInputRefs.current[inputName];
    if (inputEl) {
      inputEl.value = '';
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const nextFileErrors: Record<string, string> = {};

    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const phoneDigits = values.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 9) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (values.idNumber.trim().length < 6) {
      nextErrors.idNumber = 'Please enter a valid ID or passport number.';
    }

    if (values.area.trim().length < 2) {
      nextErrors.area = 'Please enter the area or suburb you live in.';
    }

    if (!values.position) {
      nextErrors.position = 'Please choose the position you are applying for.';
    }

    if (!values.yearsExperience) {
      nextErrors.yearsExperience = 'Please select your years of technical experience.';
    }

    if (!values.primaryExperience) {
      nextErrors.primaryExperience = 'Please select your primary technical experience.';
    }

    if (!values.hasTransport) {
      nextErrors.hasTransport = 'Please indicate if you have your own reliable transport.';
    }

    if (!values.popiaConsent) {
      nextErrors.popiaConsent = 'Please confirm POPIA consent before submitting.';
    }

    for (const doc of UPLOADABLE_REQUIRED_DOCUMENTS) {
      if (!files[doc.inputName]) {
        nextFileErrors[doc.inputName] = `Please attach your ${doc.label}.`;
      }
    }

    setErrors(nextErrors);
    setFileErrors((prev) => ({ ...prev, ...nextFileErrors }));

    return (
      Object.keys(nextErrors).length === 0 &&
      Object.keys(nextFileErrors).length === 0
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setShowEmailFallback(false);

    if (isRestrictedSelection) {
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('fullName', values.fullName.trim());
      formData.append('phone', values.phone.trim());
      formData.append('email', values.email.trim());
      formData.append('idNumber', values.idNumber.trim());
      formData.append('area', values.area.trim());
      formData.append('position', values.position);
      formData.append('yearsExperience', values.yearsExperience);
      formData.append('primaryExperience', values.primaryExperience);
      formData.append('hasTransport', values.hasTransport);
      formData.append('coverNote', values.coverNote.trim());
      formData.append('popiaConsent', String(values.popiaConsent));
      formData.append('website', values.website);

      const attachedNames: string[] = [];
      for (const doc of ALL_DOCUMENTS) {
        const file = files[doc.inputName];
        if (file) {
          formData.append(doc.inputName, file, file.name);
          attachedNames.push(`${doc.label}: ${file.name}`);
        }
      }

      const response = await fetch('/api/careers.php', {
        method: 'POST',
        body: formData,
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setSubmitError(careersData.form.fallbackErrorMessage);
        setShowEmailFallback(true);
        return;
      }

      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        setSubmitError(result.error || careersData.form.fallbackErrorMessage);
        setShowEmailFallback(response.status >= 500 || response.status === 404);
        return;
      }

      setSubmittedFilesSummary(attachedNames);
      setSubmitted(true);
    } catch {
      setSubmitError(careersData.form.fallbackErrorMessage);
      setShowEmailFallback(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Technician Application: ${values.position || 'Technical Team'} - ${values.fullName || 'Candidate'}`
  );
  const mailtoBody = encodeURIComponent(
    `Full Name: ${values.fullName}\nPhone: ${values.phone}\nEmail: ${values.email}\nID / Passport: ${values.idNumber}\nArea / Suburb: ${values.area}\nPosition: ${values.position}\nYears of Technical Experience: ${values.yearsExperience}\nPrimary Technical Experience: ${values.primaryExperience}\nOwn Reliable Transport: ${values.hasTransport}\n\nCover Note:\n${values.coverNote || 'N/A'}\n\nPlease find my CV, ID, PSIRA certificate, driver's licence, and supporting documents attached.`
  );

  if (submitted) {
    return (
      <div
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 space-y-5"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-xl font-extrabold text-[#082452]">
              {careersData.form.successTitle}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed">
              {careersData.form.successMessage}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 p-4 sm:p-5 text-sm text-slate-700 space-y-1.5">
          <p>
            <span className="font-semibold text-slate-900">Applicant:</span> {values.fullName}
          </p>
          <p>
            <span className="font-semibold text-slate-900">Position:</span> {values.position}
          </p>
          <p>
            <span className="font-semibold text-slate-900">Primary Experience:</span>{' '}
            {values.primaryExperience} ({values.yearsExperience})
          </p>
          <p>
            <span className="font-semibold text-slate-900">Suburb:</span> {values.area}
          </p>
          {submittedFilesSummary.length > 0 && (
            <div className="pt-2 border-t border-slate-100">
              <p className="font-semibold text-slate-900 mb-1">Attached Documents:</p>
              <ul className="list-disc pl-5 space-y-0.5">
                {submittedFilesSummary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setSubmittedFilesSummary([]);
            setValues({
              fullName: '',
              phone: '',
              email: '',
              idNumber: '',
              area: '',
              position: '',
              yearsExperience: '',
              primaryExperience: '',
              hasTransport: '',
              coverNote: '',
              popiaConsent: false,
              website: '',
            });
            setFiles({});
            setFileErrors({});
            setErrors({});
          }}
          className="min-h-[44px] text-sm font-bold text-[#0e4da4] hover:text-[#082452] underline underline-offset-4 cursor-pointer"
        >
          Submit another application
        </button>
      </div>
    );
  }

  const fields = careersData.form.fields;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Hidden anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="careers-website">Website</label>
        <input
          id="careers-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues({ ...values, website: e.target.value })}
        />
      </div>

      {/* Personal & Contact Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="careers-full-name"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.fullNameLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="careers-full-name"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            placeholder={fields.fullNamePlaceholder}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'careers-full-name-error' : undefined}
            className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.fullName ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.fullName && (
            <p id="careers-full-name-error" role="alert" className="mt-1 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="careers-phone"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.phoneLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="careers-phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder={fields.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'careers-phone-error' : undefined}
            className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.phone ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.phone && (
            <p id="careers-phone-error" role="alert" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="careers-email"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.emailLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="careers-email"
            type="email"
            required
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder={fields.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'careers-email-error' : undefined}
            className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.email ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.email && (
            <p id="careers-email-error" role="alert" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="careers-id-number"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.idNumberLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="careers-id-number"
            type="text"
            required
            value={values.idNumber}
            onChange={(e) => setValues({ ...values, idNumber: e.target.value })}
            placeholder={fields.idNumberPlaceholder}
            aria-invalid={Boolean(errors.idNumber)}
            aria-describedby={errors.idNumber ? 'careers-id-number-error' : undefined}
            className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.idNumber ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.idNumber && (
            <p id="careers-id-number-error" role="alert" className="mt-1 text-xs text-red-600">
              {errors.idNumber}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="careers-area"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.areaLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="careers-area"
            type="text"
            required
            value={values.area}
            onChange={(e) => setValues({ ...values, area: e.target.value })}
            placeholder={fields.areaPlaceholder}
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? 'careers-area-error' : undefined}
            className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.area ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.area && (
            <p id="careers-area-error" role="alert" className="mt-1 text-xs text-red-600">
              {errors.area}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="careers-position"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.positionLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <select
            id="careers-position"
            required
            value={values.position}
            onChange={(e) => setValues({ ...values, position: e.target.value })}
            aria-invalid={Boolean(errors.position)}
            aria-describedby={errors.position ? 'careers-position-error' : undefined}
            className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.position ? 'border-red-500' : 'border-slate-300'
            }`}
          >
            <option value="">{fields.positionPlaceholder}</option>
            {positionOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.position && (
            <p id="careers-position-error" role="alert" className="mt-1 text-xs text-red-600">
              {errors.position}
            </p>
          )}
        </div>
      </div>

      {/* Technical Background */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="careers-years-experience"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.yearsExperienceLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <select
            id="careers-years-experience"
            required
            value={values.yearsExperience}
            onChange={(e) => setValues({ ...values, yearsExperience: e.target.value })}
            aria-invalid={Boolean(errors.yearsExperience)}
            aria-describedby={
              errors.yearsExperience ? 'careers-years-experience-error' : undefined
            }
            className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.yearsExperience ? 'border-red-500' : 'border-slate-300'
            }`}
          >
            <option value="">{fields.yearsExperiencePlaceholder}</option>
            {careersData.form.yearsExperienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.yearsExperience && (
            <p
              id="careers-years-experience-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {errors.yearsExperience}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="careers-transport"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            {fields.transportLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <div
            id="careers-transport"
            role="radiogroup"
            aria-describedby={errors.hasTransport ? 'careers-transport-error' : undefined}
            className="grid grid-cols-2 gap-3"
          >
            {careersData.form.transportOptions.map((option) => {
              const checked = values.hasTransport === option;
              return (
                <label
                  key={option}
                  className={`min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-semibold flex items-center gap-2.5 cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#082452] bg-[#f4f8fc] text-[#082452]'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="hasTransport"
                    value={option}
                    checked={checked}
                    onChange={(e) => setValues({ ...values, hasTransport: e.target.value })}
                    className="w-4 h-4 accent-[#082452]"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
          {errors.hasTransport && (
            <p id="careers-transport-error" role="alert" className="mt-1 text-xs text-red-600">
              {errors.hasTransport}
            </p>
          )}
        </div>
      </div>

      {/* Primary Technical Experience */}
      <div>
        <label
          htmlFor="careers-primary-experience"
          className="block text-sm font-semibold text-slate-800 mb-1.5"
        >
          {fields.primaryExperienceLabel} <span className="text-[#0e4da4]">*</span>
        </label>
        <select
          id="careers-primary-experience"
          required
          value={values.primaryExperience}
          onChange={(e) => setValues({ ...values, primaryExperience: e.target.value })}
          aria-invalid={Boolean(errors.primaryExperience)}
          aria-describedby={
            errors.primaryExperience
              ? 'careers-primary-experience-error'
              : isRestrictedSelection
              ? 'careers-primary-experience-notice'
              : undefined
          }
          className={`min-h-[44px] w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
            errors.primaryExperience ? 'border-red-500' : 'border-slate-300'
          }`}
        >
          <option value="">{fields.primaryExperiencePlaceholder}</option>
          {careersData.form.primaryExperienceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.primaryExperience && (
          <p
            id="careers-primary-experience-error"
            role="alert"
            className="mt-1 text-xs text-red-600"
          >
            {errors.primaryExperience}
          </p>
        )}

        {isRestrictedSelection && (
          <div
            id="careers-primary-experience-notice"
            role="status"
            aria-live="polite"
            className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-amber-950"
          >
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2 text-sm leading-relaxed">
              <p className="font-semibold">{careersData.form.restrictedNotice.message}</p>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/contact');
                }}
                className="inline-flex items-center font-bold text-[#082452] underline underline-offset-4 hover:text-[#0e4da4]"
              >
                {careersData.form.restrictedNotice.contactLinkLabel}
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Cover Note */}
      <div>
        <label
          htmlFor="careers-cover-note"
          className="block text-sm font-semibold text-slate-800 mb-1.5"
        >
          {fields.coverNoteLabel}
        </label>
        <textarea
          id="careers-cover-note"
          rows={4}
          value={values.coverNote}
          onChange={(e) => setValues({ ...values, coverNote: e.target.value })}
          placeholder={fields.coverNotePlaceholder}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6]"
        />
      </div>

      {/* Supporting Documents */}
      <div className="space-y-4 pt-2 border-t border-slate-200">
        <div>
          <h3 className="text-lg font-extrabold text-[#082452]">Supporting Documents</h3>
          <p className="text-sm text-slate-600 mt-0.5">
            {careersData.checklistSection.acceptedFormatsNote}
          </p>
        </div>

        <div className="space-y-3">
          {ALL_DOCUMENTS.map((doc) => {
            const selectedFile = files[doc.inputName];
            const slotError = fileErrors[doc.inputName];
            const inputId = `careers-file-${doc.id}`;
            const isDisabled = isRestrictedSelection || isSubmitting;

            return (
              <div
                key={doc.id}
                className={`rounded-lg border p-4 transition-colors ${
                  isRestrictedSelection
                    ? 'border-slate-200 bg-slate-100/70 opacity-65'
                    : slotError
                    ? 'border-red-400 bg-red-50/40'
                    : 'border-slate-200 bg-[#f4f8fc]/70'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor={inputId}
                        className="text-sm font-bold text-[#082452] leading-snug"
                      >
                        {doc.label}
                      </label>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide ${
                          doc.required
                            ? 'bg-[#082452] text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {doc.required ? 'Required' : 'Optional'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{doc.formatsLabel}</p>
                  </div>

                  <div className="shrink-0">
                    <input
                      ref={(el) => {
                        fileInputRefs.current[doc.inputName] = el;
                      }}
                      id={inputId}
                      name={doc.inputName}
                      type="file"
                      accept={doc.accept}
                      disabled={isDisabled}
                      onChange={(e) => handleFileChange(doc, e)}
                      aria-invalid={Boolean(slotError)}
                      aria-describedby={slotError ? `${inputId}-error` : undefined}
                      className="sr-only peer"
                    />
                    <label
                      htmlFor={isDisabled ? undefined : inputId}
                      aria-disabled={isDisabled}
                      className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#00b8e6] ${
                        isDisabled
                          ? 'border-slate-300 bg-slate-200 text-slate-500 cursor-not-allowed'
                          : 'border-slate-300 bg-white text-[#082452] hover:border-[#082452] hover:bg-slate-50 cursor-pointer'
                      }`}
                    >
                      <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{selectedFile ? 'Replace File' : 'Upload File'}</span>
                    </label>
                  </div>
                </div>

                {selectedFile && (
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-white border border-slate-200 px-3 py-2 text-sm">
                    <div className="flex items-center gap-2 min-w-0 text-slate-800">
                      <FileText className="w-4 h-4 text-[#0e4da4] shrink-0" aria-hidden="true" />
                      <span className="font-medium truncate">{selectedFile.name}</span>
                      <span className="text-xs text-slate-500 shrink-0 tabular-nums">
                        ({formatBytes(selectedFile.size)})
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleRemoveFile(doc.inputName)}
                      aria-label={`Remove ${selectedFile.name}`}
                      className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}

                {slotError && (
                  <p
                    id={`${inputId}-error`}
                    role="alert"
                    aria-live="polite"
                    className="mt-2 text-xs font-medium text-red-600"
                  >
                    {slotError}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* POPIA Consent */}
      <div className="pt-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            id="careers-popia-consent"
            type="checkbox"
            checked={values.popiaConsent}
            onChange={(e) => setValues({ ...values, popiaConsent: e.target.checked })}
            aria-invalid={Boolean(errors.popiaConsent)}
            aria-describedby={errors.popiaConsent ? 'careers-popia-error' : undefined}
            className="mt-1 w-5 h-5 rounded border-slate-300 accent-[#082452] shrink-0"
          />
          <span className="text-sm text-slate-700 leading-relaxed">
            {fields.popiaLabel} <span className="text-[#0e4da4]">*</span>
          </span>
        </label>
        {errors.popiaConsent && (
          <p
            id="careers-popia-error"
            role="alert"
            aria-live="polite"
            className="mt-1.5 text-xs text-red-600"
          >
            {errors.popiaConsent}
          </p>
        )}
      </div>

      {/* Submission Error / Preview Fallback */}
      {submitError && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-red-200 bg-red-50 p-4 sm:p-5 space-y-3 text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-sm">
              <p className="font-bold">{careersData.form.fallbackErrorTitle}</p>
              <p className="leading-relaxed">{submitError}</p>
            </div>
          </div>

          {showEmailFallback && (
            <a
              href={`mailto:${siteConfig.contact.careersEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email your application to {siteConfig.contact.careersEmail}</span>
            </a>
          )}
        </div>
      )}

      {/* Submit Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          disabled={isRestrictedSelection || isSubmitting}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 text-base font-bold shadow-xs transition-colors cursor-pointer disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{careersData.form.submittingLabel}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{careersData.form.submitLabel}</span>
            </>
          )}
        </button>

        <p className="text-xs text-slate-600 tabular-nums">
          Recruitment desk:{' '}
          <a
            href={siteConfig.contact.careersEmailHref}
            className="font-semibold text-[#0e4da4] hover:underline"
          >
            {siteConfig.contact.careersEmail}
          </a>
        </p>
      </div>
    </form>
  );
}
