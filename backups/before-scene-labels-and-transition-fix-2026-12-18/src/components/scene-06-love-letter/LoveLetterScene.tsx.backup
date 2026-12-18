"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass } from "@/app/celestial-art";
import { LoveLetterContent } from "./LoveLetterContent";
import s from "./love-letter.module.css";

export function LoveLetterScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(host);

    // Gentle, unhurried emotional reveal for the Love Letter section.
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: host,
          start: "top 86%",
          once: true,
        },
      });
      reveal
        .from("[data-letter-glow]", { opacity: 0, duration: 1.35, ease: "sine.out" }, 0)
        .from("[data-letter-heading]", { opacity: 0, y: 14, duration: .9, ease: "power2.out" }, .08)
        .from("[data-letter-sheet]", { opacity: 0, y: 26, duration: 1.15, ease: "power2.out" }, .18);
    });

    // Subtle tabletop prop depth parallax on desktop only (keeps mobile touch crisp).
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const parallax = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: host,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      });
      parallax
        .to("[data-prop-flowers]", { y: -22 }, 0)
        .to("[data-prop-ink]", { y: -16 }, 0)
        .to("[data-prop-petals]", { y: -18 }, 0)
        .to("[data-prop-pen]", { y: -20 }, 0)
        .to("[data-prop-envelope]", { y: -16 }, 0);
    });

    return () => media.revert();
  }, []);

  return (
    <div className={s.host} id="scene-06" ref={hostRef}>
      <section className={s.stage} aria-labelledby="letter-scene-title">
        <div className={s.night} aria-hidden="true" />
        <div className={s.candlelight} data-letter-glow aria-hidden="true" />
        <div className={s.dust} aria-hidden="true" />
        <div className={s.sceneFrame}>
          <header className={s.heading} data-letter-heading>
            <Compass />
            <h2 id="letter-scene-title"><span>Scene 06</span><i />A Letter From My Heart</h2>
          </header>
          <Image
            className={s.driedFlowers}
            data-prop-flowers
            src="/images/scene-06/botanical-lavender-arrangement.png"
            alt=""
            aria-hidden="true"
            width={420}
            height={840}
          />
          <Image
            className={s.rosePetals}
            data-prop-petals
            src="/images/scene-06/dried-rose-petals.png"
            alt=""
            aria-hidden="true"
            width={420}
            height={420}
          />
          <Image className={s.inkBottle} data-prop-ink src="/images/scene-06/antique-ink-bottle.png" alt="" aria-hidden="true" width={260} height={260} />
          <Image className={s.fountainPen} data-prop-pen src="/images/scene-06/antique-fountain-pen.png" alt="" aria-hidden="true" width={720} height={420} />
          <Image className={s.vintageEnvelope} data-prop-envelope src="/images/scene-06/vintage-envelope.png" alt="" aria-hidden="true" width={360} height={240} />
          <div data-letter-sheet>
            <LoveLetterContent />
          </div>
        </div>
      </section>
    </div>
  );
}
