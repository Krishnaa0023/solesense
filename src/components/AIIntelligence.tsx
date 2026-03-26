export default function AIIntelligence() {
  return (
    <section id="intelligence" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              The Intelligence Inside
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-text mb-6 leading-[0.95]">
              AI THAT LEARNS
              <br />
              <span className="text-text-muted">LONGER THAN YOU&apos;VE BEEN RUNNING.</span>
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-8">
              SoleSense&apos;s AI isn&apos;t a feature — it&apos;s the foundation.
              Trained over years on real human gait data, validated by specialists.
            </p>
            <div className="space-y-4">
              {[
                "Unique baseline per user — compares you to yourself",
                "Medically co-developed with 3 specialties",
                "On-device processing — your data stays yours",
                "Age-adaptive from children to elderly",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                  <p className="text-text-secondary text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "7+", label: "Years Training", sub: "Real gait data" },
              { value: "94%", label: "Detection", sub: "Anomaly accuracy" },
              { value: "12ms", label: "Response", sub: "Vibration latency" },
              { value: "3", label: "Specialties", sub: "Medical fields" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-8 text-center border border-border"
              >
                <p className="font-[family-name:var(--font-display)] text-5xl text-accent">
                  {stat.value}
                </p>
                <p className="text-text text-sm font-medium mt-2">{stat.label}</p>
                <p className="text-text-muted text-xs mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
