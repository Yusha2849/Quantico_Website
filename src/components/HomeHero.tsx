export function HomeHero({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="relative isolate bg-[#082452] border-b border-slate-200">
      <img
        src="/src/assets/images/sa_hero_cctv_installer_1797283297653.jpg"
        alt="Security systems installer in plain navy workwear mounting an outdoor CCTV camera and conduit on a brick wall"
        className="w-full h-44 sm:h-72 object-cover object-[center_20%] lg:object-center lg:absolute lg:inset-0 lg:h-full lg:-z-10"
      />
      <div
        className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#051836]/55 lg:via-[#051836]/20 lg:to-transparent lg:-z-[5]"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:min-h-[580px] flex items-center">
        <div className="bg-white py-5 px-4 sm:py-8 sm:px-6 lg:p-10 lg:my-12 lg:max-w-xl lg:rounded-xl lg:shadow-xl w-full -mx-4 sm:-mx-6 lg:mx-0">
          <h1 className="text-[26px] leading-[1.18] sm:text-4xl lg:text-[42px] lg:leading-[1.12] font-extrabold text-[#082452] text-balance">
            CCTV, alarms and access control installed in Johannesburg and Pretoria
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
            Installations and repairs for homes and businesses, backed by over 10 years of experience.
          </p>
          <div className="mt-4 sm:mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onQuote}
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
