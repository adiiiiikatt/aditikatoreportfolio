import { useEffect, useRef, useState } from "react";

/**
 * Observes an element entering the viewport once and marks it visible for
 * subtle CSS scroll-reveal transitions while honoring reduced motion.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  immediate = false,
): {
  ref: React.RefObject<T | null>;
  isVisible: boolean;
} {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(immediate);

  useEffect(() => {
    if (immediate || isVisible) return;

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    // Anchor jumps (e.g. clicking "About") can land past an element before the
    // observer fires; reveal anything already above the viewport bottom.
    if (element.getBoundingClientRect().top < window.innerHeight) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px 0px -48px 0px",
        threshold: 0.08,
      },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate, isVisible]);

  return { ref, isVisible };
}

/**
 * Tracks which section ID is currently active in the viewport for header nav highlighting.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateActive = () => {
      const scrollMarker = window.scrollY + 140;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 64;

      if (nearBottom && sectionIds.length > 0) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (lastId) setActiveId(lastId);
        return;
      }

      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sectionIds]);

  return activeId;
}
