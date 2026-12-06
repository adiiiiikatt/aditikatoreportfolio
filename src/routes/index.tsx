import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  categoryFilters,
  contactEmail,
  portfolioProjects,
  portfolioTools,
  type ProjectFilter,
} from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aditi Katore | Visual Communication Designer" },
      {
        name: "description",
        content:
          "Explore the real UI/UX, graphic, and motion projects of Aditi Katore, a visual communication designer.",
      },
      { property: "og:title", content: "Aditi Katore | Visual Communication Designer" },
      {
        property: "og:description",
        content:
          "Thoughtful digital experiences and expressive visual designs that connect ideas with people.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All Projects");
  const visibleProjects = portfolioProjects.filter(
    (project) => activeFilter === "All Projects" || project.category === activeFilter,
  );

  return (
    <main className="portfolio-page">
      <header className="site-header portfolio-container">
        <a className="brand-mark" href="#top" aria-label="Aditi Katore, back to top">
          AK<span>.</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="availability-link" href="https://www.behance.net/aditikatore26" target="_blank" rel="noreferrer">
          Available for freelance <ArrowUpRight aria-hidden="true" />
        </a>
      </header>

      <section className="intro portfolio-container" id="top" aria-labelledby="intro-title">
        <p className="intro-kicker">
          <span className="intro-kicker__dot" aria-hidden="true" />
          Visual communication designer <span className="intro-location">— Pune, India</span>
        </p>
        <h1 className="intro-title" id="intro-title">
          Aditi <span>Katore</span>
        </h1>
        <div className="intro-details">
          <p className="intro-role">Visual Communication Designer</p>
          <p className="intro-statement">
            “I create thoughtful digital experiences and expressive visual designs that connect
            ideas with people.”
          </p>
        </div>
        <div className="intro-focus" aria-label="Areas of focus">
          <span>UI/UX Design</span>
          <span>Graphic Design</span>
          <span>Visual Storytelling</span>
          <a href="#projects" aria-label="Scroll to work">
            <ArrowDownRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="work-section portfolio-container" id="projects" aria-labelledby="work-title">
        <div className="section-topline">
          <p className="section-index">01 <span>—</span> Work</p>
          <p className="section-note">A collection of ideas made tangible.</p>
        </div>
        <div className="work-heading-row">
          <h2 className="section-heading" id="work-title">
            Work that <em>connects.</em>
          </h2>
          <p className="work-count">{visibleProjects.length.toString().padStart(2, "0")} projects</p>
        </div>

        <div className="category-filters" role="group" aria-label="Filter projects by category">
          {categoryFilters.map((filter) => (
            <Button
              key={filter}
              type="button"
              variant="ghost"
              className="category-filter"
              data-active={activeFilter === filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>

        {visibleProjects.length > 0 ? (
          <div className="project-grid" aria-live="polite">
            {visibleProjects.map((project, index) => (
              <a
                className="project-card"
                href={project.href}
                key={project.title}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} on Behance`}
              >
                <div className="project-card__media">
                  <img src={project.cover} alt={`${project.title} project cover`} loading={index > 2 ? "lazy" : "eager"} />
                  <span className="project-card__open" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
                <div className="project-card__meta">
                  <span className="project-card__category">{project.category}</span>
                  <span className="project-card__number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
              </a>
            ))}
          </div>
        ) : (
          <p className="empty-projects" role="status">
            No published projects in this category yet.
          </p>
        )}
      </section>

      <section className="about-section portfolio-container" id="about" aria-labelledby="about-title">
        <div className="section-topline">
          <p className="section-index">02 <span>—</span> About</p>
          <p className="section-note">Design, empathy, and problem-solving.</p>
        </div>
        <div className="about-layout">
          <h2 className="section-heading" id="about-title">
            Making ideas<br />
            feel <em>human.</em>
          </h2>
          <div className="about-copy">
            <p>
              Hi, I’m Aditi, a designer who loves turning ideas into visually calm and meaningful
              experiences. I work at the intersection of design, empathy, and problem-solving,
              crafting interfaces and brand systems that feel intuitive, purposeful, and
              human-centered.
            </p>
            <p className="about-location">Based in Pune, India <span>·</span> Available for freelance</p>
          </div>
        </div>
        <div className="practice-grid">
          <div className="practice-item">
            <p className="practice-label">Design focus</p>
            <p className="practice-value">UI/UX · Graphic Design · Visual Storytelling · Motion UI</p>
          </div>
          <div className="practice-item">
            <p className="practice-label">Tools</p>
            <ul className="tools-list" aria-label="Design tools">
              {portfolioTools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="contact-section portfolio-container" id="contact">
        <div className="contact-copy">
          <p className="section-index">03 <span>—</span> Contact</p>
          <h2 className="contact-heading">Let’s make something <em>meaningful.</em></h2>
          <p className="contact-subtitle">Open to thoughtful collaborations and new ideas.</p>
        </div>
        <div className="contact-links" aria-label="Contact and social links">
          <a href="https://www.behance.net/aditikatore26" target="_blank" rel="noreferrer">
            Behance <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/profile-thirdparty-redirect/AgGvCWrVjdqNqwAAAaEV3SYF9GYzRYL7SIKoM83WtZy-BIXYRXqrMErOSAJ_lGboB_-edcaSN4mGJNet81KJ51nveQH_cB9_HiUOMjYCAK8F69ByQgSJlmxJ64MmSfaa"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={`mailto:${contactEmail}`}>
            {contactEmail} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="footer-note">
          <span>Aditi Katore</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
