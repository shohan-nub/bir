"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass } from "./celestial-art";
import { createGardenAir } from "./garden-air";
import { GardenVines } from "./garden-vines";
import styles from "./enchanted-garden.module.css";

export function EnchantedGarden() {
  const hostRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const airRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    const stage = stageRef.current;
    const canvas = airRef.current;
    if (!host || !stage || !canvas) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(stage);
    // matchMedia owns a scoped GSAP context, including the single pin and timeline.
    media.add("(prefers-reduced-motion: no-preference)", () => {
      host.dataset.animated = "";
      const air = createGardenAir(canvas);
      const q = gsap.utils.selector(stage);
      let playing = false;
      const sync = (trigger: ScrollTrigger) => {
        host.toggleAttribute("data-entered", trigger.progress > 0);
        playing = trigger.isActive;
        if (!air) return;
        if (playing) gsap.ticker.add(air.tick);
        else gsap.ticker.remove(air.tick);
      };

      const stems = [...stage.querySelectorAll<SVGPathElement>("[data-stem]")];
      stage.querySelectorAll<SVGGElement>("[data-flower]").forEach((flower, index) => {
        const stem = stems[index % stems.length];
        const along = (.045 + Math.floor(index / 3) * .074) * stem.getTotalLength();
        const {x, y} = stem.getPointAtLength(along);
        gsap.set(flower, { attr: { transform: `translate(${x} ${y})` } });
      });
      const film = gsap.timeline({
        defaults: {ease: "none"},
        scrollTrigger: {
          trigger: host, pin: stage, start: "top top",
          end: () => "+=" + Math.round(stage.offsetHeight * 5),
          scrub: .65, invalidateOnRefresh: true, onRefresh: sync, onToggle: sync,
          onUpdate(trigger) {
            if (host.hasAttribute("data-entered") !== (trigger.progress > 0)) sync(trigger);
          },
        },
        // A fast seek can leave the pin before its scrub has caught up.
        onUpdate() { if (!playing) air?.still(); },
      });

      film.fromTo(q("[data-vines]"), { scale: 3.65, transformOrigin: "48% 68%" },
          { scale: 1, duration: 14, ease: "sine.inOut" }, 0)
        .to(q("[data-grown]"), {
          attr: { d: (_: number, path: SVGPathElement) => path.dataset.grown!, "stroke-width": .85 },
          duration: 14, ease: "sine.inOut",
        }, 0)
        .to(q("#garden-silk stop"), {attr: {"stop-color": (i: number) => i % 2 ? "#b5ad72" : "#697951"}, duration: 9}, 5)
        .fromTo(q("[data-last-shot]"), { opacity: 1 }, { opacity: 0, duration: 13 }, 0)
        .fromTo(q("[data-flower] > g > use"), {scale: .01, opacity: 0, transformOrigin: "50% 65%"},
          {scale: 1, opacity: 1, duration: 4.5, stagger: {amount: 5.5}, ease: "sine.out"}, 10)
        .fromTo(q("[data-caption]"), {opacity: 0}, {opacity: 1, duration: 4}, 12)
        .fromTo(q("[data-world]"), {scale: 1, xPercent: 0}, {scale: 1.19, xPercent: -2.2, duration: 72}, 0)
        .fromTo(q("[data-fog]"), {opacity: .75, xPercent: -4}, {opacity: .12, xPercent: 4, duration: 66}, 4)
        .fromTo(q("[data-vines]"), {opacity: 1}, {opacity: .5, duration: 14}, 20)
        .to(q("[data-vines]"), {opacity: 0, duration: 8}, 60)
        .fromTo(q("[data-left-shade]"), {opacity: 0}, {opacity: 1, duration: 5}, 10)
        .to(q("[data-left-shade]"), {opacity: 0, duration: 5}, 29)
        .fromTo(q("[data-right-shade]"), {opacity: 0}, {opacity: 1, duration: 5}, 30)
        .to(q("[data-right-shade]"), {opacity: 0, duration: 5}, 47)
        .fromTo(q("[data-low-shade]"), {opacity: 0}, {opacity: 1, duration: 5}, 48)
        .to(q("[data-low-shade]"), {opacity: 0, duration: 5}, 65);

      const verses = q("[data-verse]");
      for (const [index, start, finish] of [[0,14,28], [1,32,46], [2,50,64]]) {
        film.fromTo(verses[index], {autoAlpha: 0, y: 15},
          {autoAlpha: 1, y: 0, duration: 3.8, ease: "sine.out"}, start)
          .to(verses[index], {autoAlpha: 0, y: -10, duration: 3}, finish);
      }
      film.fromTo(q("[data-portrait-shot]"), {opacity: 0, scale: 1.01},
          {opacity: 1, duration: 6}, 67)
        .to(q("[data-portrait-shot]"), {scale: 1.085, duration: 23}, 70)
        .fromTo(q("[data-soft-focus]"), {opacity: 1}, {opacity: 0, duration: 7, ease: "sine.inOut"}, 71)
        .fromTo(q("[data-sunlight]"), {opacity: 0, xPercent: -3}, {opacity: .8, xPercent: 2, duration: 12}, 70)
        .to(q("[data-caption]"), {opacity: 0, duration: 3}, 87)
        .fromTo(q("[data-petal-light]"), {opacity: 0, scale: 1}, {opacity: 1, scale: 1.06, duration: 8}, 92)
        .to(canvas, {opacity: 0, duration: 5, ease: "sine.inOut"}, 95);
      if (air) {
        film.to(air.wind, {life: 1, duration: 7}, 8)
          .to(air.wind, {butterflies: 1, duration: 6}, 12)
          .to(air.wind, {travel: 1, duration: 73}, 12)
          .to(air.wind, {butterflies: 0, duration: 8}, 64)
          .to(air.wind, {gust: 1, duration: 15, ease: "sine.inOut"}, 85);
      }
      return () => {
        if (air) {
          gsap.ticker.remove(air.tick);
          air.dispose();
        }
        delete host.dataset.entered;
        delete host.dataset.animated;
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div id="scene-03" ref={hostRef} className={styles.host}>
      <section ref={stageRef} className={styles.stage} aria-labelledby="garden-title">
        <div data-world="" className={styles.world} aria-hidden="true" />
        <div data-fog="" className={styles.fog} aria-hidden="true" />
        <div data-last-shot="" className={styles.lastShot} aria-hidden="true" />
        <GardenVines />
        <div data-left-shade="" className={styles.leftShade} aria-hidden="true" />
        <div data-right-shade="" className={styles.rightShade} aria-hidden="true" />
        <div data-low-shade="" className={styles.lowShade} aria-hidden="true" />
        <header data-caption="" className={styles.heading}>
          <Compass />
          <h2 id="garden-title"><span>Scene 03</span><i aria-hidden="true" />A World of Her Own</h2>
        </header>
        <div className={styles.verses}>
          <p data-verse="" className={styles.sunshine}>Some people carry <em>sunshine</em> wherever they go.</p>
          <p data-verse="" className={styles.warmth}>Some smiles make <span>the whole world</span> <em>feel warmer.</em></p>
          <p data-verse="" className={styles.ordinary}><span>And some souls make</span> ordinary moments <em>extraordinary.</em></p>
        </div>
        <div data-portrait-shot="" className={styles.portrait} role="img"
          aria-label="Rapunzel smiles at a golden butterfly among the garden roses, her hair woven with small flowers.">
          <div data-soft-focus="" className={styles.soft} />
          <div data-sunlight="" className={styles.sunlight} />
        </div>
        <div data-petal-light="" className={styles.petalLight} aria-hidden="true" />
        <canvas ref={airRef} className={styles.air} aria-hidden="true" />
      </section>
    </div>
  );
}
