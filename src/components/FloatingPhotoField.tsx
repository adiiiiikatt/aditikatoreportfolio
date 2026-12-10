import { useEffect, useRef, type RefObject } from "react";

import { personalPhotos } from "@/lib/portfolio-data";
import { useInteractivePointer } from "@/hooks/useInteractivePointer";

export type FloatingPhotoVariant = "hero" | "work" | "about";

type FloatingPhotoFieldProps = {
  variant: FloatingPhotoVariant;
  containerRef: RefObject<HTMLElement | null>;
};

type TrailSlot = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  rotation: number;
  scale: number;
  opacity: number;
  bornAt: number;
};

const HERO_ANGLES = [-6, 4.5, -3.5, 5.5, -4.5] as const;
const HERO_SCALES = [0.96, 1.02, 0.92, 1.0, 0.95] as const;

const WORK_ANCHORS = [
  { baseX: 0.14, baseY: 0.24, driftX: 48, driftY: 36, rotation: -5, scale: 0.96, maxOpacity: 0.28 },
  { baseX: 0.84, baseY: 0.52, driftX: -52, driftY: 42, rotation: 4.5, scale: 1.0, maxOpacity: 0.26 },
  { baseX: 0.22, baseY: 0.78, driftX: 40, driftY: -34, rotation: -3.5, scale: 0.94, maxOpacity: 0.24 },
] as const;

const ABOUT_ANCHORS = [
  { baseX: 0.12, baseY: 0.22, driftX: 34, driftY: 26, rotation: -5, scale: 0.96, maxOpacity: 0.42 },
  { baseX: 0.78, baseY: 0.18, driftX: -40, driftY: 30, rotation: 5.5, scale: 1.0, maxOpacity: 0.46 },
  { baseX: 0.62, baseY: 0.76, driftX: 38, driftY: -28, rotation: -3, scale: 0.94, maxOpacity: 0.38 },
] as const;

/**
 * Renders cursor-responsive background photography across Hero, Selected Work, and About.
 * Always keeps pointer-events disabled so foreground typography and project cards remain interactive.
 */
export function FloatingPhotoField({ variant, containerRef }: FloatingPhotoFieldProps) {
  const interactive = useInteractivePointer();
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!interactive || !container) {
      return;
    }

    let rafId = 0;
    let isInside = false;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let smoothX = 0.5;
    let smoothY = 0.5;

    if (variant === "hero") {
      const slots: TrailSlot[] = personalPhotos.map((_, idx) => ({
        x: 0,
        y: 0,
        targetX: 0,
        targetY: 0,
        rotation: HERO_ANGLES[idx % HERO_ANGLES.length] ?? 0,
        scale: HERO_SCALES[idx % HERO_SCALES.length] ?? 1,
        opacity: 0,
        bornAt: 0,
      }));

      let lastSpawnX = -999;
      let lastSpawnY = -999;
      let nextIndex = 0;
      const LIFETIME_MS = 1550;

      const onPointerMove = (event: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const localX = event.clientX - rect.left;
        const localY = event.clientY - rect.top;
        isInside = true;

        const dx = localX - lastSpawnX;
        const dy = localY - lastSpawnY;
        const dist = Math.hypot(dx, dy);

        if (dist >= 78) {
          const slot = slots[nextIndex % slots.length];
          if (slot) {
            const offsetX = ((nextIndex % 2 === 0 ? 1 : -1) * 18) + (dx * 0.12);
            const offsetY = ((nextIndex % 3 === 0 ? -1 : 1) * 14) + (dy * 0.12);
            slot.targetX = localX + offsetX;
            slot.targetY = localY + offsetY;
            if (slot.opacity < 0.05) {
              slot.x = localX;
              slot.y = localY;
            }
            slot.bornAt = performance.now();
            slot.opacity = 0.56;
          }
          lastSpawnX = localX;
          lastSpawnY = localY;
          nextIndex += 1;
        }
      };

      const onPointerLeave = () => {
        isInside = false;
      };

      const tick = (now: number) => {
        for (let i = 0; i < slots.length; i += 1) {
          const slot = slots[i];
          const el = itemRefs.current[i];
          if (!slot || !el) continue;

          slot.x += (slot.targetX - slot.x) * 0.11;
          slot.y += (slot.targetY - slot.y) * 0.11;

          const age = now - slot.bornAt;
          let targetAlpha = 0;
          if (slot.bornAt > 0 && age < LIFETIME_MS) {
            const progress = age / LIFETIME_MS;
            const fadeIn = Math.min(1, progress / 0.16);
            const fadeOut = progress > 0.48 ? Math.max(0, 1 - (progress - 0.48) / 0.52) : 1;
            targetAlpha = (isInside ? 0.54 : 0.36) * fadeIn * fadeOut;
          }

          slot.opacity += (targetAlpha - slot.opacity) * 0.12;
          const activeScale = slot.scale * (0.94 + slot.opacity * 0.14);

          el.style.opacity = slot.opacity.toFixed(3);
          el.style.transform = `translate3d(${slot.x.toFixed(1)}px, ${slot.y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${slot.rotation}deg) scale(${activeScale.toFixed(3)})`;
        }
        rafId = window.requestAnimationFrame(tick);
      };

      container.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave, { passive: true });
      rafId = window.requestAnimationFrame(tick);

      return () => {
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
        window.cancelAnimationFrame(rafId);
      };
    }

    const anchors = variant === "work" ? WORK_ANCHORS : ABOUT_ANCHORS;
    let ambientVisibility = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      isInside = true;
    };

    const onPointerLeave = () => {
      isInside = false;
    };

    const tick = () => {
      const rect = container.getBoundingClientRect();
      smoothX += (pointerX - smoothX) * 0.055;
      smoothY += (pointerY - smoothY) * 0.055;
      ambientVisibility += ((isInside ? 1 : 0) - ambientVisibility) * 0.065;

      const normX = smoothX - 0.5;
      const normY = smoothY - 0.5;

      for (let i = 0; i < anchors.length; i += 1) {
        const anchor = anchors[i];
        const el = itemRefs.current[i];
        if (!anchor || !el) continue;

        const px = anchor.baseX * rect.width + normX * anchor.driftX * 2;
        const py = anchor.baseY * rect.height + normY * anchor.driftY * 2;
        const rot = anchor.rotation + normX * 4;
        const scale = anchor.scale + ambientVisibility * 0.04;
        const opacity = anchor.maxOpacity * ambientVisibility;

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [containerRef, interactive, variant]);

  if (!interactive) {
    return null;
  }

  const photosToRender =
    variant === "hero"
      ? personalPhotos
      : variant === "work"
        ? [personalPhotos[2], personalPhotos[4], personalPhotos[1]].filter(
            (photo): photo is NonNullable<typeof photo> => Boolean(photo),
          )
        : [personalPhotos[0], personalPhotos[2], personalPhotos[4]].filter(
            (photo): photo is NonNullable<typeof photo> => Boolean(photo),
          );

  return (
    <div
      className={`floating-photo-field floating-photo-field--${variant}`}
      aria-hidden="true"
    >
      {photosToRender.map((photo, index) => (
        <div
          key={`${variant}-${photo.id}`}
          ref={(node) => {
            itemRefs.current[index] = node;
          }}
          className="floating-photo-card"
        >
          <img
            src={photo.src}
            alt=""
            loading="eager"
            decoding="async"
            style={{ objectPosition: photo.objectPosition }}
          />
        </div>
      ))}
    </div>
  );
}
