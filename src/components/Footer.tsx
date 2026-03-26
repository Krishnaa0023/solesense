import Image from "next/image";

const columns = [
  { title: "Product", links: ["Pressure Mapping", "Gait Analysis", "Smart Alerts", "AI Engine"] },
  { title: "Company", links: ["About", "Research Papers", "Careers", "Press"] },
  { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
  { title: "Support", links: ["Help Center", "Contact", "Device Setup"] },
];

export default function Footer() {
  return (
    <footer className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Image src="/logo.png" alt="SoleSense" width={28} height={28} className="w-7 h-7 object-contain" />
              <span className="font-[family-name:var(--font-display)] text-lg tracking-[0.1em] text-white">SOLESENSE</span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed">
              Clinical-grade smart insole technology. A BIP Student Entrepreneurship Project — MCAST Malta.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-white text-xs font-semibold uppercase tracking-[0.15em] mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}><a href="#" className="text-white/40 text-sm hover:text-white transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">&copy; 2026 SoleSense. Clinical Performance Grade.</p>
          <p className="text-white/30 text-xs">Wellness device — not intended to diagnose, treat, cure, or prevent any disease.</p>
        </div>
      </div>
    </footer>
  );
}
