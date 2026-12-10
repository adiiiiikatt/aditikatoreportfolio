import { ArrowDownRight } from "lucide-react";

const FOCUS_AREAS = ["UI/UX Design", "Graphic Design", "Visual Storytelling"] as const;

export function HeroSection() {
  return (
    <section
      className="portfolio-container pt-14 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28"
      id="top"
      aria-labelledby="intro-title"
    >
      <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          Visual communication designer
        </span>
        <span className="text-muted-foreground">— Pune, India</span>
      </div>

      <h1
        className="font-display mt-8 mb-8 text-[clamp(3.75rem,11vw,8rem)] leading-[0.92] font-normal tracking-[-0.02em] text-foreground md:mt-10 md:mb-10"
        id="intro-title"
      >
        Aditi <span className="text-primary italic">Katore</span>
      </h1>

      <div className="grid max-w-4xl grid-cols-1 items-start gap-6 md:grid-cols-[minmax(200px,0.65fr)_minmax(280px,1fr)] md:gap-10">
        <p className="m-0 text-sm font-semibold tracking-wide text-foreground md:pt-1.5 md:text-base">
          Visual Communication Designer
        </p>
        <div className="space-y-8">
          <p className="font-display m-0 max-w-xl text-2xl leading-[1.32] text-muted-foreground md:text-[1.75rem]">
            “I create thoughtful digital experiences and expressive visual designs that connect
            ideas with people.”
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background no-underline transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
            >
              Selected work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-6 py-2.5 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      <div
        className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5 text-xs font-semibold tracking-wider text-muted-foreground uppercase md:mt-16"
        aria-label="Areas of focus"
      >
        {FOCUS_AREAS.map((area, index) => (
          <span key={area} className="inline-flex items-center gap-5">
            {index > 0 ? (
              <span className="text-primary" aria-hidden="true">
                ·
              </span>
            ) : null}
            <span className="text-foreground/90">{area}</span>
          </span>
        ))}
        <a
          href="#projects"
          aria-label="Scroll to selected work"
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground no-underline transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:border-primary hover:text-primary"
        >
          <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
