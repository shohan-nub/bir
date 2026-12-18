import { ArchAdventure, ForestWitches, PrincessHead } from "./ArchAdventure";
import sunset from "./purple-arch-reflection.webp";
import couple from "./sunset-hand-in-hand.webp";
import forest from "./wisteria-path.webp";
import s from "./tower-story.module.css";

const heroArt = "/images/khadijah-fairytale/scene-05-hero";
const encounterArt = "/images/khadijah-fairytale/arch-adventure";
const princessArt = "/Wistful%20Princess%20in%20Purple%20Gown.png";

export function ForestFrames() {
  return <svg className={s.forest} data-forest viewBox="0 120 1536 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <image href={forest.src} width="1536" height="1024" />
    <g>
      <ForestWitches />
      <g data-pair transform="translate(632 866)">
        <g transform="scale(1.54)">
        <g fill="#261622" opacity=".22">
          <ellipse cx="41" cy="-2" rx="25" ry="4" /><ellipse cx="106" cy="-2" rx="33" ry="4" />
        </g>
        <image data-companion filter="url(#tower-stride-companion)" href={`${heroArt}/companion.webp`} x="0" y="-240" width="82" height="240" />
        <image data-partner filter="url(#tower-stride-partner)" href={princessArt} x="34" y="-228" width="156" height="232" />
        </g>
      </g>
      <ArchAdventure />
    </g>
  </svg>;
}

export function SunsetFrame({animated = false}: {animated?: boolean}) {
  return <div className={animated ? `${s.sunsetArt} ${s.forest}` : s.sunsetArt}
    data-sunset={animated || undefined} style={{backgroundImage: `url(${sunset.src})`}}
    role="img" aria-label="Khadijah and the traveller stand hand in hand beneath purple wisteria. Their reflection meets the golden light on the shallow water.">
    <div className={s.sunsetCouple} style={{backgroundImage: `url(${couple.src})`}} />
  </div>;
}

const chapters = {
  forest: ["The journey begins", "Beyond the Tower",
    "With the tower now behind them, they followed the quiet forest path together, leaving the familiar world behind."],
  sunset: ["Together, beyond the forest", "Where Every Road Leads to You",
    "Hand in hand, they watched the evening unfold. The road ahead was unknown, but neither of them had to face it alone."],
};

export function StoryPassage({chapter, overlay = false}: {chapter: keyof typeof chapters; overlay?: boolean}) {
  const [label, title, narration] = chapters[chapter];
  return <div className={overlay ? `${s.passage} ${s.overlay}` : s.passage}
    data-passage={overlay ? chapter : undefined}>
    <span>{label}</span>
    <h3>{title}</h3>
    <i aria-hidden="true" />
    <p>{narration}</p>
  </div>;
}

const panels = [
  ["walk", "A New Journey", "They followed the path into the forest."],
  ["witches", "The Forest Witches", "Two witches stepped out of the trees and blocked their way."],
  ["reach", "A step forward", "He stepped in front of Khadijah and reached for his sword."],
  ["guard", "The drawn sword", "He held his blade between them and the witches."],
  ["load", "A stone", "Khadijah slipped a stone from her pouch into her gulti."],
  ["aim", "Taking aim", "She drew the elastic back and aimed down the path."],
  ["flight", "The release", "The stone flew past the witches and struck the path."],
  ["escape", "The retreat", "Both witches turned and ran back into the trees."],
  ["smile", "Together again", "They lowered their weapons and exchanged a smile."],
  ["continue", "Onward", "Side by side, they continued down the path."],
] as const;
type Beat = typeof panels[number][0];

function ForestStill({beat}: {beat: Beat}) {
  const walking = beat === "walk" || beat === "continue";
  const fleeing = beat === "escape";
  const gulti = beat === "load" || beat === "aim" || beat === "flight" || fleeing;
  return <svg viewBox="475 345 655 565" aria-hidden="true">
    <image href={forest.src} width="1536" height="1024" />
    {!walking && beat !== "smile" && <g>
      <g transform={fleeing ? "translate(943 547) scale(-1 1) rotate(6)" : "translate(861 604)"}>
        <image href={`${encounterArt}/thorn.webp`} x="-79" y="-190" width="158" height="190" />
      </g>
      <g transform={fleeing ? "translate(990 524) scale(-1 1) rotate(7)" : "translate(940 582)"}>
        <image href={`${encounterArt}/moth.webp`} x="-67" y="-140" width="134" height="140" />
      </g>
    </g>}
    {beat === "smile" ? <g>
      <image href={`${heroArt}/meeting.webp`} x="645" y="496" width="100" height="370" />
      <image href="/images/khadijah-fairytale/scene-05-princess-poses/princess-ground-facing-hero.webp" x="728" y="529" width="143" height="337" />
    </g> : <g transform={beat === "continue" ? "translate(38 -57)" : undefined}>
      {walking || beat === "witches" ?
        <image href={`${heroArt}/companion.webp`} x="632" y="496" width="126" height="370" /> :
        <image href={`${encounterArt}/${beat === "reach" ? "reach" : "guard"}.webp`} x="644" y="471" width="124" height="369" />}
      {gulti ? <g transform="translate(879 862) scale(-.68 .68)">
        <image href={`${encounterArt}/${beat === "load" ? "load" : "sling"}.webp`} y="-400" width="187" height="400" />
        <PrincessHead />
        {beat === "aim" && <path d="M2 -397 L138 -367 L24 -397" stroke="#65462d" strokeWidth="4" fill="none" />}
      </g> : <image href={princessArt} x="684" y="515" width="240" height="357" />}
    </g>}
    {beat === "flight" && <g>
      <path d="M873 589 Q889 568 905 564" fill="none" stroke="#fae1b5" strokeWidth="2" strokeDasharray="5 5" />
      <circle cx="912" cy="563" r="5.2" fill="#f5d6a3" stroke="#59452b" strokeWidth="2" />
    </g>}
  </svg>;
}

export function StaticForest() {
  return <div className={s.staticForest}>
    {panels.map(([beat, title, caption]) => <figure key={beat} data-still={beat}>
      <ForestStill beat={beat} />
      <figcaption>{beat === "walk" ? <StoryPassage chapter="forest" /> : <><strong>{title}</strong>{caption}</>}</figcaption>
    </figure>)}
    <figure data-still="sunset"><SunsetFrame /><figcaption><StoryPassage chapter="sunset" /></figcaption></figure>
  </div>;
}

