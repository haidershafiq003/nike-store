import { useInView } from "@/lib/utils";
import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [ref, inView] = useInView(0.2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section
      id="contact"
      className="bg-secondary/30 section-pad"
      data-ocid="newsletter.section"
    >
      <div className="section-container" ref={ref}>
        <div
          className={`max-w-2xl mx-auto text-center reveal ${inView ? "visible" : ""}`}
        >
          <p className="text-section-label text-accent mb-4">Stay Connected</p>
          <h2 className="text-section-title text-foreground font-display mb-4">
            Join Nike Community
          </h2>
          <div className="divider-accent mx-auto mb-6" />
          <p className="font-body text-muted-foreground mb-10 leading-relaxed">
            Be the first to know about new releases, exclusive member-only
            offers, and athlete stories. Join millions of Nike members
            worldwide.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-4 bg-card border border-border text-foreground placeholder:text-muted-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
              aria-label="Email address"
              data-ocid="newsletter.email_input"
            />
            <button
              type="submit"
              className="btn-accent py-4 px-8 whitespace-nowrap"
              data-ocid="newsletter.subscribe_button"
            >
              Subscribe
            </button>
          </form>

          {status === "success" && (
            <p
              className="mt-4 text-sm font-body font-medium text-green-600"
              data-ocid="newsletter.success_state"
              role="alert"
            >
              ✓ You&apos;re in! Welcome to the Nike community.
            </p>
          )}
          {status === "error" && (
            <p
              className="mt-4 text-sm font-body font-medium text-accent"
              data-ocid="newsletter.error_state"
              role="alert"
            >
              Please enter a valid email address.
            </p>
          )}

          <p className="text-xs text-muted-foreground mt-5 font-body">
            By subscribing you agree to our Privacy Policy. Unsubscribe any
            time.
          </p>
        </div>
      </div>
    </section>
  );
}
