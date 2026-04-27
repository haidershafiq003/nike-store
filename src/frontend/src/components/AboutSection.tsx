import { useInView } from "@/lib/utils";
import { smoothScrollTo } from "@/lib/utils";

export function AboutSection() {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="about"
      className="bg-background section-pad"
      data-ocid="about.section"
    >
      <div className="section-container" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Image */}
          <div
            className={`reveal-left ${inView ? "visible" : ""} relative`}
            data-ocid="about.image"
          >
            <div className="relative overflow-hidden aspect-[4/5]">
              <img
                src="/assets/generated/nike-about.dim_800x900.jpg"
                alt="Nike athlete running at night, showcasing performance and drive"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Red corner accent */}
              <div
                className="absolute bottom-0 left-0 w-16 h-1 bg-accent"
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 left-0 w-1 h-16 bg-accent"
                aria-hidden="true"
              />
            </div>
            {/* Floating stat badge */}
            <div className="absolute -bottom-6 -right-6 bg-black text-white p-6 shadow-premium hidden md:block">
              <p className="font-display font-bold text-3xl text-accent">50+</p>
              <p className="font-body text-xs text-white/70 tracking-widest uppercase mt-1">
                Years of Excellence
              </p>
            </div>
          </div>

          {/* Right — Text */}
          <div
            className={`reveal-right ${inView ? "visible" : ""}`}
            data-ocid="about.content"
          >
            <p className="text-section-label text-accent mb-4">Our Story</p>
            <h2 className="text-section-title text-foreground mb-6 font-display">
              About Nike
            </h2>
            <div className="divider-accent mb-8" />
            <div className="space-y-5 text-muted-foreground font-body leading-relaxed">
              <p>
                Nike is a trailblazing heritage brand that has been redefining
                athletic excellence since 1964. Born from a handshake between a
                track coach and his star athlete, Nike has grown into the
                world's most iconic sports brand — trusted by champions across
                every discipline.
              </p>
              <p>
                Our brand continuously innovates with breakthrough performance
                technologies, transforming the landscape of athletic gear. From
                revolutionary Air cushioning to Flyknit precision engineering,
                we develop tools that develop the athlete's vision.
              </p>
              <p>
                Our mission centers on bringing inspiration and innovation to
                every athlete in the world. If you have a body, you are an
                athlete. We exist to serve your ambition, fuel your drive, and
                power your performance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => smoothScrollTo("products")}
              className="btn-primary mt-10"
              data-ocid="about.explore_button"
            >
              Explore Products
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
