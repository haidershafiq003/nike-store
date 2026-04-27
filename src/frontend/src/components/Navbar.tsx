import { smoothScrollTo } from "@/lib/utils";
import type { NavLink } from "@/types";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Products", href: "products" },
  { label: "Contact", href: "contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    smoothScrollTo(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black shadow-premium" : "bg-black/95 backdrop-blur-sm"
      }`}
      data-ocid="navbar"
    >
      <div
        className="section-container h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="flex items-center gap-2 group cursor-pointer"
          data-ocid="navbar.logo_link"
          aria-label="Nike Store — Go to home"
        >
          <svg
            width="40"
            height="14"
            viewBox="0 0 640 230"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="white"
              d="M639.12 0L220.07 172.22C189.5 184.05 161.29 190 135.53 190c-42.46 0-72.6-17.07-84.85-48.14-17.82-45.2 10.92-107.75 73.6-157.56L0 230h525.77z"
            />
          </svg>
          <span className="text-white font-display font-bold text-lg tracking-widest uppercase group-hover:opacity-80 transition-opacity">
            Nike Store
          </span>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNav(link.href)}
                className="text-white/80 hover:text-white font-body text-sm font-medium tracking-wide transition-colors duration-200 relative group cursor-pointer bg-transparent border-0 p-0"
                data-ocid={`navbar.${link.label.toLowerCase()}_link`}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => handleNav("products")}
            className="btn-accent text-xs px-6 py-2.5"
            data-ocid="navbar.shop_now_button"
          >
            Shop Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white p-2 hover:bg-white/10 transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          data-ocid="navbar.mobile_menu_toggle"
        >
          {mobileOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black border-t border-white/10 overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
        data-ocid="navbar.mobile_menu"
        aria-hidden={!mobileOpen}
      >
        <ul className="section-container py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNav(link.href)}
                className="w-full text-left text-white/80 hover:text-white font-body text-base font-medium py-3 px-2 border-b border-white/10 transition-colors hover:bg-white/5 cursor-pointer bg-transparent"
                data-ocid={`navbar.mobile_${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-3">
            <button
              type="button"
              onClick={() => handleNav("products")}
              className="btn-accent w-full text-center text-sm py-3"
              data-ocid="navbar.mobile_shop_now_button"
            >
              Shop Now
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
