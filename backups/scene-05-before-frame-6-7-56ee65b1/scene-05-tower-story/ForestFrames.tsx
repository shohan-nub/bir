import { ArchAdventure, ForestWitches } from "./ArchAdventure";
import forest from "./wisteria-path.webp";
import s from "./tower-story.module.css";

const heroArt = "/images/khadijah-fairytale/scene-05-hero";

export function ForestFrames() {
  return <svg className={s.forest} data-forest viewBox="0 160 1536 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <image href={forest.src} width="1536" height="1024" />
    <g>
      <ForestWitches />
      <g data-pair transform="translate(620 916)">
        <g transform="scale(1.54)">
        <g fill="#261622" opacity=".22">
          <ellipse cx="41" cy="-2" rx="25" ry="4" /><ellipse cx="106" cy="-2" rx="33" ry="4" />
        </g>
        <image data-companion filter="url(#tower-stride-companion)" href={`${heroArt}/companion.webp`} x="0" y="-240" width="82" height="240" />
        <image data-partner filter="url(#tower-stride-partner)" href="/Wistful%20Princess%20in%20Purple%20Gown.png" x="34" y="-228" width="156" height="232" />
        </g>
      </g>
      <ArchAdventure />
    </g>
  </svg>;
}

export function StaticForest() {
  return <div className={s.staticForest}>
    <figure>
      <svg viewBox="270 430 980 560" role="img" aria-label="Khadijah and the traveller walk side by side on the woodland path.">
        <image href={forest.src} width="1536" height="1024" />
        <image href={`${heroArt}/companion.webp`} x="655" y="630" width="82" height="240" />
        <image href="/Wistful%20Princess%20in%20Purple%20Gown.png" x="692" y="649" width="145" height="221" />
      </svg>
      <figcaption><strong>A New Journey</strong> They followed the warm patches of sunlight deeper into the woods.</figcaption>
    </figure>
    <figure>
      <svg viewBox="400 320 850 600" role="img" aria-label="Two witches emerge farther up the same path.">
        <image href={forest.src} width="1536" height="1024" />
        <image href="/images/khadijah-fairytale/arch-adventure/thorn.webp" x="754" y="530" width="92" height="111" />
        <image href="/images/khadijah-fairytale/arch-adventure/moth.webp" x="837" y="516" width="79" height="84" />
      </svg>
      <figcaption><strong>The Forest Witches</strong> He drew his sword. Khadijah sent a pebble skipping across the path with her gulti. As the witches fled, the two exchanged a smile and walked on together.</figcaption>
    </figure>
  </div>;
}
