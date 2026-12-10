import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const DESIGN_FOCUS = [
  "UI/UX",
  "Graphic Design",
  "Visual Storytelling",
  "Motion UI",
] as const;

const TOOLS = ["Figma", "Adobe Photoshop"] as const;

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      className="portfolio-container border-t border-border py-12 md:py-20 lg:py-28"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-xs font-semibold tracking-wider text-foreground uppercase">
          02 <span className="px-1 text-primary">—</span> About
        </p>
        <p className="m-0 text-xs text-muted-foreground md:text-sm">
          Design, empathy, and problem-solving.
        </p>
      </div>

      <div
        ref={ref}
        data-visible={isVisible}
        className="reveal mt-8 grid grid-cols-1 items-start gap-10 md:mt-12 lg:grid-cols-12 lg:gap-16"
      >
        <div className="lg:col-span-5">
          <div
            className="relative flex aspect-[4/5] w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-border bg-secondary/80 lg:max-w-none"
            aria-label="Aditi Katore portrait placeholder"
          >
            <div
              className="pointer-events-none absolute inset-4 rounded-xl border border-border/70"
              aria-hidden="true"
            />
            <span className="font-display text-7xl tracking-tight text-foreground/80 select-none md:text-8xl">
              AK
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10 lg:col-span-7">
          <div>
            <h2
              className="font-display m-0 text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[0.98] font-normal tracking-[-0.015em] text-foreground"
              id="about-title"
            >
              Making ideas
              <br />
              feel <em className="text-primary italic">human.</em>
            </h2>

            <p className="mt-6 mb-0 max-w-xl text-base leading-[1.75] text-foreground/90 md:mt-8 md:text-lg">
              Hi, I’m Aditi, a designer who loves turning ideas into visually calm and meaningful
              experiences. I work at the intersection of design, empathy, and problem-solving,
              crafting interfaces and brand systems that feel intuitive, purposeful, and
              human-centered.
            </p>

            <p className="mt-5 mb-0 text-xs font-medium text-muted-foreground md:text-sm">
              Based in Pune, India <span className="px-1 text-primary">·</span> Available for
              freelance
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-2">
            <div>
              <p className="m-0 mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Design focus
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {DESIGN_FOCUS.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground md:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="m-0 mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Tools
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {TOOLS.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground md:text-sm"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
