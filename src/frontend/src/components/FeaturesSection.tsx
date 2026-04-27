import { useInView } from "@/lib/utils";
import type { Feature } from "@/types";

const FEATURES: Feature[] = [
  {
    id: "quality",
    icon: "🏆",
    title: "Premium Quality",
    description:
      "Breakthrough high-quality innovation and breakthrough tooling to create extraordinary athletes.",
  },
  {
    id: "air",
    icon: "💨",
    title: "Air Technology",
    description:
      "Proprietary Nike Air cushioning delivers unmatched energy return and comfort technology.",
  },
  {
    id: "trusted",
    icon: "🌍",
    title: "Worldwide Trusted",
    description:
      "Global athletes and home heroes worldwide have trusted the Nike brand for over five decades.",
  },
  {
    id: "style",
    icon: "✦",
    title: "Trendsetting Style",
    description:
      "Trend-proof and brand-new dominant statements that define the world's trendsetting style.",
  },
];

function FeatureCard({
  feature,
  delay,
  inView,
}: { feature: Feature; delay: number; inView: boolean }) {
  return (
    <div
      className={`card-feature reveal ${inView ? "visible" : ""} group`}
      style={{ transitionDelay: `${delay}s` }}
      data-ocid={`features.card.${delay * 10}`}
    >
      <div
        className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300 inline-block"
        aria-hidden="true"
      >
        {feature.icon}
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-3 group-hover:text-accent transition-colors">
        {feature.title}
      </h3>
      <p className="font-body text-muted-foreground text-sm leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}

export function FeaturesSection() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      className="bg-secondary/30 section-pad"
      data-ocid="features.section"
    >
      <div className="section-container" ref={ref}>
        <div className={`text-center mb-16 reveal ${inView ? "visible" : ""}`}>
          <p className="text-section-label text-accent mb-3">Why Choose Nike</p>
          <h2 className="text-section-title text-foreground font-display">
            Brand Values
          </h2>
          <div className="divider-accent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              delay={(i + 1) * 0.1}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
