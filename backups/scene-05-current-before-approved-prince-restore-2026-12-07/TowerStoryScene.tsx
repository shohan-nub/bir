"use client";

import { useLayoutEffect, useRef } from "react";
import { Compass } from "@/app/celestial-art";
import balcony from "./balcony.webp";
import recognition from "./recognition.webp";
import princessStanding from "./princess-standing.png";
import descentStart from "./princess-descent-start.png";
import descentLow from "./princess-descent-low.png";
import princeWalk from "./prince.webp";
import princeLookUp from "./steady.webp";
import princeCarry from "./greeting.webp";
import princeRear from "./prince-rear.png";
import { animateTower, ladder } from "./tower-story-animations";
import s from "./tower-story.module.css";

const narration = [
  "Somewhere beyond the enchanted garden, a beautiful story was waiting to unfold.",
  "He had travelled through a world full of wonders, but he had never seen anything quite like her.",
  "Perhaps the most beautiful part of a fairytale isn't finding the princess...",
  "It's the moment you finally get to stand beside her.",
];

function WoodenLadder() {
  return <g data-ladder opacity="0" transform="translate(660 885) rotate(76)">
    <defs>
      <linearGradient id="tower-ash"><stop stopColor="#47281c"/><stop offset=".28" stopColor="#b07a48"/><stop offset=".49" stopColor="#e1b47e"/><stop offset=".73" stopColor="#97613b"/><stop offset="1" stopColor="#583421"/></linearGradient>
      <linearGradient id="tower-rung" x2="0" y2="1"><stop stopColor="#e1b88b"/><stop offset=".45" stopColor="#b98555"/><stop offset="1" stopColor="#593723"/></linearGradient>
    </defs>
    {Array.from({length: 25}, (_, i) => <rect key={i} x="-15" y={-(i + 1) * ladder.pitch} width="30" height="4" rx="1.7" fill="url(#tower-rung)" />)}
    {[-17, 12].map(x => <rect key={x} x={x} y="-519" width="6" height="519" rx="2" fill="url(#tower-ash)" />)}
  </g>;
}

function PrincePoses() {
  // These transparent frames are the preserved crops from public/Inspected
  // image.png: walking, looking upward, and the side standing pose. Only one
  // frame is shown at a time by the GSAP timeline.
  return <>
    <image data-prince-walk href={princeWalk.src} x="-168.5" y="0" width="337" height="580" opacity="1" preserveAspectRatio="xMidYMid meet" />
    <image data-prince-look-up href={princeLookUp.src} x="-181.5" y="0" width="363" height="580" opacity="0" preserveAspectRatio="xMidYMid meet" />
    <image data-prince-carry href={princeCarry.src} x="-91" y="0" width="182" height="580" opacity="0" preserveAspectRatio="xMidYMid meet" />
    <g data-prince-rear opacity="0" transform="scale(.38)">
      <image href={princeRear.src} x="-512" y="0" width="1024" height="1536" preserveAspectRatio="xMidYMid meet" />
    </g>
  </>;
}

function TowerTableau() {
  return <svg viewBox="0 0 1536 1024" className={s.world} aria-hidden="true">
    <g data-camera>
      <image href={balcony.src} width="1536" height="1024" />
      <WoodenLadder />
      <image data-balcony-princess href={princessStanding.src} x="1011" y="353" width="62" height="143" preserveAspectRatio="xMidYMid meet" />
      <image data-balcony-recognition opacity="0" href={recognition.src} x="1013" y="353" width="58.34" height="143" preserveAspectRatio="xMidYMid meet" />
      <image data-descent-early opacity="0" href={descentStart.src} x="1017" y="407" width="68.35" height="160" preserveAspectRatio="xMidYMid meet" />
      <image data-descent-late opacity="0" href={descentLow.src} x="952" y="670" width="70.32" height="176" preserveAspectRatio="xMidYMid meet" />
      <image data-ground-princess opacity="0" href={princessStanding.src} x="966" y="591" width="141" height="325" preserveAspectRatio="xMidYMid meet" />
      <g data-prince opacity="0" transform="translate(720 580) scale(.55)"><PrincePoses /></g>
    </g>
  </svg>;
}

export function TowerStoryScene() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => root.current ? animateTower(root.current) : undefined, []);

  return <section id="scene-05" className={s.host} ref={root} aria-labelledby="tower-story-title">
    <div className={s.stage} data-stage>
        <div className={s.frame} role="img" aria-label="Khadijah waits on the flower-covered balcony as a traveller approaches from behind. He brings a ladder, and she descends in two quiet moments before they meet in the enchanted garden.">
        <div className={s.backdrop} style={{backgroundImage: `url(${balcony.src})`}} />
        <TowerTableau />
        <canvas className={s.air} data-air />
      </div>
      <div className={s.scrim} />
      <header className={s.heading}><Compass /><span>Scene 05</span><i /><h2 id="tower-story-title">The Princess in the Tower</h2></header>
      <div className={s.words}>{narration.map(line => <p key={line} data-verse>{line}</p>)}</div>
      <div className={s.dusk} data-dusk aria-hidden="true" />
      <div className={s.letter} data-letter aria-hidden="true" />
      <div className={s.petals} data-entry aria-hidden="true" />
    </div>
  </section>;
}
