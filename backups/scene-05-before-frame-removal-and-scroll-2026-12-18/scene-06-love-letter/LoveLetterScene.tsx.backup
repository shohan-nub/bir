"use client";

import Image from "next/image";
import { Compass } from "@/app/celestial-art";
import { LoveLetterContent } from "./LoveLetterContent";
import s from "./love-letter.module.css";

export function LoveLetterScene() {
  return (
    <div className={s.host} id="scene-06">
      <section className={s.stage} aria-labelledby="letter-scene-title">
        <div className={s.night} aria-hidden="true" />
        <div className={s.candlelight} aria-hidden="true" />
        <div className={s.dust} aria-hidden="true" />
        <div className={s.sceneFrame}>
          <header className={s.heading}>
            <Compass />
            <h2 id="letter-scene-title"><span>Scene 06</span><i />A Letter From My Heart</h2>
          </header>
          <Image
            className={s.driedFlowers}
            src="/images/scene-06/botanical-lavender-arrangement.png"
            alt=""
            aria-hidden="true"
            width={420}
            height={840}
          />
          <Image
            className={s.rosePetals}
            src="/images/scene-06/dried-rose-petals.png"
            alt=""
            aria-hidden="true"
            width={420}
            height={420}
          />
          <Image className={s.inkBottle} src="/images/scene-06/antique-ink-bottle.png" alt="" aria-hidden="true" width={260} height={260} />
          <Image className={s.fountainPen} src="/images/scene-06/antique-fountain-pen.png" alt="" aria-hidden="true" width={720} height={420} />
          <Image className={s.vintageEnvelope} src="/images/scene-06/vintage-envelope.png" alt="" aria-hidden="true" width={360} height={240} />
          <LoveLetterContent />
        </div>
      </section>
    </div>
  );
}
