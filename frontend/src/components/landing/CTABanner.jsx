export default function CTABanner() {
  return (
    <section data-testid="cta-banner" className="bg-[#F05A28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 text-center lg:text-left">
          <div>
            <h2
              data-testid="cta-headline"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight"
            >
              Your Experience Matters.
              <br />
              Someone's Future Depends on It.
            </h2>
            <p className="text-white/80 mt-3 text-base">
              Join Rewyoo today and be a part of a trusted community.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 shrink-0">
            <button
              data-testid="cta-get-started"
              className="px-8 py-3.5 bg-white text-[#F05A28] rounded-full font-semibold text-sm hover:bg-orange-50 transition-colors shadow-lg w-full sm:w-auto"
            >
              Get Started For Free
            </button>
            <button
              data-testid="cta-explore-reviews"
              className="px-8 py-3.5 border-2 border-white text-white rounded-full font-semibold text-sm hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              Explore Reviews
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
