import { useInView } from "@/lib/utils";

const INNOVATION_POINTS = [
  {
    icon: "⚡",
    title: "Flyknit Engineering",
    desc: "Ultra-lightweight precision-knit upper adapts to your foot's natural shape.",
  },
  {
    icon: "💡",
    title: "Air Cushioning",
    desc: "Pressurized Nike Air units absorb impact and return energy with every step.",
  },
  {
    icon: "🎯",
    title: "Precision Fit",
    desc: "Adaptive lacing and anatomical last construction ensure a glove-like fit.",
  },
  {
    icon: "🔬",
    title: "Carbon Plate",
    desc: "Full-length carbon fiber propulsion plate provides explosive energy return.",
  },
];

export function InnovationSection() {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      className="bg-black section-pad overflow-hidden"
      data-ocid="innovation.section"
      ref={ref}
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div
            className={`reveal-left ${inView ? "visible" : ""}`}
            data-ocid="innovation.content"
          >
            <p className="text-section-label text-accent mb-4">Nike Lab</p>
            <h2 className="text-section-title text-white font-display mb-6">
              Designed for
              <br />
              <span className="text-accent">Champions</span>
            </h2>
            <div className="divider-accent mb-8" />
            <p className="font-body text-white/70 leading-relaxed mb-10 text-base">
              Every Nike product is the result of obsessive engineering. We pair
              elite athlete feedback with cutting-edge materials science to
              produce gear that performs at the highest level — so you can too.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INNOVATION_POINTS.map((point, i) => (
                <div
                  key={point.title}
                  className={`reveal ${inView ? "visible" : ""} flex gap-4 p-4 border border-white/10 hover:border-accent/50 transition-colors`}
                  style={{ transitionDelay: `${(i + 2) * 0.1}s` }}
                  data-ocid={`innovation.point.${i + 1}`}
                >
                  <span
                    className="text-xl flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {point.icon}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-white text-sm mb-1">
                      {point.title}
                    </h3>
                    <p className="font-body text-white/50 text-xs leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Image */}
          <div
            className={`reveal-right ${inView ? "visible" : ""} relative`}
            data-ocid="innovation.image"
          >
            <div className="relative overflow-hidden">
              <img
                src="/assets/generated/nike-innovation.dim_800x600.jpg"
                alt="Nike innovation — futuristic athletic gear with advanced sole technology"
                className="w-full h-full object-cover aspect-[4/3]"
                loading="lazy"
              />
              {/* Accent border */}
              <div
                className="absolute top-0 right-0 w-1 h-full bg-accent"
                aria-hidden="true"
              />
              <div
                className="absolute top-0 right-0 w-16 h-1 bg-accent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
