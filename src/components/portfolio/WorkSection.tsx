import { useState } from "react";

import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { categoryFilters, portfolioProjects, type ProjectFilter } from "@/lib/portfolio-data";

export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All Projects");
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal<HTMLDivElement>();

  const visibleProjects = portfolioProjects.filter(
    (project) => activeFilter === "All Projects" || project.category === activeFilter,
  );

  const getCardVariant = (index: number): "featured" | "standard" | "spotlight" => {
    if (visibleProjects.length === 1) return "spotlight";
    if (index < 2) return "featured";
    // Keep the 3-column rows full: turn leftover cards into 2-up featured rows.
    const rest = visibleProjects.length - 2;
    const leftover = rest % 3 === 1 && rest >= 4 ? 4 : rest % 3 === 2 ? 2 : 0;
    if (index >= visibleProjects.length - leftover) return "featured";
    return "standard";
  };

  return (
    <section
      className="portfolio-container pt-4 pb-16 md:pt-8 md:pb-24 lg:pt-10 lg:pb-32"
      id="projects"
      aria-labelledby="work-title"
    >
      <div ref={headerRef} data-visible={headerVisible} className="reveal">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="m-0 text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
            <span className="tabular-nums text-primary">01</span>{" "}
            <span className="px-1.5 text-muted-foreground">/</span> Selected work
          </p>
          <p className="m-0 text-xs text-muted-foreground md:text-sm">
            A collection of ideas made tangible.
          </p>
        </div>

        <div className="mt-8 mb-8 flex flex-wrap items-end justify-between gap-4 md:mt-10 md:mb-10">
          <h2
            className="font-display m-0 text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] font-normal tracking-[-0.015em] text-foreground"
            id="work-title"
          >
            Work that <em className="text-primary italic">connects.</em>
          </h2>
          <p className="tabular-nums m-0 pb-1 text-xs font-medium text-muted-foreground md:text-sm">
            {visibleProjects.length.toString().padStart(2, "0")} projects
          </p>
        </div>

        <div
          className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:mb-12 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filter projects by category"
        >
          {categoryFilters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <Button
                key={filter}
                type="button"
                variant="ghost"
                data-active={isActive}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`h-10 shrink-0 gap-2 rounded-full border px-4 text-xs font-medium transition-all duration-200 md:text-[0.8125rem] ${
                  isActive
                    ? "border-foreground bg-foreground text-background hover:bg-foreground hover:text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/35 hover:bg-card hover:text-foreground"
                }`}
              >
                {isActive ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                ) : null}
                <span>{filter}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <div
          key={activeFilter}
          className="work-grid-animate grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-8"
          aria-live="polite"
        >
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              totalProjects={visibleProjects.length}
              variant={getCardVariant(index)}
            />
          ))}
        </div>
      ) : (
        <p
          key={`${activeFilter}-empty`}
          className="work-grid-animate font-display m-0 border-t border-border py-14 text-2xl text-muted-foreground md:py-20 md:text-3xl"
          role="status"
        >
          No published projects in this category yet.
        </p>
      )}
    </section>
  );
}
