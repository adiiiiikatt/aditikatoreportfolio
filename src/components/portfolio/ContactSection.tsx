import { ArrowUpRight } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { contactEmail } from "@/lib/portfolio-data";

const BEHANCE_URL = "https://www.behance.net/aditikatore26";
const LINKEDIN_URL =
  "https://www.linkedin.com/profile-thirdparty-redirect/AgGvCWrVjdqNqwAAAaEV3SYF9GYzRYL7SIKoM83WtZy-BIXYRXqrMErOSAJ_lGboB_-edcaSN4mGJNet81KJ51nveQH_cB9_HiUOMjYCAK8F69ByQgSJlmxJ64MmSfaa";

export function ContactSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <footer
      className="portfolio-container border-t border-border pt-16 pb-10 md:pt-24 md:pb-12"
      id="contact"
    >
      <div
        ref={ref}
        data-visible={isVisible}
        className="reveal flex flex-col justify-between gap-10 pb-16 md:flex-row md:items-end md:pb-24"
      >
        <div className="max-w-2xl">
          <p className="m-0 text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
            <span className="tabular-nums text-primary">03</span>{" "}
            <span className="px-1.5 text-muted-foreground">/</span> Contact
          </p>
          <h2 className="font-display mt-6 mb-4 text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98] font-normal tracking-[-0.02em] text-foreground md:mt-8">
            Let’s make something <em className="text-primary italic">meaningful.</em>
          </h2>
          <p className="m-0 text-sm text-muted-foreground md:text-base">
            Open to thoughtful collaborations and new ideas.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-3 md:justify-end"
          aria-label="Contact and social links"
        >
          {contactEmail ? (
            <>
              <a
                href={`mailto:${contactEmail}`}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground no-underline transition-colors duration-200 hover:bg-foreground hover:text-background"
              >
                <span>Email</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary"
              >
                <span>Behance</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </>
          ) : (
            <>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground no-underline transition-colors duration-200 hover:bg-foreground hover:text-background"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary"
              >
                <span>Behance</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="space-y-1.5 lg:col-span-6">
          <p className="m-0 text-sm font-semibold text-foreground">Aditi Katore</p>
          <p className="m-0 text-xs text-muted-foreground">Visual Communication Designer</p>
          <p className="m-0 text-xs text-muted-foreground">Pune, India</p>
        </div>

        <nav className="flex flex-col gap-2.5 lg:col-span-3" aria-label="Footer navigation">
          <a
            href="#projects"
            className="w-fit text-xs text-muted-foreground no-underline transition-colors duration-150 hover:text-primary md:text-sm"
          >
            Selected work
          </a>
          <a
            href="#about"
            className="w-fit text-xs text-muted-foreground no-underline transition-colors duration-150 hover:text-primary md:text-sm"
          >
            About
          </a>
          <a
            href="#contact"
            className="w-fit text-xs text-muted-foreground no-underline transition-colors duration-150 hover:text-primary md:text-sm"
          >
            Contact
          </a>
        </nav>

        <div className="flex flex-col justify-between gap-4 lg:col-span-3 lg:items-end">
          <div className="flex flex-col gap-2.5 lg:items-end">
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-fit items-center gap-1.5 text-xs text-muted-foreground no-underline transition-colors duration-150 hover:text-primary md:text-sm"
            >
              <span>Behance</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-fit items-center gap-1.5 text-xs text-muted-foreground no-underline transition-colors duration-150 hover:text-primary md:text-sm"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            {contactEmail ? (
              <a
                href={`mailto:${contactEmail}`}
                className="group inline-flex w-fit items-center gap-1.5 text-xs text-muted-foreground no-underline transition-colors duration-150 hover:text-primary md:text-sm"
              >
                <span>Email</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : null}
          </div>

          <a
            href="#top"
            className="w-fit text-xs text-muted-foreground no-underline transition-colors duration-150 hover:text-primary md:text-sm"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
