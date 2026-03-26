import Image from "next/image";

const screens = [
  {
    src: "/app-home.png",
    title: "Health Score",
    description: "Your daily health overview at a glance",
  },
  {
    src: "/app-footmap.png",
    title: "Live Pressure Map",
    description: "Real-time 12-sensor pressure visualization",
  },
  {
    src: "/app-data.png",
    title: "Stride Analytics",
    description: "Session data with gait dynamics",
  },
  {
    src: "/app-alerts.png",
    title: "Smart Alerts",
    description: "AI-powered health notifications",
  },
];

export default function AppPreview() {
  return (
    <section className="py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            The App
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-white leading-[0.95]">
            YOUR FEET. YOUR DATA.
            <br />
            <span className="text-white/40">YOUR POCKET.</span>
          </h2>
          <p className="text-white/50 mt-6 text-lg max-w-xl mx-auto">
            100% free. No subscription. No paywalls. All your gait and health
            data — tracked, stored, and visualized on your device.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {screens.map((screen) => (
            <div key={screen.title} className="group">
              <div className="relative bg-black-card rounded-3xl p-3 md:p-4 border border-white/5 group-hover:border-accent/20 transition-colors">
                <Image
                  src={screen.src}
                  alt={screen.title}
                  width={280}
                  height={560}
                  className="w-full h-auto rounded-2xl"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-white font-semibold text-sm">
                  {screen.title}
                </h3>
                <p className="text-white/40 text-xs mt-1">
                  {screen.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-6 py-3">
            <span className="text-2xl">🍎</span>
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-wider">Coming soon on</p>
              <p className="text-white font-semibold text-sm">App Store</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-6 py-3">
            <span className="text-2xl">▶️</span>
            <div>
              <p className="text-white/40 text-[10px] uppercase tracking-wider">Coming soon on</p>
              <p className="text-white font-semibold text-sm">Google Play</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
