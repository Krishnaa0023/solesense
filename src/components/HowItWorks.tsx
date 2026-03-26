export default function HowItWorks() {
  const steps = [
    { number: "01", title: "SLIP IN", description: "Replace your standard insoles. Ultra-thin design fits any shoe." },
    { number: "02", title: "CONNECT", description: "Sync instantly via low-latency Bluetooth. Zero setup." },
    { number: "03", title: "MONITOR", description: "Receive medical-grade telemetry and preventative insights 24/7." },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-white">
            SIMPLE. CLINICAL. SEAMLESS.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-0">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`text-center px-8 py-10 ${
                i < steps.length - 1 ? "md:border-r md:border-white/10" : ""
              }`}
            >
              <span className="font-[family-name:var(--font-display)] text-7xl text-accent/30">
                {step.number}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-white mt-4 mb-3">
                {step.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
