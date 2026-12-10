import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";

import { FloatingPhotoField } from "@/components/FloatingPhotoField";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import {
  aboutContent,
  categoryFilters,
  navigationItems,
  personalPhotos,
  portfolioProjects,
  projectMatchesFilter,
  siteIdentity,
  skillGroups,
  type ProjectFilter,
} from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${siteIdentity.name} | ${siteIdentity.professionalTitle}` },
      {
        name: "description",
        content: siteIdentity.heroDescription,
      },
      { property: "og:title", content: `${siteIdentity.name} | ${siteIdentity.professionalTitle}` },
      {
        property: "og:description",
        content: siteIdentity.heroDescription,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All Projects");

  const heroRef = useRef<HTMLElement | null>(null);
  const workRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);

  const featuredProjects = portfolioProjects.filter((project) => project.featured);
  const visibleProjects = portfolioProjects.filter((project) =>
    projectMatchesFilter(project, activeFilter),
  );

  const heroPrimaryPhoto = personalPhotos[0];
  const aboutPrimaryPhoto = personalPhotos[1];
  const aboutAccentPhoto = personalPhotos[3];

  return (
    <div className="portfolio-page" id="top">
      <header className="site-header portfolio-container">
        <a className="brand-mark" href="#home" aria-label="Aditi Katore, back to top">
          {siteIdentity.monogram}
          <span>.</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={`mailto:${siteIdentity.email}`}>
          Get in touch <ArrowUpRight aria-hidden="true" />
        </a>
      </header>

      <main>
        {/* 01 — HERO */}
        <section
          ref={heroRef}
          className="hero-section interactive-photo-section"
          id="home"
          aria-labelledby="hero-title"
        >
          <FloatingPhotoField variant="hero" containerRef={heroRef} />

          <div className="portfolio-container hero-section__inner">
            <div className="hero-kicker-row">
              <p className="intro-kicker">
                <span className="intro-kicker__dot" aria-hidden="true" />
                <span>01 — {siteIdentity.professionalTitle}</span>
                <span className="intro-location">· {siteIdentity.location}</span>
              </p>
            </div>

            <div className="hero-grid">
              <div className="hero-content">
                <h1 className="hero-title" id="hero-title">
                  ADITI <span>KATORE</span>
                </h1>
                <p className="hero-subtitle">{siteIdentity.professionalTitle}</p>
                <p className="hero-statement">“{siteIdentity.heroDescription}”</p>

                <div className="hero-actions">
                  <a className="hero-action hero-action--primary" href="#work">
                    Explore My Work <ArrowDown aria-hidden="true" />
                  </a>
                  <a className="hero-action hero-action--secondary" href="#contact">
                    Contact Me <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>

              {heroPrimaryPhoto ? (
                <figure className="hero-portrait">
                  <div className="hero-portrait__frame">
                    <img
                      src={heroPrimaryPhoto.src}
                      alt={heroPrimaryPhoto.alt}
                      loading="eager"
                      decoding="async"
                      style={{ objectPosition: heroPrimaryPhoto.objectPosition }}
                    />
                  </div>
                  <figcaption className="hero-portrait__caption">
                    <span>{siteIdentity.name}</span>
                    <span>UI/UX & Visual Design</span>
                  </figcaption>
                </figure>
              ) : null}
            </div>

            <div className="hero-footer-bar">
              <div className="intro-focus" aria-label="Specialisations">
                {siteIdentity.specialisations.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
              <a className="scroll-indicator" href="#work" aria-label="Scroll to selected work">
                <span>Scroll to explore</span>
                <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 02 — SELECTED WORK */}
        <section
          ref={workRef}
          className="selected-work-section interactive-photo-section"
          id="work"
          aria-labelledby="selected-work-title"
        >
          <FloatingPhotoField variant="work" containerRef={workRef} />

          <div className="portfolio-container section-foreground">
            <div className="section-topline">
              <p className="section-index">
                02 <span>—</span> Selected Work
              </p>
              <p className="section-note">Curated UI/UX, Motion & Visual Communication</p>
            </div>

            <div className="work-heading-row">
              <h2 className="section-heading" id="selected-work-title">
                Work that <em>connects.</em>
              </h2>
              <a className="section-jump-link" href="#all-projects">
                View all {portfolioProjects.length} projects <ArrowDown aria-hidden="true" />
              </a>
            </div>

            <div className="project-grid project-grid--selected">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} eager={index < 2} />
              ))}
            </div>
          </div>
        </section>

        {/* 03 — ALL PROJECTS */}
        <section
          className="all-projects-section portfolio-container"
          id="all-projects"
          aria-labelledby="all-projects-title"
        >
          <div className="section-topline">
            <p className="section-index">
              03 <span>—</span> All Projects
            </p>
            <p className="section-note">Published works from Behance</p>
          </div>

          <div className="work-heading-row">
            <h2 className="section-heading" id="all-projects-title">
              Project <em>archive.</em>
            </h2>
            <p className="work-count" aria-live="polite">
              {visibleProjects.length.toString().padStart(2, "0")}{" "}
              {visibleProjects.length === 1 ? "project" : "projects"}
            </p>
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
            <div className="project-grid project-grid--archive" aria-live="polite">
              {visibleProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <div className="empty-projects" role="status">
              <p>
                No standalone {activeFilter} projects are published on Behance yet — visual identity
                and branding systems appear within the UI/UX case studies.
              </p>
            </div>
          )}
        </section>

        {/* 04 — ABOUT */}
        <section
          ref={aboutRef}
          className="about-section interactive-photo-section"
          id="about"
          aria-labelledby="about-title"
        >
          <FloatingPhotoField variant="about" containerRef={aboutRef} />

          <div className="portfolio-container section-foreground">
            <div className="section-topline">
              <p className="section-index">
                04 <span>—</span> About
              </p>
              <p className="section-note">Design, empathy & visual storytelling</p>
            </div>

            <div className="about-grid">
              <div className="about-text-column">
                <h2 className="section-heading" id="about-title">
                  A little <em>about me.</em>
                </h2>

                <div className="about-copy">
                  {aboutContent.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="about-links" aria-label="Profile links">
                  <a href={siteIdentity.behanceUrl} target="_blank" rel="noreferrer">
                    Behance Profile <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a href={siteIdentity.linkedinUrl} target="_blank" rel="noreferrer">
                    LinkedIn Profile <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>

              {aboutPrimaryPhoto ? (
                <div className="about-media-column">
                  <figure className="about-portrait-primary">
                    <img
                      src={aboutPrimaryPhoto.src}
                      alt={aboutPrimaryPhoto.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: aboutPrimaryPhoto.objectPosition }}
                    />
                  </figure>
                  {aboutAccentPhoto ? (
                    <figure className="about-portrait-accent">
                      <img
                        src={aboutAccentPhoto.src}
                        alt={aboutAccentPhoto.alt}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: aboutAccentPhoto.objectPosition }}
                      />
                    </figure>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* 05 — SKILLS & TOOLS */}
        <section
          className="skills-section portfolio-container"
          id="skills"
          aria-labelledby="skills-title"
        >
          <div className="section-topline">
            <p className="section-index">
              05 <span>—</span> Skills & Tools
            </p>
            <p className="section-note">Disciplines & creative software</p>
          </div>

          <h2 className="section-heading" id="skills-title">
            Craft & <em>capabilities.</em>
          </h2>

          <div className="skills-editorial-grid">
            {skillGroups.map((group) => (
              <div className="skill-column" key={group.title}>
                <div className="skill-column__header">
                  <span className="skill-column__index">{group.index}</span>
                  <h3 className="skill-column__title">{group.title}</h3>
                </div>
                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 06 — CONTACT */}
      <footer className="contact-section portfolio-container" id="contact">
        <div className="contact-topline">
          <p className="section-index">
            06 <span>—</span> Contact
          </p>
          <p className="section-note">Available for thoughtful collaborations</p>
        </div>

        <div className="contact-main">
          <div className="contact-copy">
            <h2 className="contact-heading">
              Let’s make something <em>meaningful.</em>
            </h2>
            <p className="contact-subtitle">
              Open to UI/UX design, visual communication, and creative collaborations.
            </p>
            <a className="contact-email-large" href={`mailto:${siteIdentity.email}`}>
              <Mail aria-hidden="true" />
              <span>{siteIdentity.email}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="contact-links" aria-label="Contact and social links">
            <a href={`mailto:${siteIdentity.email}`}>
              Email <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={siteIdentity.behanceUrl} target="_blank" rel="noreferrer">
              Behance <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={siteIdentity.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-note">
          <span>
            {siteIdentity.name} · {siteIdentity.professionalTitle}
          </span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
