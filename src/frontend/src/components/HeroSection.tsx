import { smoothScrollTo } from "@/lib/utils";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      data-ocid="hero.section"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/nike-hero.dim_1920x1080.jpg')",
        }}
        aria-hidden="true"
      />
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30"
        aria-hidden="true"
      />
      {/* Red accent line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 bg-accent"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 section-container py-32 pt-40">
        <div className="max-w-3xl">
          <p
            className="text-section-label text-accent mb-6 animate-fade-in"
            data-ocid="hero.label"
          >
            Just Do It
          </p>
          <h1
            className="text-hero text-white mb-6 animate-slide-up"
            data-ocid="hero.heading"
          >
            Just Do It
            <br />
            <span className="text-accent">with Nike</span>
          </h1>
          <p
            className="text-lg md:text-xl text-white/70 font-body mb-10 max-w-xl leading-relaxed"
            style={{ animationDelay: "0.2s" }}
            data-ocid="hero.subtitle"
          >
            Innovation, Performance, Style — engineered for those who push
            beyond limits.
          </p>
          <div className="flex flex-wrap gap-4" data-ocid="hero.cta_group">
            <button
              type="button"
              onClick={() => smoothScrollTo("products")}
              className="btn-accent"
              data-ocid="hero.explore_button"
            >
              Explore Collection
            </button>
            <button
              type="button"
              onClick={() => smoothScrollTo("about")}
              className="btn-outline-white"
              data-ocid="hero.learn_more_button"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce"
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-white/30" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
      </div>
    </section>
  );
}
