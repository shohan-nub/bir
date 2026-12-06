"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Constellations, StarSystem } from "./celestial-art";
import { createStarfield } from "./starfield";

export function Beginning() {
  const scene = useRef<HTMLElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const cue = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const stage = scene.current;
    const canvas = sky.current;
    const anchor = stage?.querySelector<HTMLElement>(".star-anchor");
    if (!stage || !canvas || !anchor) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const field = createStarfield(canvas, anchor);
      if (field) gsap.ticker.add(field.draw);
      const entrance = gsap.timeline({ defaults: { ease: "power2.out" } });
      entrance.fromTo(".night-veil", { opacity: 1 }, { opacity: 0, duration: 1.65 }, 0)
        .from(".star-system", { opacity: 0, scale: .78, duration: 1.65 }, .27)
        .from(".scene-heading, .scene-footer, .corner", { opacity: 0, duration: 1.15 }, .5)
        .from(".narration, .story-ornament", { opacity: 0, y: 10, duration: 1.35 }, .68);
      if (field) entrance.to(field.motion, { light: 1, duration: 1.4 }, .35);

      const journey = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage, pin: true, start: "top top",
          end: () => "+=" + Math.round(stage.offsetHeight * 2.65),
          scrub: .8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate(self) {
            if (!cue.current) return;
            const label = self.progress >= .98 ? "Replay scene" : self.progress > .04 ? "Scroll to continue" : "Scroll to begin";
            if (cue.current.textContent !== label) cue.current.textContent = label;
            stage.style.setProperty("--progress", String(self.progress));
          },
        },
      });
      trigger.current = journey.scrollTrigger ?? null;
      journey.to(".nebula", { scale: 1.34, duration: 1 }, 0)
        .to(".constellations", { scale: 1.6, opacity: 0, duration: .78 }, 0)
        .to(".orbits", { scale: 1.65, rotation: 15, opacity: .4, duration: .86 }, 0)
        .to(".sun", { scale: 1.8, duration: .76 }, 0)
        .to(".verse-one", { autoAlpha: 0, y: -16, duration: .17 }, .18)
        .fromTo(".verse-two", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .2 }, .35)
        .to(".verse-two, .story-ornament", { autoAlpha: 0, duration: .13 }, .79)
        .to(".scene-heading, .corner, .scene-meter", { autoAlpha: 0, duration: .12 }, .85)
        .to(".sun", { scale: 12, duration: .24, ease: "power2.in" }, .76)
        .fromTo(".bloom", { scale: .02, opacity: 0 }, { scale: 1, opacity: 1, duration: .2, ease: "power2.in" }, .8)
        .to(".scroll-cue", { color: "#38281e", duration: .025 }, .975)
        .to(".scroll-cue svg", { rotation: 180, duration: .05 }, .95);
      if (field) journey.to(field.motion, { travel: 1, duration: 1 }, 0);

      return () => {
        if (field) {
          gsap.ticker.remove(field.draw);
          field.dispose();
          canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
        }
        trigger.current = null;
        stage.style.removeProperty("--progress");
        if (cue.current) cue.current.textContent = "Scroll to begin";
      };
    }, stage);
    return () => media.revert();
  }, []);

  function advance() {
    const active = trigger.current;
    if (!active) return;
    const target = active.progress < .53 ? .58 : active.progress < .98 ? 1 : 0;
    window.scrollTo({ top: active.start + (active.end - active.start) * target, behavior: "smooth" });
  }

  return (
    <main ref={scene} className="scene relative isolate overflow-hidden" aria-labelledby="scene-title">
      <div className="nebula absolute inset-0" aria-hidden="true" />
      <div className="vignette absolute inset-0" aria-hidden="true" />
      <Constellations />
      <canvas ref={sky} className="sky absolute inset-0" aria-hidden="true" />
      <StarSystem />
      <div className="bloom" aria-hidden="true" />

      <header className="scene-heading flex items-center">
        <Compass />
        <h1 id="scene-title" className="flex items-center">
          <span className="scene-no">Scene 01</span>
          <span className="name-divider" aria-hidden="true" />
          <span>The Beginning</span>
        </h1>
      </header>
      <span className="corner top-corner" aria-hidden="true" />
      <div className="narration text-center">
        <p className="verse verse-one"><span>Before the universe knew</span>{" "}<em>what beauty was...</em></p>
        <p className="verse verse-two"><span>Somewhere, a beautiful story</span>{" "}<em>was waiting to begin.</em></p>
        <div className="story-ornament" aria-hidden="true"><i /><b /><i /></div>
      </div>
      <footer className="scene-footer">
        <span className="corner bottom-corner" aria-hidden="true" />
        <button type="button" className="scroll-cue" onClick={advance}>
          <span ref={cue}>Scroll to begin</span>
          <svg aria-hidden="true" width="13" height="22" viewBox="0 0 13 22" fill="none">
            <path d="M6.5 1v18m-4-5 4 5 4-5" stroke="currentColor" strokeWidth=".9" />
          </svg>
        </button>
        <div className="scene-meter" aria-hidden="true"><i /><b /><i /></div>
      </footer>
      <div className="night-veil absolute inset-0 pointer-events-none" aria-hidden="true" />
    </main>
  );
}
