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
      className="portfolio-container border-t border-border pt-12 pb-8 md:pt-20 md:pb-10"
      id="contact"
    >
      <div
        ref={ref}
        data-visible={isVisible}
        className="reveal flex flex-col justify-between gap-10 pb-14 md:flex-row md:items-end md:pb-20"
      >
        <div className="max-w-2xl">
          <p className="m-0 text-xs font-semibold tracking-wider text-foreground uppercase">
            03 <span className="px-1 text-primary">—</span> Contact
          </p>
          <h2 className="font-display mt-6 mb-4 text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] font-normal tracking-[-0.015em] text-foreground md:mt-8">
            Let’s make something <em className="text-primary italic">meaningful.</em>
          </h2>
          <p className="m-0 text-sm text-muted-foreground md:text-base">
            Open to thoughtful collaborations and new ideas.
          </p>
        </div>

        {/* TODO: When contactEmail is populated in portfolio-data.ts, Email renders as the primary CTA; while null, fall back to LinkedIn as primary CTA. */}
        <div
          className="flex flex-wrap items-center gap-3 md:justify-end"
          aria-label="Contact and social links"
        >
          {contactEmail ? (
            <>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground no-underline transition-colors duration-200 hover:bg-foreground hover:text-background"
              >
                Email
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary"
              >
                Behance
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </>
          ) : (
            <>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground no-underline transition-colors duration-200 hover:bg-foreground hover:text-background"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors duration-200 hover:border-foreground/40 hover:bg-secondary"
              >
                Behance
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground md:text-sm">
        <span>Aditi Katore</span>
        <a
          href="#top"
          className="text-muted-foreground no-underline transition-colors duration-150 hover:text-primary"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
