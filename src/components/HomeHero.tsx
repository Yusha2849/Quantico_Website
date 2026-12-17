import { useEffect, useState } from 'react';

interface HeroScene {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
  title: string;
  description: string;
  quoteService?: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'cctv',
    src: '/src/assets/images/Professional_CCTV_Installation.png',
    alt: 'Security systems installer in plain navy workwear mounting an outdoor CCTV camera and conduit on a brick wall',
    objectPosition: 'object-[65%_20%] lg:object-center',
    title: 'CCTV, alarms and access control installed in Johannesburg and Pretoria',
    description:
      'Installations and repairs for homes and businesses, backed by over 10 years of experience.',
  },
  {
    id: 'intercom',
    src: '/assets/aistudio/Video_Intercom_Installation_58f2ea2c.png',
    alt: 'Technician installing a wall-mounted video intercom call station at a modern residential driveway gate',
    objectPosition: 'object-[65%_20%] lg:object-center',
    title: 'Video and GSM intercoms installed cleanly at your gate',
    description:
      'IP video, audio and cellular intercom systems installed and repaired for homes, complexes and offices across Gauteng.',
    quoteService: 'Intercoms',
  },
  {
    id: 'electric-fence',
    src: '/assets/aistudio/Electric-fence-installation_aafacd06.jpeg',
    alt: 'Technician testing multi-strand wall-top electric fencing voltage along a residential boundary wall',
    objectPosition: 'object-[60%_20%] lg:object-center',
    title: 'Wall-top electric fencing installed and repaired across Gauteng',
    description:
      'New multi-strand installations, energiser upgrades and fault repairs for residential boundaries and commercial perimeters.',
    quoteService: 'Electric Fencing',
  },
  {
    id: 'gate-motor',
    src: '/assets/aistudio/Gate_motor_installation_28d51ea5.jpeg',
    alt: 'Technician servicing wiring inside a sliding driveway gate motor beside a residential entrance',
    objectPosition: 'object-[62%_65%] lg:object-center',
    title: 'Sliding and swing gate motors installed with backup power',
    description:
      'Reliable gate motor automation, PCB repairs, battery replacements and anti-theft brackets in Johannesburg and Pretoria.',
    quoteService: 'Gate Motors & Automated Gate Systems',
  },
];

export function HomeHero({ onQuote }: { onQuote: (service?: string) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);

  useEffect(() => {
    if (isCardHovered) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isCardHovered]);

  const currentScene = HERO_SCENES[activeIndex];

  return (
    <section
      className="relative isolate bg-[#082452] border-b border-slate-200"
      aria-label="Featured security installation services"
    >
      <div className="relative w-full h-44 sm:h-72 overflow-hidden lg:absolute lg:inset-0 lg:h-full lg:-z-10">
        {HERO_SCENES.map((scene, index) => {
          const isActive = index === activeIndex;
          return (
            <img
              key={scene.id}
              src={scene.src}
              alt={scene.alt}
              aria-hidden={!isActive}
              loading="eager"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover ${scene.objectPosition} transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          );
        })}
      </div>

      <div
        className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#051836]/55 lg:via-[#051836]/20 lg:to-transparent lg:-z-[5]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:min-h-[580px] flex items-center">
        <div
          onMouseEnter={() => setIsCardHovered(true)}
          onMouseLeave={() => setIsCardHovered(false)}
          className="bg-white py-5 px-4 sm:py-8 sm:px-6 lg:p-10 lg:my-12 lg:max-w-xl lg:rounded-xl lg:shadow-xl w-full -mx-4 sm:-mx-6 lg:mx-0"
        >
          <h1 className="text-[26px] leading-[1.18] sm:text-4xl lg:text-[42px] lg:leading-[1.12] font-extrabold text-[#082452] text-balance">
            {currentScene.title}
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
            {currentScene.description}
          </p>
          <div className="mt-4 sm:mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onQuote(currentScene.quoteService)}
              className="min-h-[48px] inline-flex items-center justify-center rounded-lg bg-[#ffb000] hover:bg-[#e59e00] px-6 py-3 text-base font-bold text-slate-900 shadow-xs transition-colors cursor-pointer"
            >
              Get a Quote
            </button>
            <a
              href="https://wa.me/27609974683"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center rounded-lg border-2 border-[#ffb000] bg-white hover:bg-[#ffb000]/15 px-5 py-3 text-base font-bold text-[#082452] transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
