import { ArrowUpRight } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import type { PortfolioProject } from "@/lib/portfolio-data";

type ProjectCardProps = {
  project: PortfolioProject;
  index: number;
  variant?: "featured" | "standard" | "spotlight";
};

export function ProjectCard({
  project,
  index,
  variant = "standard",
}: ProjectCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLAnchorElement>();
  const numberLabel = String(index + 1).padStart(2, "0");

  const spanClass =
    variant === "spotlight"
      ? "md:col-span-2 lg:col-span-6"
      : variant === "featured"
        ? "lg:col-span-3"
        : "lg:col-span-2";

  const isSpotlight = variant === "spotlight";
  const isFeatured = variant === "featured";

  return (
    <a
      ref={ref}
      data-visible={isVisible}
      style={{ "--reveal-delay": `${Math.min(index, 5) * 45}ms` } as React.CSSProperties}
      className={`reveal group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-foreground no-underline transition-all duration-300 hover:border-foreground/25 hover:shadow-[0_14px_34px_-18px_rgba(25,23,21,0.18)] ${
        isSpotlight ? "md:grid md:grid-cols-12 md:items-stretch" : ""
      } ${spanClass}`}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} on Behance`}
    >
      <div
        className={`relative overflow-hidden bg-muted ${
          isSpotlight
            ? "aspect-[16/10] md:col-span-7 md:aspect-[16/10]"
            : isFeatured
              ? "aspect-[16/10]"
              : "aspect-[4/3]"
        }`}
      >
        <img
          src={project.cover}
          alt={`${project.title} project cover`}
          loading={index > 1 ? "lazy" : "eager"}
          className="block h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <span
          className="absolute right-3.5 bottom-3.5 grid h-10 w-10 place-items-center rounded-full border border-border/70 bg-background/95 text-foreground shadow-sm backdrop-blur-xs transition-all duration-200 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:border-primary group-focus-visible:bg-primary group-focus-visible:text-primary-foreground md:translate-y-1 md:opacity-90 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <div
        className={`flex flex-1 flex-col justify-between gap-3 p-5 md:p-6 ${
          isSpotlight ? "md:col-span-5 md:p-8" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wider text-primary uppercase">
            {project.category}
          </span>
          <span className="tabular-nums text-xs font-medium text-muted-foreground">
            {numberLabel}
          </span>
        </div>

        <h3
          className={`font-display m-0 font-normal tracking-[-0.01em] text-foreground transition-colors duration-200 group-hover:text-primary ${
            isSpotlight
              ? "text-2xl leading-[1.14] md:text-4xl"
              : isFeatured
                ? "text-2xl leading-[1.16] md:text-[1.75rem]"
                : "text-xl leading-[1.2] md:text-[1.45rem]"
          }`}
        >
          {project.title}
        </h3>
      </div>
    </a>
  );
}
