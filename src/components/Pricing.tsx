import { CheckCircle2 } from "lucide-react";

interface Product {
  name: string;
  tagline: string;
  price: string;
  pro?: boolean;
  features: string[];
  boxIncludes: string;
}

const products: Product[] = [
  {
    name: "SoleSense",
    tagline: "For everyone — everyday health intelligence",
    price: "€139",
    features: [
      "AI gait & posture tracking",
      "Works through socks — no skin contact",
      "Real-time vibration posture correction",
      "14-day battery life",
      "Inductive charging station included",
      "Disinfection & cleaning kit included",
      "Free SoleSense app — iOS & Android",
      "2 years wireless AI updates",
      "Fits any shoe type",
      "Medically tested & certified",
    ],
    boxIncludes: "Insoles · inductive charging station · disinfection kit · quick-start guide",
  },
  {
    name: "SoleSense Pro",
    tagline: "For athletes — elite performance data",
    price: "€179",
    pro: true,
    features: [
      "Everything in SoleSense Classic",
      "Advanced cadence & stride analytics",
      "Load distribution heatmaps per session",
      "Fatigue index & real-time overload alerts",
      "Injury prevention forecasting",
      "Recovery tracking between sessions",
      "Sync: Garmin, Apple Watch, Strava, Polar",
      "Monthly AI performance report (PDF)",
      "Priority AI update access",
      "Tested by German Olympic athletes",
      "Inductive charging station included",
      "Disinfection & cleaning kit included",
    ],
    boxIncludes: "Pro insoles · inductive charging station · disinfection kit · athlete onboarding guide",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Products
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-text leading-[0.95]">
            ONE-TIME PRICE.
            <br />
            <span className="text-text-muted">LIFETIME OF INTELLIGENCE.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-10">
          {products.map((product) => (
            <div
              key={product.name}
              className={`relative bg-white rounded-2xl p-8 md:p-10 ${
                product.pro
                  ? "ring-2 ring-accent shadow-lg shadow-accent/10"
                  : "border border-border-strong"
              }`}
            >
              {product.pro && (
                <span className="absolute -top-3 left-8 bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                  Pro
                </span>
              )}

              <div className="mb-6">
                <h3 className="font-semibold text-text text-xl mb-1">{product.name}</h3>
                <p className="text-text-secondary text-sm">{product.tagline}</p>
              </div>

              <div className="mb-2">
                <span className="font-[family-name:var(--font-display)] text-6xl text-text">{product.price}</span>
              </div>
              <p className="text-text-muted text-xs mb-8">One-time · No subscription · No hidden fees</p>

              <ul className="space-y-3 mb-8">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className={`mt-0.5 shrink-0 ${product.pro ? "text-accent" : "text-green"}`} size={14} />
                    <span className="text-text-secondary text-sm">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-border pt-5 mb-6">
                <p className="text-text-muted text-xs">
                  <span className="font-semibold text-text-secondary">Box includes:</span> {product.boxIncludes}
                </p>
              </div>

              <button className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                product.pro ? "bg-accent text-white hover:bg-accent-hover" : "bg-black text-white hover:bg-black-soft"
              }`}>
                Pre-order Now
              </button>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto bg-gray-50 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-accent-soft text-accent text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Coming Soon
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-3xl text-text mb-2">SOLESENSE KIDS</h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Children&apos;s feet grow fast — and so do their movement habits.
              Dedicated Kids line with child-specific AI models, gait development
              tracking, and an automatic size-swap program.
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-block bg-white text-text text-xs font-semibold px-5 py-2.5 rounded-lg border border-border">In development</span>
          </div>
        </div>
      </div>
    </section>
  );
}
