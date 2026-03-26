const metrics = [
  { value: "7+", label: "Years of AI Training" },
  { value: "94%", label: "Gait Anomaly Detection" },
  { value: "12ms", label: "Vibration Response" },
  { value: "12", label: "Pressure Sensors" },
  { value: "4", label: "Thermal Zones" },
  { value: "3", label: "Medical Specialties" },
];

export default function Metrics() {
  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-white">
                {metric.value}
              </p>
              <p className="text-white/50 text-xs uppercase tracking-[0.15em] mt-2">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
