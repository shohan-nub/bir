"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./cinematic-auto-scroll.module.css";

const INTERRUPT_KEYS = new Set([
  " ",
  "Spacebar",
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
]);

function getMaxScrollY(): number {
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
}

function getScrollSpeedPxPerSec(reducedMotion: boolean): number {
  if (reducedMotion) return 64;
  const h = window.innerHeight || 800;
  if (window.innerWidth < 768) {
    return Math.max(82, Math.min(125, h * 0.125));
  }
  return Math.max(115, Math.min(175, h * 0.165));
}

export function CinematicAutoScroll() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const activeRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const virtualYRef = useRef<number>(0);
  const cleanupListenersRef = useRef<(() => void) | null>(null);

  const [isScrolling, setIsScrolling] = useState(false);

  const stopAutoScroll = useCallback(() => {
    if (!activeRef.current && rafRef.current === null) return;
    activeRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    cleanupListenersRef.current?.();
    cleanupListenersRef.current = null;
    setIsScrolling(false);
  }, []);

  const startAutoScroll = useCallback(() => {
    if (activeRef.current) return;

    const maxScroll = getMaxScrollY();
    if (maxScroll <= 2) return;

    // If the visitor explicitly clicks Play at the very end, restart from the top.
    if (window.scrollY >= maxScroll - 4) {
      window.scrollTo({ top: 0, behavior: "instant" });
      virtualYRef.current = 0;
    } else {
      virtualYRef.current = window.scrollY;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    activeRef.current = true;
    lastTimeRef.current = performance.now();
    setIsScrolling(true);

    const onManualInput = (event: Event) => {
      if (
        event.target instanceof Node &&
        buttonRef.current?.contains(event.target)
      ) {
        return;
      }
      stopAutoScroll();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (INTERRUPT_KEYS.has(event.key)) {
        stopAutoScroll();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopAutoScroll();
      }
    };

    window.addEventListener("wheel", onManualInput, { passive: true });
    window.addEventListener("touchstart", onManualInput, { passive: true });
    window.addEventListener("touchmove", onManualInput, { passive: true });
    window.addEventListener("pointerdown", onManualInput, { passive: true });
    window.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("visibilitychange", onVisibilityChange);

    cleanupListenersRef.current = () => {
      window.removeEventListener("wheel", onManualInput);
      window.removeEventListener("touchstart", onManualInput);
      window.removeEventListener("touchmove", onManualInput);
      window.removeEventListener("pointerdown", onManualInput);
      window.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };

    const step = (now: number) => {
      if (!activeRef.current) return;

      const dt = Math.min(0.05, Math.max(0, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const limit = getMaxScrollY();
      const speed = getScrollSpeedPxPerSec(reducedMotion);
      const nextY = Math.min(limit, virtualYRef.current + speed * dt);
      virtualYRef.current = nextY;

      // Native instant scrollTo per frame keeps GSAP ScrollTrigger 100% synced
      // without introducing a competing smooth-scroll engine.
      window.scrollTo({ top: nextY, behavior: "instant" });

      if (nextY >= limit - 1.5) {
        window.scrollTo({ top: limit, behavior: "instant" });
        stopAutoScroll();
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [stopAutoScroll]);

  useEffect(() => {
    return () => {
      stopAutoScroll();
    };
  }, [stopAutoScroll]);

  const handleToggle = () => {
    if (isScrolling) {
      stopAutoScroll();
    } else {
      startAutoScroll();
    }
  };

  return (
    <div
      className={styles.wrap}
      data-active={isScrolling ? "" : undefined}
      role="region"
      aria-label="Automatic storybook scrolling"
    >
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        onClick={handleToggle}
        aria-label={isScrolling ? "Pause automatic scrolling" : "Start automatic scrolling"}
        aria-pressed={isScrolling}
        title={isScrolling ? "Pause Auto Scroll" : "Play Auto Scroll"}
      >
        <span className={styles.icon} aria-hidden="true">
          {isScrolling ? (
            <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
              <rect x="3.2" y="2.5" width="3.1" height="11" rx="1" />
              <rect x="9.7" y="2.5" width="3.1" height="11" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
              <path d="M4.2 2.6a.9.9 0 0 1 1.35-.77l8.2 5.4a.9.9 0 0 1 0 1.54l-8.2 5.4a.9.9 0 0 1-1.35-.77V2.6Z" />
            </svg>
          )}
        </span>
        <span className={styles.label}>
          {isScrolling ? "Scrolling" : "Auto Scroll"}
        </span>
        {isScrolling && <span className={styles.dot} aria-hidden="true" />}
      </button>
    </div>
  );
}
