import stone from "./khadijah-gulti-stone.webp";
import load from "./khadijah-gulti-load.webp";
import aim from "./khadijah-gulti-aim.webp";
import release from "./khadijah-gulti-release.webp";
import forest from "./wisteria-path.webp";
import couple from "./sunset-hand-in-hand.webp";
import standing from "./princess-standing.png";
import type { BookMoment } from "./storybook";

const art = "/images/khadijah-fairytale/arch-adventure";
const poses = { stone, load, aim, release };
const leftEdges = { stone: 734, load: 736, aim: 741, release: 743 };

function Witches({ distant, fleeing }: { distant: boolean; fleeing: boolean }) {
  return <g>
    <g transform={fleeing ? "translate(926 566) scale(-1 1)" : distant ? "translate(877 573)" : "translate(887 623)"}>
      <image href={art + "/thorn.webp"} x="-57" y="-144" height="144" width="119" />
    </g>
    <g transform={fleeing ? "translate(979 528) scale(-1 1)" : distant ? "translate(966 552)" : "translate(977 612)"}>
      <image href={art + "/moth.webp"} x="-51" y="-106" height="106" width="102" />
    </g>
  </g>;
}

function GoldenTrail() {
  return <g data-golden-trail>
    {Array.from({length: 20}, (_, i) => {
      const x = 851 + i * 7.5;
      const y = 668 - i * 7 + 17 * Math.sin(i * .55);
      return <g key={i} data-firefly>
        <circle cx={x} cy={y} r={7 - i * .16} fill="#ffba54" opacity=".25" />
        <circle cx={x} cy={y} r={2.6 - i * .05} fill="#fff1b2" />
      </g>;
    })}
  </g>;
}

export function ForestIllustration({moment, still = false}: {moment: BookMoment; still?: boolean}) {
  const id = moment.id;
  const pose = id === "stone" || id === "load" || id === "aim" || id === "release" ? id : undefined;
  const guarding = id === "guard";
  const fleeing = id === "retreat";
  const reunion = id === "reunion";
  const behind = !guarding && !pose && !fleeing && !reunion;
  const center = pose || fleeing ? 811 : guarding ? 794 : 783;
  const width = still ? 800 : 1536;
  return <svg viewBox={`${center - width / 2} ${still ? 305 : 120} ${width} ${still ? 615 : 860}`}
    width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label={moment.alt}>
    <image href={forest.src} width="1536" height="1024" />
    {id !== "forest" && <rect width="1536" height="1024" fill="#362747" opacity={id === "quiet" || id === "watchers" ? .14 : .07} />}
    {(id === "watchers" || id === "blocked" || guarding || pose || fleeing) && <Witches distant={id === "watchers"} fleeing={fleeing} />}
    <g transform="translate(775 868) scale(.82) translate(-775 -868)">
    {reunion && <g>
      <image href="/images/khadijah-fairytale/scene-05-hero/meeting.webp" x="645" y="496" width="100" height="370" />
      <image href="/images/khadijah-fairytale/scene-05-princess-poses/princess-ground-facing-hero.webp" x="728" y="529" width="143" height="337" />
    </g>}
    {behind && <g>
      <ellipse cx="762" cy="871" rx="91" ry="7" fill="#362233" opacity=".28" />
      <image href={couple.src} x="635" y="505" width="252" height="375" />
    </g>}
    {(guarding || pose || fleeing) && <g>
      <ellipse cx="766" cy="869" rx="124" ry="6" fill="#362233" opacity=".23" />
      {guarding && <image href={standing.src} x="642" y="525" width="151" height="345" />}
      <image href={art + (fleeing ? "/reach.webp" : "/guard.webp")} x={guarding ? 759 : 651} y="496" height="370" width="126" />
      {(pose || fleeing) && <image href={poses[pose ?? "load"].src} x={leftEdges[pose ?? "load"]} y="531"
        width={poses[pose ?? "load"].width * 338 / poses[pose ?? "load"].height} height="338" />}
    </g>}
    </g>
    {id === "release" && <g data-projectile transform={still ? "translate(941 555)" : "translate(897 628)"}>
      <path d="M-12 2 -4 0" stroke="#ffe6ad" strokeLinecap="round" strokeWidth="2" />
      <circle r="4.1" fill="#e9d0a5" stroke="#543c30" strokeWidth="1.5" />
    </g>}
    {fleeing && <g transform="translate(967 609)" fill="none" stroke="#ffdda7" strokeWidth="2">
      <ellipse rx="12" ry="3" /><path d="m-10 -7 -4 -5 m13 4 1 -9 m7 10 5 -5" />
    </g>}
    {id === "lights" && <GoldenTrail />}
  </svg>;
}
