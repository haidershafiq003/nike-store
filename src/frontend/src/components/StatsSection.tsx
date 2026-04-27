import { useCountUp, useInView } from "@/lib/utils";
import type { Stat } from "@/types";

const STATS: Stat[] = [
  { value: 10, suffix: "M+", label: "Customers" },
  { value: 120, suffix: "+", label: "Countries" },
  { value: 500, suffix: "+", label: "Products" },
  { value: 50, suffix: "+", label: "Years Legacy" },
];

function StatItem({
  stat,
  index,
  enabled,
}: { stat: Stat; index: number; enabled: boolean }) {
  const count = useCountUp(stat.value, 2200, enabled);
  return (
    <div
      className="text-center px-6 py-8"
      data-ocid={`stats.item.${index + 1}`}
    >
      <p className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-none">
        <span>{enabled ? count : 0}</span>
        <span className="text-accent">{stat.suffix}</span>
      </p>
      <p className="font-body text-white/60 text-sm tracking-widest uppercase mt-3">
        {stat.label}
      </p>
    </div>
  );
}

export function StatsSection() {
  const [ref, inView] = useInView(0.2);

  return (
    <section
      className="bg-black section-pad relative overflow-hidden"
      data-ocid="stats.section"
      ref={ref}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(0.52 0.22 25) 0, oklch(0.52 0.22 25) 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent"
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        <div className={`text-center mb-12 reveal ${inView ? "visible" : ""}`}>
          <p className="text-section-label text-accent mb-3">By the Numbers</p>
          <h2 className="text-section-title text-white font-display">
            Stats Counter
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 border border-white/10">
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} enabled={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
