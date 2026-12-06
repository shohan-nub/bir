"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass } from "./celestial-art";
import { createMeadowLight } from "./meadow-light";
import styles from "./tower-meadow.module.css";

function HairSweep() {
  // Converging strands share a wave, with slight differences in curl and sheen.
  const curve = (offset: number) =>
    `M 1710 ${210 + offset * .22} C 1230 ${-420 + offset * .75}, 1040 ${1040 + offset * 1.2}, 470 ${530 + offset} S -110 ${350 + offset * .6}, -390 ${710 + offset * .4}`;
  return (
    <svg className={styles.sweep} viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="meadow-silk" x1="0" y1="0" x2=".8" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#70421e" /><stop offset=".28" stopColor="#deac62" />
          <stop offset=".46" stopColor="#ffe1a0" /><stop offset=".68" stopColor="#b77d3b" />
          <stop offset=".91" stopColor="#edc677" /><stop offset="1" stopColor="#815129" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        {Array.from({ length: 52 }, (_, index) => (
          <path key={index} d={curve((index - 26) * 4 + Math.sin(index * 2.1) * 3)}
            pathLength="1" strokeDasharray="1 1" strokeDashoffset="1"
            stroke={index % 7 === 0 ? "#ffdf99" : "url(#meadow-silk)"}
            strokeWidth={index < 4 || index > 48 ? 1.2 : 5.8}
            opacity={index % 5 === 0 ? .76 : 1} />
        ))}
      </g>
    </svg>
  );
}

export function TowerMeadow() {
  const container = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLElement>(null);
  const particles = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const host = container.current;
    const stage = scene.current;
    const canvas = particles.current;
    if (!host || !stage || !canvas) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // The last viewport of the preceding pin is this shot's first frame.
      host.dataset.overlap = "";
      const select = gsap.utils.selector(stage);
      const motes = createMeadowLight(canvas);
      const updatePlayback = (self: ScrollTrigger) => {
        host.toggleAttribute("data-entered", self.progress > 0);
        host.toggleAttribute("data-playing", self.isActive);
        if (!motes) return;
        if (self.isActive) gsap.ticker.add(motes.draw);
        else gsap.ticker.remove(motes.draw);
      };
      const film = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: host, pin: stage, start: "top top",
          end: () => "+=" + Math.round(stage.offsetHeight * 3),
          scrub: .65, invalidateOnRefresh: true,
          onToggle: updatePlayback, onRefresh: updatePlayback,
          onUpdate(self) {
            // Covers a jump straight across the entire scene in either direction.
            if (host.hasAttribute("data-entered") !== (self.progress > 0)) updatePlayback(self);
          },
        },
      });
      film.fromTo(select("[data-afterglow]"), { opacity: 1 }, { opacity: 0, duration: .2 }, 0)
        .fromTo(select("[data-land]"), { scale: 1 }, { scale: 1.13, duration: 1 }, 0)
        .fromTo(select("[data-mist]"), { opacity: .96 }, { opacity: 0, duration: .22 }, .045)
        .fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: .125 }, .015)
        .fromTo(select("[data-portrait]"), { opacity: 0, yPercent: 3, scale: .92 },
          { opacity: 1, yPercent: 0, scale: 1, duration: .17 }, .135)
        .to(select("[data-portrait]"), { scale: 1.14, xPercent: -2, duration: .57 }, .305)
        .fromTo(select("[data-caption]"), { opacity: 0 }, { opacity: 1, duration: .08 }, .14)
        .fromTo(select("[data-first]"), { autoAlpha: 0, y: 15 }, { autoAlpha: 1, y: 0, duration: .1 }, .24)
        .to(select("[data-first]"), { autoAlpha: 0, y: -12, duration: .065 }, .475)
        .fromTo(select("[data-second]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .095 }, .545)
        .to(select("[data-second], [data-caption]"), { autoAlpha: 0, duration: .065 }, .845)
        .to(canvas, { opacity: .12, duration: .12 }, .87)
        .fromTo(select("[data-dusk]"), { opacity: 0 }, { opacity: .89, duration: .13 }, .87)
        .to(select("." + styles.sweep + " path"), { attr: { "stroke-dashoffset": 0 }, duration: .14 }, .85)
        .fromTo(select("svg." + styles.sweep), { scale: .98 }, { scale: 3.65, duration: .115, ease: "power2.in" }, .885);
      if (motes) {
        film.to(motes.light, { scatter: 1, duration: .24, ease: "power2.out" }, 0)
          .to(motes.light, { approach: 1, duration: .7 }, .24);
      }
      return () => {
        if (motes) {
          gsap.ticker.remove(motes.draw);
          motes.dispose();
        }
        delete host.dataset.overlap;
        delete host.dataset.entered;
        delete host.dataset.playing;
      };
    }, stage);
    return () => media.revert();
  }, []);

  return (
    <div ref={container} className={styles.host} id="scene-02">
      <section ref={scene} className={styles.stage} aria-labelledby="meadow-title">
        <div className={styles.land} data-land aria-hidden="true" />
        <div className={styles.mist} data-mist aria-hidden="true" />
        <div className={styles.portrait} data-portrait role="img" aria-label="Rapunzel looks across a wildflower meadow toward her tower. Sunlight catches her long, windblown golden hair.">
          <div className={styles.figure} /><div className={styles.locks} />
        </div>
        <div className={styles.shade} aria-hidden="true" />
        <div className={styles.afterglow} data-afterglow aria-hidden="true" />
        <canvas ref={particles} className={styles.motes} aria-hidden="true" />
        <header className={styles.heading} data-caption>
          <Compass />
          <h2 id="meadow-title"><span>Scene 02</span><i aria-hidden="true" />The Star That Led Me to You</h2>
        </header>
        <div className={styles.narration}>
          <p data-first>Every universe has <em>its own magic...</em></p>
          <p data-second>But mine became magical <em>when you appeared.</em></p>
        </div>
        <div className={styles.dusk} data-dusk aria-hidden="true" />
        <HairSweep />
      </section>
    </div>
  );
}
