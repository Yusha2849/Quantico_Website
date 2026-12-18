import siteConfig from '../data/siteConfig.json';

interface PageHeroProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  onQuote: () => void;
  eyebrow?: string;
  quoteLabel?: string;
  compact?: boolean;
  imageObjectPosition?: string;
  shiftCardLeft?: boolean;
}

export function PageHero({
  title,
  description,
  imageSrc,
  imageAlt,
  onQuote,
  eyebrow,
  quoteLabel = 'Get a Quote',
  compact = false,
  imageObjectPosition = 'object-[center_20%] lg:object-center',
  shiftCardLeft = false,
}: PageHeroProps) {
  return (
    <section className="relative isolate bg-[#082452] border-b border-slate-200">
      <img
        src={imageSrc}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        className={`w-full h-44 sm:h-72 object-cover ${imageObjectPosition} lg:absolute lg:inset-0 lg:h-full lg:-z-10`}
      />
      <div
        className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#051836]/55 lg:via-[#051836]/20 lg:to-transparent lg:-z-[5]"
        aria-hidden="true"
      />
      <div
        className={`${
          shiftCardLeft
            ? 'max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-10'
            : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
        } flex items-center ${
          compact ? 'lg:min-h-[430px]' : 'lg:min-h-[500px]'
        }`}
      >
        <div
          className={`bg-white py-6 px-4 sm:py-8 sm:px-6 ${
            shiftCardLeft
              ? 'lg:p-8 lg:my-10 lg:max-w-[400px] xl:max-w-[450px]'
              : 'lg:p-10 lg:my-10 lg:max-w-xl'
          } lg:rounded-xl lg:shadow-xl w-full -mx-4 sm:-mx-6 lg:mx-0`}
        >
          {eyebrow && (
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#0e4da4]">
              {eyebrow}
            </p>
          )}
          <h1 className="text-[26px] leading-[1.18] sm:text-4xl lg:text-[40px] lg:leading-[1.12] font-extrabold text-[#082452] text-balance">
            {title}
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onQuote}
              className="min-h-[48px] inline-flex items-center justify-center rounded-lg bg-[#ffb000] hover:bg-[#e59e00] px-6 py-3 text-base font-bold text-slate-900 shadow-xs transition-colors cursor-pointer"
            >
              {quoteLabel}
            </button>
            <a
              href={siteConfig.contact.whatsappHref}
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
