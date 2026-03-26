import { Activity, Thermometer, Footprints, Bell, Brain, Vibrate } from "lucide-react";
import type { ReactNode } from "react";

interface FeatureProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureProps) {
  return (
    <div className="bg-white rounded-2xl p-7 border border-border hover:shadow-lg hover:shadow-black/5 transition-all duration-300 hover:-translate-y-1 group">
      <div className="w-11 h-11 bg-accent-soft rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
        <div className="text-accent">{icon}</div>
      </div>
      <h3 className="text-text font-semibold text-lg mb-2">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
    </div>
  );
}

const features: FeatureProps[] = [
  {
    icon: <Activity size={20} />,
    title: "Pressure Mapping",
    description: "12-sensor high-fidelity grid for real-time pressure distribution analysis across the plantar surface.",
  },
  {
    icon: <Thermometer size={20} />,
    title: "Thermal Monitoring",
    description: "Real-time circulation tracking for early inflammation detection and neuropathy warning signs.",
  },
  {
    icon: <Footprints size={20} />,
    title: "Gait Analysis",
    description: "Track stride length, cadence, and balance dynamics. Understand your movement in real-time.",
  },
  {
    icon: <Bell size={20} />,
    title: "Smart Alerts",
    description: "AI-powered notifications for proactive risk prevention, identifying anomalies before they become injuries.",
  },
  {
    icon: <Brain size={20} />,
    title: "Long-term AI",
    description: "Builds a unique baseline for each user. Compares you to yourself, detecting deviations early.",
  },
  {
    icon: <Vibrate size={20} />,
    title: "Haptic Feedback",
    description: "Communicates directly through your foot. Subtle vibrations. Immediate. No screen required.",
  },
];

export default function Features() {
  return (
    <section id="product" className="py-24 md:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Diagnostic Capabilities
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-text">
            METRIC PRECISION.
          </h2>
          <p className="text-text-secondary mt-4 text-lg">
            Every sensor engineered for clinical-grade insight into your foot health.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
