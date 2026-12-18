"use client";

import { useLayoutEffect, useRef } from "react";
import { Compass } from "@/app/celestial-art";
import strideMap from "./stride-displacement.png";
import { ForestFrames, StaticForest, SunsetFrame } from "./ForestFrames";
import balcony from "./balcony.webp";
import { animateTower, ladder } from "./tower-story-animations";
import s from "./tower-story.module.css";

const heroArt = "/images/khadijah-fairytale/scene-05-hero";

const princessArt = "/images/khadijah-fairytale/scene-05-princess-poses";

const narration = [
  "Somewhere beyond the enchanted garden, a beautiful story was waiting to unfold.",
  "He had travelled through a world full of wonders, but he had never seen anything quite like her.",
  "Perhaps the most beautiful part of a fairytale isn't finding the princess...",
  "It's the moment you finally get to stand beside her.",
];

function WoodenLadder() {
  return <g data-ladder opacity="0" transform={`translate(${ladder.x} ${ladder.y}) rotate(${ladder.angle})`}>
    <defs>
      <linearGradient id="tower-ash"><stop stopColor="#47281c"/><stop offset=".28" stopColor="#b07a48"/><stop offset=".49" stopColor="#e1b47e"/><stop offset=".73" stopColor="#97613b"/><stop offset="1" stopColor="#583421"/></linearGradient>
      <linearGradient id="tower-rung" x2="0" y2="1"><stop stopColor="#e1b88b"/><stop offset=".45" stopColor="#b98555"/><stop offset="1" stopColor="#593723"/></linearGradient>
    </defs>
    {Array.from({length: 25}, (_, i) => <rect key={i} x="-15" y={-(i + 1) * ladder.pitch} width="30" height="4" rx="1.7" fill="url(#tower-rung)" />)}
    {[-17, 12].map(x => <rect key={x} x={x} y="-519" width="6" height="519" rx="2" fill="url(#tower-ash)" />)}
  </g>;
}

function TowerTableau() {
  return <svg viewBox="0 0 1536 1024" className={s.world} aria-hidden="true">
    <defs>
      {["enter", "carry", "approach", "companion", "partner", "thorn", "moth"].map(id =>
        <filter key={id} id={`tower-stride-${id}`} x="-6%" y="-4%" width="112%" height="108%" colorInterpolationFilters="sRGB">
          <feImage href={strideMap.src} preserveAspectRatio="none" result="stride" />
          <feDisplacementMap data-stride={id} in="SourceGraphic" in2="stride" scale="0"
            xChannelSelector="R" yChannelSelector="G" />
        </filter>)}
    </defs>
    <g data-camera>
      <image href={balcony.src} width="1536" height="1024" />
      <WoodenLadder />
      <image data-balcony-princess opacity="0" href={`${princessArt}/princess-balcony-looking-down.webp`} x="1011" y="353" width="62" height="143" preserveAspectRatio="xMidYMid meet" />
      <g data-climb transform="translate(1052 525) scale(.8)">
        <image data-descent-early opacity="0" href={`${princessArt}/princess-descent-upper.webp`}
          x="-32" y="-179" width="76" height="180" />
        <image data-descent-late opacity="0" href={`${princessArt}/princess-descent-middle.webp`}
          x="-28" y="-180" width="76" height="181" transform="rotate(8 0 0)" />
      </g>
      <image data-ground-princess href={`${princessArt}/princess-ground-facing-hero.webp`} x="973" y="692" width="94" height="218" preserveAspectRatio="xMidYMid meet" />
      <image data-enter filter="url(#tower-stride-enter)" opacity="0" href={`${heroArt}/hero-walking-toward-princess.png`} x="694" y="684" width="158" height="237" />
      <image data-amazed opacity="0" href={`${heroArt}/wonder.webp`} x="817" y="684" width="80" height="237" />
      <image data-arrival filter="url(#tower-stride-carry)" opacity="0" href={`${heroArt}/hero-arriving-with-ladder.png`} x="718" y="700" width="166" height="249" />
      <image data-brace opacity="0" href={`${heroArt}/bracing-ladder.webp`} x="894" y="669" width="99" height="244" />
      <image data-glance opacity="0" href={`${heroArt}/hero-looking-up.png`} x="797" y="682" width="158" height="237" />
      <image data-walk filter="url(#tower-stride-approach)" href={`${heroArt}/hero-walking-toward-princess.png`} x="844" y="655" width="174" height="261" />
      <image data-close opacity="0" href={`${heroArt}/meeting.webp`} x="892" y="669" width="64" height="241" />
    </g>
  </svg>;
}

export function TowerStoryScene() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => root.current ? animateTower(root.current) : undefined, []);

  return <section id="scene-05" className={s.host} ref={root} aria-labelledby="tower-story-title">
    <div className={s.stage} data-stage>
        <div className={s.frame} role="img" aria-label="Khadijah waits on the flower-covered balcony as a traveller approaches from behind. He brings a ladder, and she descends in two quiet moments before they meet, walk the forest path, drive off the witches and stand hand in hand at sunset.">
        <div className={s.backdrop} style={{backgroundImage: `url(${balcony.src})`}} />
        <TowerTableau />
        <ForestFrames />
        <SunsetFrame animated />
        <div className={s.mist} data-mist />
        <canvas className={s.air} data-air />
      </div>
      <div className={s.scrim} />
      <header data-tower-heading className={s.heading}><Compass /><span>Scene 05</span><i /><h2 id="tower-story-title">The Princess in the Tower</h2></header>
      <div className={s.forestHeading} data-forest-heading aria-hidden="true"><Compass /><span data-frame-title="5">Frame 5 &middot; A New Journey</span><span data-frame-title="6">Frame 6 &middot; The Forest Witches</span><span data-frame-title="7">Frame 7 &middot; The Sunset Path</span></div>
      <div className={s.words}>{narration.map(line => <p key={line} data-verse>{line}</p>)}</div>
      <p className={s.subtitle} data-subtitle lang="bn">এত সুন্দর... OMG!</p>
      <div className={s.petals} data-entry aria-hidden="true" />
    </div>
    <StaticForest />
  </section>;
}
