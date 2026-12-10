import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const FOCUS_AREAS = ["UI/UX Design", "Graphic Design", "Visual Storytelling"] as const;
const BEHANCE_URL = "https://www.behance.net/aditikatore26";

// Import portrait if it exists
const portraitModules = import.meta.glob<{ default: string }>(
  "../../assets/aditi-photo.{jpg,jpeg,png,webp}",
  { eager: true }
);
const portraitSrc = Object.values(portraitModules)[0]?.default ?? null;

export function HeroSection() {
  return (
    <section
      className="portfolio-container pt-14 pb-16 md:pt-24 md:pb-24 lg:pt-28 lg:pb-32"
      id="top"
      aria-labelledby="intro-title"
    >
      <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-12">
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12 md:mb-0">
            <p className="m-0 text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase">
              <span className="font-semibold text-foreground">Aditi Katore</span>
              <span className="px-2 text-primary" aria-hidden="true">
                ·
              </span>
              Visual communication designer <span className="hidden sm:inline">— Pune, India</span>
            </p>

            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/35"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>Available for freelance</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {portraitSrc && (
          <div className="flex-shrink-0 w-full md:w-auto md:flex-shrink-0">
            <div className="aspect-[3/4] w-full md:w-64 lg:w-80 overflow-hidden rounded-2xl border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-shadow duration-300">
              <img
                src={portraitSrc}
                alt="Portrait of Aditi Katore"
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        )}
      </div>

      <h1
        className="font-display mt-14 mb-12 max-w-[18ch] text-[clamp(2.75rem,6.6vw,6.25rem)] leading-[0.98] font-normal tracking-[-0.02em] text-foreground md:mt-16 md:mb-16"
        id="intro-title"
      >
        “I create <em className="text-primary italic">thoughtful</em> digital experiences and{" "}
        <em className="text-primary italic">expressive</em> visual designs that connect ideas with{" "}
        <em className="text-primary italic">people.</em>”
      </h1>

      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6 md:pt-8">
        <ul
          className="m-0 flex list-none flex-wrap items-center gap-2 p-0"
          aria-label="Areas of focus"
        >
          {FOCUS_AREAS.map((area) => (
            <li
              key={area}
              className="rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground"
            >
              {area}
            </li>
          ))}
        </ul>

        <a
          href="#projects"
          aria-label="Scroll to selected work"
          className="group inline-flex items-center gap-2 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:text-primary"
        >
          <span>Selected work</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:border-primary group-hover:text-primary">
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
