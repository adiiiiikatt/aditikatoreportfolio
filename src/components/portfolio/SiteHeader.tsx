import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { useActiveSection } from "@/hooks/use-scroll-reveal";

const NAV_ITEMS = [
  { id: "projects", label: "Selected work", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
] as const;

const SECTION_IDS = ["projects", "about", "contact"] as const;
const BEHANCE_URL = "https://www.behance.net/aditikatore26";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "border-b border-border/80 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-background/0"
      }`}
    >
      <div className="portfolio-container flex min-h-18 items-center justify-between gap-4 md:min-h-22">
        <a
          className="text-lg font-bold tracking-tight text-foreground no-underline transition-opacity hover:opacity-80"
          href="#top"
          aria-label="Aditi Katore, back to top"
          onClick={() => setMobileMenuOpen(false)}
        >
          AK<span className="text-primary">.</span>
        </a>

        <div className="flex items-center gap-6 md:gap-8">
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative py-1 text-sm no-underline transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-200 ease-out ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            className="hidden min-h-10 items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground no-underline transition-colors duration-200 hover:bg-foreground hover:text-background md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground/40 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background/95 backdrop-blur-md md:hidden"
        >
          <nav
            className="portfolio-container flex flex-col gap-1 py-4"
            aria-label="Mobile navigation"
          >
            {[...NAV_ITEMS, { id: "contact", label: "Contact", href: "#contact" }].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-base no-underline transition-colors ${
                    isActive
                      ? "bg-secondary font-medium text-foreground"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  ) : null}
                </a>
              );
            })}
            <a
              className="mt-2 inline-flex items-center justify-between rounded-lg border border-border bg-card px-3 py-3 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/35"
              href={BEHANCE_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                Available for freelance
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
