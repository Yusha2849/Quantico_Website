import { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Home } from 'lucide-react';
import homeData from '../data/homeData.json';
import { navigateTo } from '../utils/router';

interface PropertySelectorProps {
  onOpenQuoteModal: (service?: string) => void;
}

type SectorKey = 'home' | 'business';

interface SystemFocusOption {
  id: string;
  label: string;
  quoteService: string;
  imageSrc: string;
  imageAlt: string;
}

const SECTOR_FOCUS_OPTIONS: Record<SectorKey, SystemFocusOption[]> = {
  home: [
    {
      id: 'home-gate',
      label: 'Gate Motors',
      quoteService: 'Gate Motors & Automated Gate Systems',
      imageSrc: '/src/assets/images/sa_property_home_gate_1797283298240.jpg',
      imageAlt:
        'Electronic security technician in plain navy workwear testing an automated sliding driveway gate motor with a multimeter',
    },
    {
      id: 'home-cctv',
      label: 'CCTV Cameras',
      quoteService: 'CCTV Camera Systems',
      imageSrc: '/src/assets/images/sa_hero_cctv_installer_1797283297653.jpg',
      imageAlt:
        'Electronic security technician in plain navy workwear mounting an exterior CCTV bullet camera with neat PVC conduit',
    },
    {
      id: 'home-alarm',
      label: 'Alarm Systems',
      quoteService: 'Alarm Systems',
      imageSrc: '/src/assets/images/sa_service_alarm_installer_1797283298892.jpg',
      imageAlt:
        'Electronic security technician in plain navy workwear wiring an interior home intrusion alarm keypad',
    },
    {
      id: 'home-fence',
      label: 'Electric Fencing',
      quoteService: 'Electric Fencing',
      imageSrc: '/src/assets/images/sa_service_electric_fence_1797283300382.jpeg',
      imageAlt:
        'Electronic security technician in plain navy workwear tensioning wall-top electric fencing wire at a residential boundary',
    },
  ],
  business: [
    {
      id: 'biz-access',
      label: 'Biometric Access',
      quoteService: 'Access Control',
      imageSrc: '/src/assets/images/sa_property_business_access_1797283299018.jpg',
      imageAlt:
        'Electronic security technician in plain navy workwear installing a biometric access reader and magnetic lock at an office entrance',
    },
    {
      id: 'biz-cctv',
      label: 'Commercial CCTV',
      quoteService: 'CCTV Camera Systems',
      imageSrc: '/src/assets/images/sa_track_record_installers_1797283298984.jpg',
      imageAlt:
        'Two electronic security technicians in plain navy workwear routing weatherproof conduit below a dome CCTV camera',
    },
    {
      id: 'biz-intercom',
      label: 'Gate & Intercoms',
      quoteService: 'Intercom Systems',
      imageSrc: '/src/assets/images/sa_service_intercom_installer_1797283368877.jpg',
      imageAlt:
        'Electronic security technician in plain navy workwear connecting wiring inside an entrance intercom call station',
    },
    {
      id: 'biz-fence',
      label: 'Electric Fencing',
      quoteService: 'Electric Fencing',
      imageSrc: '/src/assets/images/sa_service_electric_fence_1797283300382.jpeg',
      imageAlt:
        'Electronic security technician in plain navy workwear tensioning wall-top electric fencing wire along a perimeter wall',
    },
  ],
};

const ALL_IMAGES = Array.from(
  new Map(
    [...SECTOR_FOCUS_OPTIONS.home, ...SECTOR_FOCUS_OPTIONS.business].map((item) => [
      item.imageSrc,
      item.imageAlt,
    ])
  ).entries()
);

export function PropertySelector({ onOpenQuoteModal }: PropertySelectorProps) {
  const [selectedSector, setSelectedSector] = useState<SectorKey>('home');
  const [selectedFocusId, setSelectedFocusId] = useState<Record<SectorKey, string>>({
    home: 'home-gate',
    business: 'biz-access',
  });

  const activeCardIndex = selectedSector === 'home' ? 0 : 1;
  const activeCard = homeData.sections.sectorSplit.cards[activeCardIndex];
  const focusOptions = SECTOR_FOCUS_OPTIONS[selectedSector];
  const activeFocus =
    focusOptions.find((opt) => opt.id === selectedFocusId[selectedSector]) || focusOptions[0];

  const handleSelectSector = (sector: SectorKey) => {
    setSelectedSector(sector);
  };

  const handleSelectFocus = (focusId: string) => {
    setSelectedFocusId((prev) => ({
      ...prev,
      [selectedSector]: focusId,
    }));
  };

  return (
    <section
      aria-labelledby="property-selector-heading"
      className="bg-[#f4f8fc] py-14 sm:py-16 lg:py-20 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5 mb-8">
          <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
            {homeData.sections.sectorSplit.eyebrow}
          </p>
          <h2
            id="property-selector-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance"
          >
            {homeData.sections.sectorSplit.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            {homeData.sections.sectorSplit.subheading}
          </p>
        </div>

        {/* Primary Property Tap Targets */}
        <div
          role="tablist"
          aria-label="Property type"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6"
        >
          {homeData.sections.sectorSplit.cards.map((card, idx) => {
            const sectorKey: SectorKey = idx === 0 ? 'home' : 'business';
            const isActive = selectedSector === sectorKey;
            const Icon = sectorKey === 'home' ? Home : Building2;

            return (
              <button
                key={card.title}
                type="button"
                role="tab"
                id={`property-tab-${sectorKey}`}
                aria-selected={isActive}
                aria-controls="property-showcase-panel"
                onClick={() => handleSelectSector(sectorKey)}
                className={`min-h-[76px] p-4 sm:p-5 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  isActive
                    ? 'bg-[#082452] border-[#082452] text-white shadow-md'
                    : 'bg-white border-slate-300 hover:border-[#082452] text-[#082452]'
                }`}
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <span
                    className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? 'bg-white/15 text-white' : 'bg-[#f4f8fc] text-[#082452]'
                    }`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block text-xs font-bold uppercase tracking-wider ${
                        isActive ? 'text-slate-300' : 'text-[#0e4da4]'
                      }`}
                    >
                      {card.tag}
                    </span>
                    <span className="block text-lg sm:text-xl font-extrabold leading-snug">
                      {card.title}
                    </span>
                  </div>
                </div>

                <span
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isActive ? 'border-white bg-white' : 'border-slate-300 bg-transparent'
                  }`}
                  aria-hidden="true"
                >
                  {isActive && <span className="w-2.5 h-2.5 rounded-full bg-[#082452]" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Panel with Smooth Crossfade Image */}
        <div
          id="property-showcase-panel"
          role="tabpanel"
          aria-labelledby={`property-tab-${selectedSector}`}
          className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Image Stage */}
          <div className="lg:col-span-7 relative aspect-[16/10] w-full bg-[#051836] overflow-hidden">
            {ALL_IMAGES.map(([src, alt]) => {
              const isVisible = activeFocus.imageSrc === src;
              return (
                <img
                  key={src}
                  src={src}
                  alt={alt}
                  aria-hidden={!isVisible}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                    isVisible ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              );
            })}
            <div
              className="absolute inset-0 z-20 bg-gradient-to-t from-[#051836]/80 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 z-30 flex items-center justify-between gap-2 text-white">
              <p className="text-base font-bold">
                {activeCard.title} · {activeFocus.label}
              </p>
            </div>
          </div>

          {/* Details & System Tap Selector */}
          <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-extrabold text-[#082452]">
                  {activeCard.title} Security
                </h3>
                <p className="mt-2 text-base text-slate-700 leading-relaxed">
                  {activeCard.description}
                </p>
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#082452] mb-2.5">
                  Tap a system to preview
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {focusOptions.map((option) => {
                    const isFocused = option.id === activeFocus.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isFocused}
                        onClick={() => handleSelectFocus(option.id)}
                        className={`min-h-[48px] px-3.5 py-2.5 rounded-lg border-2 text-sm sm:text-base font-bold text-left transition-colors cursor-pointer ${
                          isFocused
                            ? 'bg-[#082452] border-[#082452] text-white'
                            : 'bg-[#f4f8fc] border-slate-200 hover:border-[#082452] text-[#082452]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <ul className="space-y-2.5 pt-1">
                {activeCard.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-base text-slate-700">
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5 text-[#0e4da4]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => onOpenQuoteModal(activeFocus.quoteService)}
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 text-base font-bold shadow-xs transition-colors cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigateTo(activeCard.ctaPath)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-base font-bold transition-colors cursor-pointer"
              >
                <span>{activeCard.ctaLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
