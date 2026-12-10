import { ArrowUpRight } from "lucide-react";

import type { PortfolioProject } from "@/lib/portfolio-data";

type ProjectCardProps = {
  project: PortfolioProject;
  index: number;
  eager?: boolean;
};

/**
 * Editorial project card linking directly to the original Behance case study.
 */
export function ProjectCard({ project, index, eager = false }: ProjectCardProps) {
  return (
    <a
      className="project-card"
      href={project.href}
      target="_blank"
      rel="noreferrer"
      data-aspect={project.aspectRatio}
      aria-label={`View ${project.title} on Behance`}
    >
      <div className="project-card__media">
        <img
          src={project.cover}
          alt={`${project.title} cover artwork`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="project-card__indicator" aria-hidden="true">
          <span>View Project</span>
          <ArrowUpRight />
        </span>
      </div>
      <div className="project-card__meta">
        <span className="project-card__category">{project.category}</span>
        <span className="project-card__number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__description">{project.description}</p>
    </a>
  );
}
