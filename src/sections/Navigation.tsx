import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/portfolio";

const navLinks = [
  { label: "Introduction", href: "#introduction" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const sections = [...navLinks.map((l) => l.href.slice(1)), "contact"];
      let current = "introduction";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom > 140) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Move focus for accessibility (without causing scroll jump)
      window.setTimeout(() => {
        (el as HTMLElement).focus?.({ preventScroll: true });
      }, 350);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? "bg-white/95 backdrop-blur-sm border-b border-[#E5E5E5]"
          : "bg-white/80 backdrop-blur-[2px]"
      }`}
    >
      <nav
        aria-label="Primary"
        className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8"
      >
        <div className="h-16 flex items-center justify-between gap-4">
          <a
            href="#introduction"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#introduction");
            }}
            className="text-[15px] font-semibold tracking-tight text-[#171717] hover:text-[#171717]"
            aria-label={`${profile.name} — go to introduction`}
          >
            {profile.name}
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span className="relative inline-flex items-center gap-2">
                        <span
                          className={`inline-block w-1 h-1 rounded-full ${
                            isActive ? "bg-[#B58A3A]" : "bg-transparent"
                          }`}
                          aria-hidden="true"
                        />
                        {link.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#contact");
              }}
              className="inline-flex items-center text-sm font-medium text-[#171717] px-3.5 py-2 border border-[#D4D4D4] rounded-md hover:border-[#B58A3A] hover:text-[#171717] transition-colors duration-200"
            >
              Contact
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#171717] rounded-md hover:bg-[#F5F5F5] transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-nav"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((v) => !v)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-nav"
            className="md:hidden pb-5 pt-1 border-t border-[#E5E5E5]"
          >
            <ul className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className={`flex items-center gap-3 py-2.5 text-[15px] ${
                        isActive ? "text-[#171717]" : "text-[#525252]"
                      }`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span
                        className={`inline-block w-1 h-1 rounded-full ${
                          isActive ? "bg-[#B58A3A]" : "bg-transparent"
                        }`}
                        aria-hidden="true"
                      />
                      {link.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-3 mt-2 border-t border-[#F0F0F0]">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#contact");
                  }}
                  className="inline-flex items-center justify-center w-full text-[15px] font-medium text-[#171717] px-4 py-2.5 border border-[#D4D4D4] rounded-md hover:border-[#B58A3A]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
