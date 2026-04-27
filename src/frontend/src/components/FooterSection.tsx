import { smoothScrollTo } from "@/lib/utils";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const QUICK_LINKS = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Products", href: "products" },
  { label: "Contact", href: "contact" },
];

const IMPORTANT_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Help", href: "#" },
  { label: "Contact Us", href: "#" },
];

const SOCIAL_LINKS = [
  { Icon: SiInstagram, label: "Instagram", href: "https://instagram.com/nike" },
  { Icon: SiX, label: "X (Twitter)", href: "https://x.com/Nike" },
  { Icon: SiFacebook, label: "Facebook", href: "https://facebook.com/nike" },
  { Icon: SiYoutube, label: "YouTube", href: "https://youtube.com/nike" },
];

export function FooterSection() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-black text-white" data-ocid="footer.section">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Branding */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="36"
                height="13"
                viewBox="0 0 640 230"
                aria-hidden="true"
              >
                <path
                  fill="white"
                  d="M639.12 0L220.07 172.22C189.5 184.05 161.29 190 135.53 190c-42.46 0-72.6-17.07-84.85-48.14-17.82-45.2 10.92-107.75 73.6-157.56L0 230h525.77z"
                />
              </svg>
              <span className="font-display font-bold text-base tracking-widest uppercase">
                Nike Store
              </span>
            </div>
            <p className="font-body text-white/50 text-sm leading-relaxed mb-6">
              Nike is a global leader in athletic innovation, performance
              footwear, and sports culture. All rights reserved.
            </p>
            <div className="flex gap-4" data-ocid="footer.social_links">
              {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/50 hover:text-white transition-colors hover:text-accent p-1"
                  data-ocid={`footer.${label.toLowerCase().replace(/[^a-z]/g, "")}_link`}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-5 text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo(link.href)}
                    className="font-body text-white/50 hover:text-white text-sm transition-colors hover:text-accent cursor-pointer bg-transparent border-0 p-0"
                    data-ocid={`footer.${link.label.toLowerCase()}_link`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Important */}
          <div>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-5 text-white">
              Important
            </h3>
            <ul className="space-y-3">
              {IMPORTANT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-white/50 hover:text-white text-sm transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter teaser */}
          <div>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-5 text-white">
              Community
            </h3>
            <p className="font-body text-white/50 text-sm mb-5 leading-relaxed">
              Join millions of athletes in the Nike community. Exclusive offers,
              early access, and more.
            </p>
            <button
              type="button"
              onClick={() => smoothScrollTo("contact")}
              className="btn-accent text-xs px-5 py-2.5"
              data-ocid="footer.newsletter_cta_button"
            >
              Join Now
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/40 text-xs">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
          <p className="font-body text-white/30 text-xs tracking-widest uppercase">
            Nike Store · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
