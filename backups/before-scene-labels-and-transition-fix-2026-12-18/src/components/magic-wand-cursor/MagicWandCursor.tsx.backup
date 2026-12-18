"use client";

import { useEffect, useRef } from "react";
import styles from "./magic-wand-cursor.module.css";

const SPARKLE_POOL_SIZE = 16;
const TRAIL_INTERVAL_MS = 38;
const TRAIL_MIN_DISTANCE = 12;

export function MagicWandCursor() {
  const wandRef = useRef<HTMLDivElement>(null);
  const poolRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wand = wandRef.current;
    if (!wand) return;

    let enabled = false;
    let visible = false;
    let pointerX = -100;
    let pointerY = -100;
    let lastTrailX = -100;
    let lastTrailY = -100;
    let lastTrailTime = 0;
    let poolIndex = 0;
    let rafId: number | null = null;
    let clickTimeout: number | null = null;

    const spawnSparkle = (x: number, y: number, dx: number, dy: number, size: number, duration: number, gold: boolean) => {
      if (reducedQuery.matches) return;
      const el = poolRef.current[poolIndex];
      poolIndex = (poolIndex + 1) % SPARKLE_POOL_SIZE;
      if (!el) return;

      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.dataset.tone = gold ? "gold" : "lavender";

      el.getAnimations().forEach((anim) => anim.cancel());
      el.animate(
        [
          {
            opacity: 0.95,
            transform: `translate3d(${x - size / 2}px, ${y - size / 2}px, 0) scale(0.45) rotate(0deg)`,
          },
          {
            opacity: 0.85,
            offset: 0.3,
            transform: `translate3d(${x - size / 2 + dx * 0.45}px, ${y - size / 2 + dy * 0.45}px, 0) scale(1.05) rotate(35deg)`,
          },
          {
            opacity: 0,
            transform: `translate3d(${x - size / 2 + dx}px, ${y - size / 2 + dy}px, 0) scale(0.2) rotate(80deg)`,
          },
        ],
        {
          duration,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );
    };

    const renderWand = () => {
      rafId = null;
      if (!wand) return;
      wand.style.transform = `translate3d(${pointerX - 4}px, ${pointerY - 4}px, 0)`;
    };

    const scheduleRender = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(renderWand);
      }
    };

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      wand.toggleAttribute("data-visible", next);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;

      const target = event.target instanceof Element ? event.target : null;
      const onTextField = Boolean(target?.closest('input, textarea, [contenteditable="true"]'));
      const onInteractive = !onTextField && Boolean(target?.closest('a, button, [role="button"], summary, label[for]'));

      wand.toggleAttribute("data-interactive", onInteractive);
      setVisible(!onTextField);
      scheduleRender();

      if (onTextField || reducedQuery.matches) return;

      const now = performance.now();
      const dist = Math.hypot(pointerX - lastTrailX, pointerY - lastTrailY);
      if (now - lastTrailTime >= TRAIL_INTERVAL_MS && dist >= TRAIL_MIN_DISTANCE) {
        lastTrailTime = now;
        lastTrailX = pointerX;
        lastTrailY = pointerY;
        const driftX = (Math.random() - 0.5) * 14;
        const driftY = 8 + Math.random() * 12;
        const size = 6 + Math.random() * 3.5;
        spawnSparkle(pointerX, pointerY, driftX, driftY, size, 520, poolIndex % 3 !== 0);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      scheduleRender();

      wand.setAttribute("data-clicking", "");
      if (clickTimeout !== null) window.clearTimeout(clickTimeout);
      clickTimeout = window.setTimeout(() => {
        wand.removeAttribute("data-clicking");
      }, 210);

      if (reducedQuery.matches) return;
      const burstCount = 5;
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + Math.random() * 0.45;
        const radius = 14 + Math.random() * 12;
        spawnSparkle(
          pointerX,
          pointerY,
          Math.cos(angle) * radius,
          Math.sin(angle) * radius + 4,
          7 + Math.random() * 3,
          480,
          i % 2 === 0,
        );
      }
    };

    const onLeave = () => setVisible(false);

    const enable = () => {
      if (enabled) return;
      enabled = true;
      document.documentElement.dataset.wandCursor = "active";
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      window.addEventListener("blur", onLeave);
    };

    const disable = () => {
      if (!enabled) return;
      enabled = false;
      setVisible(false);
      delete document.documentElement.dataset.wandCursor;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (clickTimeout !== null) {
        window.clearTimeout(clickTimeout);
        clickTimeout = null;
      }
    };

    const syncDevice = () => {
      if (fineQuery.matches) enable();
      else disable();
    };

    syncDevice();
    fineQuery.addEventListener("change", syncDevice);

    return () => {
      fineQuery.removeEventListener("change", syncDevice);
      disable();
    };
  }, []);

  return (
    <div className={styles.layer} aria-hidden="true">
      {Array.from({ length: SPARKLE_POOL_SIZE }, (_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            poolRef.current[idx] = el;
          }}
          className={styles.sparkle}
        />
      ))}
      <div ref={wandRef} className={styles.wand}>
        <span className={styles.tipHalo} />
        <svg viewBox="0 0 32 32" width="30" height="30" fill="none" className={styles.wandSvg}>
          <defs>
            <linearGradient id="wand-shaft" x1="8" y1="8" x2="29" y2="29" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5d598" />
              <stop offset="22%" stopColor="#9d6da6" />
              <stop offset="62%" stopColor="#5a3363" />
              <stop offset="100%" stopColor="#2f1738" />
            </linearGradient>
            <radialGradient id="wand-star" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#fffef2" />
              <stop offset="55%" stopColor="#ffe19e" />
              <stop offset="100%" stopColor="#e2a856" />
            </radialGradient>
          </defs>
          {/* Delicate slim fairytale wand shaft */}
          <path
            d="M8.4 8.4L27.8 27.8"
            stroke="#1b0d24"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity=".72"
          />
          <path
            d="M8.4 8.4L27.8 27.8"
            stroke="url(#wand-shaft)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Subtle antique-gold spiral filigree accents */}
          <path
            d="M11.6 10.6c.4.8-.2 1.8-1 1.6m4.5 2.1c.4.8-.2 1.8-1 1.6m4.5 2.1c.4.8-.2 1.8-1 1.6"
            stroke="#f7dba1"
            strokeWidth=".85"
            strokeLinecap="round"
            opacity=".88"
          />
          {/* Tiny purple-gold collar beneath star tip */}
          <circle cx="9.6" cy="9.6" r="1.45" fill="#d9a9ff" stroke="#f7dba1" strokeWidth=".65" />
          {/* Glowing 4-point star crystal aligned with exact click hotspot */}
          <path
            d="M4.2 0.8L5.3 3.1L7.6 4.2L5.3 5.3L4.2 7.6L3.1 5.3L0.8 4.2L3.1 3.1Z"
            fill="url(#wand-star)"
            stroke="#3a1f45"
            strokeWidth=".45"
            strokeLinejoin="round"
          />
          <circle cx="4.2" cy="4.2" r="1.15" fill="#fffef6" />
        </svg>
      </div>
    </div>
  );
}
