export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,143,227,0.04)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-32">
        <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-6">
          Clinical-Grade Smart Insole
        </p>

        <h1 className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] text-text mb-8">
          FEEL EVERY
          <br />
          <span className="text-accent">STEP.</span>
        </h1>

        <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Intelligent insole technology that tracks pressure,
          temperature, and gait — protecting diabetic feet and optimizing
          athletic performance.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#waitlist"
            className="bg-black text-white px-10 py-4 rounded-lg text-sm font-semibold uppercase tracking-[0.1em] hover:bg-black-soft transition-colors"
          >
            Pre-order Now
          </a>
          <a
            href="#product"
            className="bg-offwhite text-text px-10 py-4 rounded-lg text-sm font-semibold uppercase tracking-[0.1em] hover:bg-gray-100 transition-colors border border-border"
          >
            Learn More
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-gray-200" />
      </div>
    </section>
  );
}
