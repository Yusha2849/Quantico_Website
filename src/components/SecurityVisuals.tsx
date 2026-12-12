import { MapPin, ShieldCheck } from 'lucide-react';
import contactData from '../data/contactData.json';
import siteConfig from '../data/siteConfig.json';

export function HomeHeroArchitectureVisual() {
  return (
    <div className="relative w-full h-full min-h-[280px] rounded-xl overflow-hidden bg-[#061b3d] border border-white/10">
      <svg
        viewBox="0 0 640 420"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Modern commercial and residential architectural facade protected by a mounted CCTV camera"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#07224d" />
            <stop offset="55%" stopColor="#0b3675" />
            <stop offset="100%" stopColor="#051734" />
          </linearGradient>
          <linearGradient id="glassWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="beamGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#14d0fa" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#14d0fa" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="640" height="420" fill="url(#skyGrad)" />

        {/* Subtle architectural grid lines */}
        <g stroke="#1e4b8f" strokeWidth="1" opacity="0.35">
          <line x1="0" y1="340" x2="640" y2="340" />
          <line x1="80" y1="0" x2="80" y2="420" />
          <line x1="320" y1="0" x2="320" y2="420" />
          <line x1="560" y1="0" x2="560" y2="420" />
        </g>

        {/* Modern multi-level building structure */}
        <polygon points="70,340 70,155 310,95 310,340" fill="#0f294d" stroke="#245291" strokeWidth="1.5" />
        <polygon points="310,340 310,95 570,130 570,340" fill="#0a1f3d" stroke="#1d447a" strokeWidth="1.5" />
        <rect x="45" y="340" width="550" height="14" fill="#132d54" />

        {/* Glowing warm glass windows */}
        <g>
          <polygon points="95,180 185,158 185,222 95,234" fill="url(#glassWarm)" />
          <polygon points="200,154 290,132 290,210 200,220" fill="url(#glassWarm)" />
          <polygon points="95,250 185,242 185,325 95,325" fill="url(#glassWarm)" opacity="0.82" />
          <polygon points="200,240 290,232 290,325 200,325" fill="url(#glassWarm)" opacity="0.72" />
          <rect x="335" y="150" width="95" height="72" rx="2" fill="url(#glassWarm)" opacity="0.85" />
          <rect x="448" y="160" width="95" height="62" rx="2" fill="#1b437a" stroke="#2f66ad" strokeWidth="1" />
          <rect x="335" y="242" width="208" height="83" rx="2" fill="#12315c" stroke="#285694" strokeWidth="1" />
        </g>

        {/* Camera field-of-view cone */}
        <polygon points="498,92 170,285 360,340" fill="url(#beamGlow)" />

        {/* Mounted Bullet CCTV Camera (top-right) */}
        <g transform="translate(475, 42)">
          <rect x="66" y="28" width="22" height="34" rx="3" fill="#cbd5e1" />
          <path d="M50 45 L72 45" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
          <g transform="rotate(-18 35 28)">
            <rect x="0" y="12" width="58" height="24" rx="5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
            <rect x="5" y="10" width="54" height="7" rx="3" fill="#e2e8f0" />
            <ellipse cx="4" cy="24" rx="5" ry="10" fill="#0f172a" />
            <circle cx="4" cy="24" r="3" fill="#14d0fa" />
          </g>
        </g>

        {/* Perimeter ground illumination */}
        <rect x="0" y="354" width="640" height="66" fill="#041126" />
        <ellipse cx="180" cy="364" rx="110" ry="10" fill="#fbbf24" opacity="0.16" />
        <ellipse cx="420" cy="364" rx="110" ry="10" fill="#14d0fa" opacity="0.14" />
      </svg>
    </div>
  );
}

export function ResidentialHeroVisual() {
  return (
    <div className="relative w-full h-full min-h-[260px] rounded-xl overflow-hidden bg-[#061b3d] border border-white/10">
      <svg
        viewBox="0 0 600 380"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Modern family residence protected with perimeter security and dome CCTV surveillance"
      >
        <defs>
          <linearGradient id="resSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#07224d" />
            <stop offset="100%" stopColor="#0d3d85" />
          </linearGradient>
          <linearGradient id="homeGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        <rect width="600" height="380" fill="url(#resSky)" />

        {/* Residence silhouette */}
        <polygon points="75,305 75,180 260,120 445,165 445,305" fill="#0d2547" stroke="#2a5a9e" strokeWidth="1.5" />
        <rect x="40" y="210" width="120" height="95" fill="#123059" stroke="#2a5a9e" strokeWidth="1.5" />
        <rect x="330" y="220" width="160" height="85" fill="#0a1c38" stroke="#224a85" strokeWidth="1.5" />

        {/* Glowing warm residential windows */}
        <rect x="195" y="165" width="115" height="58" rx="3" fill="url(#homeGlow)" />
        <rect x="195" y="236" width="115" height="62" rx="3" fill="url(#homeGlow)" opacity="0.85" />
        <rect x="60" y="232" width="76" height="52" rx="3" fill="url(#homeGlow)" opacity="0.75" />

        {/* Perimeter wall & electric fence wires */}
        <rect x="20" y="305" width="560" height="35" fill="#163561" />
        <g stroke="#14d0fa" strokeWidth="1.2" opacity="0.7">
          <line x1="20" y1="288" x2="580" y2="288" />
          <line x1="20" y1="294" x2="580" y2="294" />
          <line x1="20" y1="300" x2="580" y2="300" />
        </g>

        {/* Mounted Dome CCTV Camera top-right */}
        <g transform="translate(465, 22)">
          <rect x="0" y="0" width="105" height="16" rx="4" fill="#e2e8f0" />
          <rect x="16" y="16" width="72" height="22" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M24 38 A28 28 0 0 0 80 38 Z" fill="#0f172a" />
          <circle cx="52" cy="50" r="10" fill="#1e293b" stroke="#14d0fa" strokeWidth="2" />
          <circle cx="52" cy="50" r="4" fill="#14d0fa" />
        </g>

        <rect x="0" y="340" width="600" height="40" fill="#041126" />
      </svg>
    </div>
  );
}

export function MobileLiveCctvPreview() {
  const feeds = [
    { channel: 'CH 01', zone: 'Driveway Gate', time: 'LIVE' },
    { channel: 'CH 02', zone: 'Front Patio', time: 'LIVE' },
    { channel: 'CH 03', zone: 'East Perimeter', time: 'LIVE' },
    { channel: 'CH 04', zone: 'Office Reception', time: 'LIVE' },
  ];

  return (
    <div className="relative mx-auto max-w-md rounded-2xl bg-gradient-to-br from-[#082452] to-[#0e4da4] p-6 sm:p-8 shadow-xl border border-slate-200">
      <div className="mx-auto max-w-[300px] rounded-[28px] bg-[#050d1a] p-3 border-2 border-slate-700 shadow-2xl">
        {/* Phone speaker bar */}
        <div className="w-16 h-1.5 bg-slate-700 rounded-full mx-auto mb-3" />

        {/* Screen header */}
        <div className="bg-[#0b1f3d] rounded-2xl p-3 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-200 px-1">
            <span className="font-semibold text-white">Quantico Mobile View</span>
            <span className="text-[#14d0fa] font-medium tabular-nums">4/4 HD</span>
          </div>

          {/* 4-channel grid */}
          <div className="grid grid-cols-2 gap-2">
            {feeds.map((feed, idx) => (
              <div
                key={feed.channel}
                className="relative rounded-lg overflow-hidden bg-[#061326] border border-white/10 aspect-[4/3] p-2 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-white tabular-nums">{feed.channel}</span>
                  <span className="text-[#14d0fa] font-medium">{feed.time}</span>
                </div>

                {/* Crisp architectural silhouette inside camera feed */}
                <svg viewBox="0 0 100 50" className="w-full h-9 opacity-80" aria-hidden="true">
                  <rect width="100" height="50" fill="none" />
                  <path
                    d={
                      idx === 0
                        ? 'M10 42 L10 22 L42 15 L42 42 M52 42 L52 18 L90 18 L90 42'
                        : idx === 1
                        ? 'M8 42 L8 14 L56 14 L56 42 M62 24 L92 24 L92 42'
                        : idx === 2
                        ? 'M5 38 L95 38 M20 20 L20 38 M50 18 L50 38 M80 20 L80 38'
                        : 'M12 42 L12 16 L88 16 L88 42 M36 24 L64 24 L64 42'
                    }
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>

                <span className="text-[10px] text-slate-300 truncate">{feed.zone}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 px-1 text-[11px] text-slate-300">
            <span>Motion Alerts Active</span>
            <ShieldCheck className="w-4 h-4 text-[#14d0fa]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SandtonMapPlaceholder() {
  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#f4f8fc]">
      <div className="relative h-64 w-full bg-[#e8f0f8]">
        <svg
          viewBox="0 0 520 260"
          className="w-full h-full object-cover"
          role="img"
          aria-label="Stylised street map showing Quantico Security Solutions head office at Maude Street, Sandown West Tower, Nelson Mandela Square, Sandton"
        >
          <rect width="520" height="260" fill="#eef4fb" />

          {/* Urban precinct blocks */}
          <rect x="35" y="30" width="110" height="75" rx="4" fill="#dce7f5" />
          <rect x="175" y="30" width="145" height="75" rx="4" fill="#d4e2f4" />
          <rect x="350" y="30" width="135" height="75" rx="4" fill="#dce7f5" />
          <rect x="35" y="135" width="110" height="90" rx="4" fill="#dce7f5" />
          <rect x="175" y="135" width="145" height="90" rx="4" fill="#cfe0f5" stroke="#9ec0eb" strokeWidth="1.5" />
          <rect x="350" y="135" width="135" height="90" rx="4" fill="#dce7f5" />

          {/* Major Sandton streets */}
          <g stroke="#ffffff" strokeWidth="10">
            <line x1="0" y1="120" x2="520" y2="120" />
            <line x1="160" y1="0" x2="160" y2="260" />
            <line x1="335" y1="0" x2="335" y2="260" />
          </g>
          <g stroke="#cbd5e1" strokeWidth="1">
            <line x1="0" y1="120" x2="520" y2="120" />
            <line x1="160" y1="0" x2="160" y2="260" />
            <line x1="335" y1="0" x2="335" y2="260" />
          </g>

          {/* Street Labels */}
          <text x="195" y="116" fill="#475569" fontSize="10" fontWeight="600">
            MAUDE STREET
          </text>
          <text x="352" y="116" fill="#475569" fontSize="10" fontWeight="600">
            5TH STREET
          </text>
          <text x="184" y="185" fill="#082452" fontSize="10" fontWeight="700">
            NELSON MANDELA SQUARE
          </text>
          <text x="196" y="200" fill="#0e4da4" fontSize="9" fontWeight="600">
            SANDOWN WEST TOWER
          </text>
        </svg>

        {/* Pin Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="px-3 py-1.5 rounded-lg bg-[#082452] text-white text-xs font-semibold shadow-lg whitespace-nowrap">
            {siteConfig.shortName} · Sandton HQ
          </div>
          <div className="mt-1 w-8 h-8 rounded-full bg-[#0e4da4] text-white flex items-center justify-center shadow-md border-2 border-white">
            <MapPin className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
        <div>
          <p className="font-semibold text-slate-900">{contactData.map.addressTitle}</p>
          <p>{contactData.map.embedNote}</p>
        </div>
        <span className="font-mono text-slate-500 whitespace-nowrap tabular-nums">
          {contactData.map.coordinatesText}
        </span>
      </div>
    </div>
  );
}
