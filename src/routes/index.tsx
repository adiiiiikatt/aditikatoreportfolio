import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "@/components/portfolio/AboutSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { WorkSection } from "@/components/portfolio/WorkSection";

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
      { property: "og:image", content: "/og-image.png" },
      {
        property: "og:image:alt",
        content: "Aditi Katore — Visual Communication Designer",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-image.png" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  // Always start at the top on load/reload instead of restoring the old scroll position.
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <WorkSection />
        <AboutSection />
      </main>
      <ContactSection />
    </div>
  );
}
