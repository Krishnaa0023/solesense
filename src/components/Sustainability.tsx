import { Recycle, Handshake, Globe, Stethoscope, FlaskConical } from "lucide-react";
import type { ReactNode } from "react";

interface ValueBadgeProps {
  icon: ReactNode;
  label: string;
}

function ValueBadge({ icon, label }: ValueBadgeProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="w-12 h-12 bg-[#86f8c9]/20 rounded-xl flex items-center justify-center">
        <div className="text-[#006c4e]">{icon}</div>
      </div>
      <p className="text-[#594139] text-sm font-medium">{label}</p>
    </div>
  );
}

const values: ValueBadgeProps[] = [
  { icon: <Recycle size={20} />, label: "100% Recyclable Materials" },
  { icon: <Handshake size={20} />, label: "Fair-trade Supply Chain" },
  { icon: <Globe size={20} />, label: "Carbon-neutral Shipping" },
  { icon: <Stethoscope size={20} />, label: "Medically Developed" },
  { icon: <FlaskConical size={20} />, label: "Long-term AI Research" },
];

export default function Sustainability() {
  return (
    <section className="py-16 md:py-24 bg-[#f6f3f2]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl text-[#1c1b1b] text-center mb-12">
          GOOD FOR YOU. GOOD FOR THE EARTH.
        </h2>

        <div className="flex flex-wrap justify-center gap-10 md:gap-16">
          {values.map((value) => (
            <ValueBadge key={value.label} {...value} />
          ))}
        </div>
      </div>
    </section>
  );
}
