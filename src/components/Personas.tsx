export default function Personas() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Why SoleSense Exists
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-text">
            BUILT FOR REAL LIVES.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="bg-white rounded-2xl p-10 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent-soft flex items-center justify-center text-accent text-sm font-bold">
                L
              </div>
              <div>
                <p className="font-semibold text-text">Lena, 28</p>
                <p className="text-xs text-text-muted uppercase tracking-wider">Cologne</p>
              </div>
            </div>
            <p className="text-text-secondary leading-relaxed text-lg">
              &ldquo;A casual runner whose knee has been quietly aching for weeks.
              Her body is sending signals no one can read — until now.&rdquo;
            </p>
          </div>

          <div className="bg-white rounded-2xl p-10 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-green-soft flex items-center justify-center text-green text-sm font-bold">
                H
              </div>
              <div>
                <p className="font-semibold text-text">Heinrich, 71</p>
                <p className="text-xs text-text-muted uppercase tracking-wider">Vienna</p>
              </div>
            </div>
            <p className="text-text-secondary leading-relaxed text-lg">
              &ldquo;His daily walk grows harder each day. His gait is shifting
              in ways he can feel but can&apos;t name. What once felt effortless
              now requires thought.&rdquo;
            </p>
          </div>
        </div>

        <p className="text-center text-text-secondary text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-light">
          Two people. Different lives. The same longing: to be understood —
          from the inside out. Not by a wristband. By the ground beneath their feet.
        </p>
      </div>
    </section>
  );
}
