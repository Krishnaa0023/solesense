import { Brain, Stethoscope, Zap, Vibrate, Leaf, Users } from "lucide-react";
import type { ReactNode } from "react";

interface USPCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function USPCard({ icon, title, description }: USPCardProps) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 h-10 bg-[#ffdbcf] rounded-xl flex items-center justify-center shrink-0">
        <div className="text-[#a53600]">{icon}</div>
      </div>
      <div>
        <h3 className="font-semibold text-[#1c1b1b] mb-1">{title}</h3>
        <p className="text-[#594139] text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

const usps: USPCardProps[] = [
  {
    icon: <Brain size={18} />,
    title: "AI with Long-term Memory",
    description:
      "Trained for years on real human gait patterns. Detects deviations before you feel them.",
  },
  {
    icon: <Stethoscope size={18} />,
    title: "Medically Validated",
    description:
      "Developed with orthopedic surgeons, physiotherapists, and neurologists. Medical-grade, not a gadget.",
  },
  {
    icon: <Zap size={18} />,
    title: "Inductive Charging",
    description:
      "Just place it on the charging pad. No cables, no connectors. Charge overnight — energy for the full day.",
  },
  {
    icon: <Vibrate size={18} />,
    title: "Real-time Vibration Feedback",
    description:
      "Responds directly beneath your feet when it detects a gait change. No screen, no beep.",
  },
  {
    icon: <Leaf size={18} />,
    title: "Sustainable to the Core",
    description:
      "Fair-trade certified. Recycled materials. Transparent production. Made with minimal impact.",
  },
  {
    icon: <Users size={18} />,
    title: "Every Generation",
    description:
      "Fits every shoe — running, everyday, orthopedic. Universal design for every step, every age.",
  },
];

export default function USP() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[#006c4e] text-xs font-semibold tracking-[0.1em] uppercase mb-3">
            What Makes SoleSense Unique
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[#1c1b1b]">
            THE USP
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {usps.map((usp) => (
            <USPCard key={usp.title} {...usp} />
          ))}
        </div>
      </div>
    </section>
  );
}
