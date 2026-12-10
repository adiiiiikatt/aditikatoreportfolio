import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { portfolioTools } from "@/lib/portfolio-data";

const DESIGN_FOCUS = ["UI/UX", "Graphic Design", "Visual Storytelling", "Motion UI"] as const;

// Optional portrait: drop a file at src/assets/aditi-photo.jpg (or .jpeg/.png/.webp)
// and Vite will automatically include it here with no further edits needed.
const optionalPortraitModules = import.meta.glob<{ default: string }>(
  "../../assets/aditi-photo.{jpg,jpeg,png,webp}",
  { eager: true },
);
const portraitSrc = Object.values(optionalPortraitModules)[0]?.default ?? null;

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: portraitRef, isVisible: portraitVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      className="portfolio-container border-t border-border py-16 md:py-24 lg:py-32"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
          <span className="tabular-nums text-primary">02</span>{" "}
          <span className="px-1.5 text-muted-foreground">/</span> About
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
        <div className="space-y-6 lg:col-span-5">
          <h2
            className="font-display m-0 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.98] font-normal tracking-[-0.015em] text-foreground"
            id="about-title"
          >
            Making ideas
            <br />
            feel <em className="text-primary italic">human.</em>
          </h2>

          <p className="m-0 text-xs font-medium text-muted-foreground md:text-sm">
            Based in Pune, India <span className="px-1 text-primary">·</span> Available for
            freelance
          </p>

          {portraitSrc ? (
            <div
              ref={portraitRef}
              data-visible={portraitVisible}
              style={{ "--reveal-delay": "90ms" } as React.CSSProperties}
              className="reveal pt-2"
            >
              <div className="aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl border border-border bg-secondary/40 shadow-xs sm:max-w-sm">
                <img
                  src={portraitSrc}
                  alt="Portrait of Aditi Katore"
                  width={768}
                  height={960}
                  loading="lazy"
                  className="block h-full w-full object-cover object-[50%_24%]"
                />
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-between gap-10 lg:col-span-7">
          <p className="m-0 max-w-2xl text-base leading-[1.8] text-foreground/90 md:text-lg">
            Hi, I’m Aditi, a designer who loves turning ideas into visually calm and meaningful
            experiences. I work at the intersection of design, empathy, and problem-solving,
            crafting interfaces and brand systems that feel intuitive, purposeful, and
            human-centered.
          </p>

          <div className="grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-2">
            <div>
              <p className="m-0 mb-3 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Design focus
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {DESIGN_FOCUS.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground md:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="m-0 mb-3 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Tools
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {portfolioTools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground md:text-sm"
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
