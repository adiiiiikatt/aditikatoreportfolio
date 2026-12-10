import { useEffect, useState } from "react";

/**
 * Detects whether fine pointer hover interactions should run.
 * Disables cursor-following effects on touch devices, narrow viewports,
 * and when the user prefers reduced motion.
 */
export function useInteractivePointer(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const widthQuery = window.matchMedia("(min-width: 768px)");

    const update = () => {
      setEnabled(pointerQuery.matches && widthQuery.matches && !motionQuery.matches);
    };

    update();
    pointerQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    widthQuery.addEventListener("change", update);

    return () => {
      pointerQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
      widthQuery.removeEventListener("change", update);
    };
  }, []);

  return enabled;
}
