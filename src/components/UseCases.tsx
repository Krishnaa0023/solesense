import { CheckCircle2 } from "lucide-react";

export default function UseCases() {
  return (
    <section className="py-24 md:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Who It&apos;s For
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-text">
            ONE INSOLE. MANY LIVES.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl overflow-hidden border border-border">
            <div className="h-48 bg-gradient-to-br from-accent/5 to-gray-50 flex items-center justify-center">
              <span className="font-[family-name:var(--font-display)] text-8xl text-accent/10">18–45</span>
            </div>
            <div className="p-8">
              <h3 className="font-[family-name:var(--font-display)] text-3xl text-text mb-2">THE ACTIVE ONES</h3>
              <p className="text-text-secondary text-sm mb-6 leading-relaxed">
                Your invisible coach — telling you when you&apos;re overreaching,
                when your form breaks down, when your body needs rest.
              </p>
              <ul className="space-y-3">
                {["Optimize biomechanical efficiency", "Identify muscular imbalances in stride", "Prevent stress fractures early"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="text-accent shrink-0" size={15} />
                    <span className="text-text-secondary text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-border">
            <div className="h-48 bg-gradient-to-br from-green/5 to-gray-50 flex items-center justify-center">
              <span className="font-[family-name:var(--font-display)] text-8xl text-green/10">55+</span>
            </div>
            <div className="p-8">
              <h3 className="font-[family-name:var(--font-display)] text-3xl text-text mb-2">THE WISE ONES</h3>
              <p className="text-text-secondary text-sm mb-6 leading-relaxed">
                Mobility is freedom. Detects subtle gait changes that may signal
                fall risk — early, quietly, with dignity.
              </p>
              <ul className="space-y-3">
                {["Prevent ulcers through pressure detection", "Continuous circulation monitoring", "Remote data sharing with physicians"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="text-green shrink-0" size={15} />
                    <span className="text-text-secondary text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
