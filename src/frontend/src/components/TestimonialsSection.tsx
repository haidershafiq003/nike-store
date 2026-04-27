import { useInView } from "@/lib/utils";
import type { Testimonial } from "@/types";

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Marcus Thompson",
    role: "Professional Sprinter",
    rating: 5,
    text: "Nike Air Max changed how I train. The cushioning is unreal — I've knocked 0.3s off my 100m personal best since switching. Nothing else comes close.",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "t2",
    name: "Aisha Okafor",
    role: "Marathon Runner",
    rating: 5,
    text: "I've run 12 marathons and Nike Running Pro is hands-down my favorite shoe. Mile 20 feels like mile 5. The energy return is something else entirely.",
    avatarUrl:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "t3",
    name: "Jordan Lee",
    role: "Basketball Coach",
    rating: 5,
    text: "Air Jordans are culture and performance wrapped in one. My athletes perform better and feel more confident when they lace up. The legacy speaks for itself.",
    avatarUrl:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=face",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => `star-${i}`).map((key) => (
        <svg
          key={key}
          width="14"
          height="14"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="text-accent"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      className="bg-secondary/20 section-pad"
      data-ocid="testimonials.section"
    >
      <div className="section-container" ref={ref}>
        <div className={`text-center mb-16 reveal ${inView ? "visible" : ""}`}>
          <p className="text-section-label text-accent mb-3">Athlete Reviews</p>
          <h2 className="text-section-title text-foreground font-display">
            Customer Reviews
          </h2>
          <div className="divider-accent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className={`bg-card border border-border p-8 reveal ${inView ? "visible" : ""} hover:border-accent/30 hover:shadow-elevated transition-all duration-300`}
              style={{ transitionDelay: `${i * 0.15}s` }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <StarRating count={t.rating} />
              <blockquote className="font-body text-muted-foreground text-sm leading-relaxed my-6 italic">
                "{t.text}"
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={t.avatarUrl}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
