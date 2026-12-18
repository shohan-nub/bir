import type { CSSProperties } from "react";
import stone from "./khadijah-gulti-stone.webp";
import load from "./khadijah-gulti-load.webp";
import aim from "./khadijah-gulti-aim.webp";
import release from "./khadijah-gulti-release.webp";
import forest from "./wisteria-path.webp";
import couple from "./sunset-hand-in-hand.webp";
import standing from "./princess-standing.png";
import type { BookMoment, PageAmbient } from "./storybook";
import s from "./tower-story.module.css";

const art = "/images/khadijah-fairytale/arch-adventure";
const poses = { stone, load, aim, release };
const leftEdges = { stone: 734, load: 736, aim: 741, release: 743 };

const ambientMotes = [
  { x: "54%", y: "26%", d: "0s", t: "6.4s", sz: "5px" },
  { x: "66%", y: "38%", d: "1.1s", t: "7.2s", sz: "4px" },
  { x: "78%", y: "31%", d: "2.3s", t: "5.8s", sz: "6px" },
  { x: "47%", y: "48%", d: "0.7s", t: "6.9s", sz: "4px" },
  { x: "71%", y: "58%", d: "1.9s", t: "7.5s", sz: "5px" },
  { x: "84%", y: "47%", d: "2.8s", t: "6.1s", sz: "4px" },
  { x: "59%", y: "66%", d: "0.4s", t: "7.8s", sz: "5px" },
  { x: "38%", y: "34%", d: "1.6s", t: "6.6s", sz: "4px" },
  { x: "29%", y: "56%", d: "2.5s", t: "7.1s", sz: "5px" },
  { x: "88%", y: "64%", d: "1.3s", t: "6.2s", sz: "4px" },
] as const;

// Fireflies winding along the mossy stone path in ch5-golden-lights.webp (1344x756).
const goldenTrailCoords = [
  [574, 594], [610, 566], [648, 540], [674, 514], [656, 488],
  [688, 466], [728, 444], [752, 422], [724, 404], [696, 390],
  [736, 372], [776, 356], [760, 338], [790, 326], [816, 314],
  [630, 528], [704, 456], [744, 412],
] as const;

export function AmbientLayer({ ambient, still = false }: { ambient: PageAmbient; still?: boolean }) {
  if (still || ambient === "none") return null;
  if (ambient === "shimmer") {
    return <div className={s.ambientShimmer} aria-hidden="true" />;
  }
  if (ambient === "glow") {
    return <div className={s.ambientGlow} aria-hidden="true" />;
  }
  const layerClass =
    ambient === "petals" ? s.ambientPetals
    : ambient === "stars" ? s.ambientStars
    : s.ambientFireflies;
  return (
    <div className={layerClass} aria-hidden="true">
      {ambientMotes.map((mote, idx) => (
        <span
          key={idx}
          style={{
            left: mote.x,
            top: mote.y,
            width: mote.sz,
            height: mote.sz,
            animationDelay: mote.d,
            animationDuration: mote.t,
          }}
        />
      ))}
    </div>
  );
}

export function StoryPlate({
  src,
  moment,
  still = false,
}: {
  src: string;
  moment: BookMoment;
  still?: boolean;
}) {
  const vars = {
    "--focal-desktop": moment.focal ?? "50% 45%",
    "--focal-mobile": moment.mobileFocal ?? moment.focal ?? "50% 45%",
  } as CSSProperties;

  return (
    <div className={s.plate} style={vars}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={moment.alt}
        className={s.plateImg}
        decoding="async"
        loading={still ? "lazy" : "eager"}
      />
      <AmbientLayer ambient={moment.ambient} still={still} />
    </div>
  );
}

export function GoldenLightsIllustration({moment, still = false}: {moment: BookMoment; still?: boolean}) {
  const src = moment.plate ?? "/images/khadijah-fairytale/story-pages/ch5-golden-lights.webp";
  const vars = {
    "--focal-desktop": moment.focal ?? "64% 48%",
    "--focal-mobile": moment.mobileFocal ?? "68% 46%",
  } as CSSProperties;

  return (
    <div className={s.plate} style={vars}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={moment.alt}
        className={s.plateImg}
        decoding="async"
        loading={still ? "lazy" : "eager"}
      />
      {!still && (
        <svg
          className={s.goldenOverlay}
          viewBox="0 0 1344 756"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g data-golden-trail>
            {goldenTrailCoords.map(([x, y], i) => (
              <g key={i} data-firefly>
                <circle cx={x} cy={y} r={9 - (i % 4)} fill="#ffcf72" opacity=".32" />
                <circle cx={x} cy={y} r={2.8 - (i % 3) * 0.45} fill="#fff7d4" />
              </g>
            ))}
          </g>
        </svg>
      )}
      <AmbientLayer ambient="fireflies" still={still} />
    </div>
  );
}

function Witches({
  distant,
  fleeing,
  shadowFilter,
  witchFilter,
}: {
  distant: boolean;
  fleeing: boolean;
  shadowFilter: string;
  witchFilter: string;
}) {
  return (
    <g opacity={distant ? .66 : fleeing ? .78 : .96} filter={witchFilter}>
      {!distant && (
        <>
          <ellipse
            cx={fleeing ? 928 : 890}
            cy={fleeing ? 569 : 624}
            rx={fleeing ? 42 : 52}
            ry="7"
            fill="#190e24"
            opacity={fleeing ? .3 : .46}
            filter={shadowFilter}
          />
          <ellipse
            cx={fleeing ? 980 : 977}
            cy={fleeing ? 531 : 614}
            rx={fleeing ? 36 : 46}
            ry="6.5"
            fill="#190e24"
            opacity={fleeing ? .28 : .44}
            filter={shadowFilter}
          />
        </>
      )}
      <g
        transform={
          fleeing ? "translate(938 560) scale(-.92 .92)"
          : distant ? "translate(868 564) scale(.76)"
          : "translate(887 623)"
        }
      >
        <image href={art + "/thorn.webp"} x="-57" y="-144" height="144" width="119" />
      </g>
      <g
        transform={
          fleeing ? "translate(992 522) scale(-.88 .88)"
          : distant ? "translate(966 544) scale(.74)"
          : "translate(977 612)"
        }
      >
        <image href={art + "/moth.webp"} x="-51" y="-106" height="106" width="102" />
      </g>
    </g>
  );
}

export function ForestIllustration({moment, still = false}: {moment: BookMoment; still?: boolean}) {
  const id = moment.id;
  const uid = `${id}-${still ? "s" : "a"}`;
  const pose = id === "stone" || id === "load" || id === "aim" || id === "release" ? id : undefined;
  const guarding = id === "guard";
  const fleeing = id === "retreat";
  const behind = !guarding && !pose && !fleeing;
  const isWitchArc = id !== "forest";
  const showWitches = id === "watchers" || id === "blocked" || guarding || Boolean(pose) || fleeing;
  const isHeroFocus = guarding || Boolean(pose);

  // Subtle framing focus per dramatic beat without jarring zooms or walking motion.
  const center = pose || fleeing ? 812 : guarding ? 798 : 783;
  const width = still ? 800 : 1536;
  const activeGultiPose = pose ?? "release";

  const twilightOpacity =
    id === "quiet" ? .32
    : id === "watchers" ? .42
    : id === "blocked" ? .36
    : guarding ? .3
    : pose ? .26
    : fleeing ? .2
    : 0;

  return (
    <svg
      viewBox={`${center - width / 2} ${still ? 305 : 120} ${width} ${still ? 615 : 860}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={moment.alt}
    >
      <defs>
        <filter id={`shadow-${uid}`} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
        <filter id={`witch-tint-${uid}`}>
          <feColorMatrix
            type="matrix"
            values={
              id === "watchers"
                ? "0.52 0 0 0 0.04   0 0.48 0 0 0.03   0 0 0.68 0 0.11   0 0 0 1 0"
                : "0.78 0 0 0 0.03   0 0.74 0 0 0.02   0 0 0.90 0 0.07   0 0 0 1 0"
            }
          />
        </filter>
        <filter id={`hero-harmony-${uid}`}>
          <feColorMatrix
            type="matrix"
            values={
              isWitchArc
                ? "0.91 0 0 0 0.02   0 0.87 0 0 0.01   0 0 0.95 0 0.04   0 0 0 1 0"
                : "1 0 0 0 0   0 1 0 0 0   0 0 1 0 0   0 0 0 1 0"
            }
          />
        </filter>
        <radialGradient id={`mist-far-${uid}`} cx="62%" cy="54%" r="36%">
          <stop offset="0%" stopColor="#cbb6e8" stopOpacity={id === "watchers" ? ".34" : ".24"} />
          <stop offset="55%" stopColor="#6a528a" stopOpacity={id === "watchers" ? ".22" : ".12"} />
          <stop offset="100%" stopColor="#261938" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`mist-veil-${uid}`} cx="60%" cy="58%" r="28%">
          <stop offset="0%" stopColor="#b9a1dc" stopOpacity={id === "watchers" ? ".34" : ".2"} />
          <stop offset="70%" stopColor="#3c2a54" stopOpacity=".14" />
          <stop offset="100%" stopColor="#241634" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vignette-${uid}`} cx="58%" cy="54%" r="64%">
          <stop offset="48%" stopColor="#190e26" stopOpacity="0" />
          <stop offset="100%" stopColor="#140a21" stopOpacity={isWitchArc ? ".62" : ".18"} />
        </radialGradient>
        <radialGradient id={`hero-glow-${uid}`} cx="50%" cy="66%" r="30%">
          <stop offset="0%" stopColor="#ffdca2" stopOpacity={fleeing ? ".24" : ".16"} />
          <stop offset="100%" stopColor="#ffdca2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`blade-glint-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fff3d1" stopOpacity="0" />
          <stop offset="48%" stopColor="#fff7df" stopOpacity=".85" />
          <stop offset="100%" stopColor="#ffd996" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Base enchanted woodland backdrop */}
      <image href={forest.src} width="1536" height="1024" />

      {/* Progressive twilight veil during the Witch Encounter */}
      {isWitchArc && (
        <rect width="1536" height="1024" fill="#1d1130" opacity={twilightOpacity} />
      )}

      {/* Rolling twilight mist behind the bend to create atmospheric depth */}
      {isWitchArc && (
        <ellipse cx="930" cy="560" rx="420" ry="185" fill={`url(#mist-far-${uid})`} />
      )}

      {/* Witches layer — shadowed in the distance on watchers, revealed on blocked, fleeing on retreat */}
      {showWitches && (
        <Witches
          distant={id === "watchers"}
          fleeing={fleeing}
          shadowFilter={`url(#shadow-${uid})`}
          witchFilter={`url(#witch-tint-${uid})`}
        />
      )}

      {/* Midground mist veil partially concealing witches during suspense/retreat */}
      {(id === "quiet" || id === "watchers" || fleeing) && (
        <ellipse cx="920" cy="575" rx="310" ry="118" fill={`url(#mist-veil-${uid})`} />
      )}

      {/* Subtle warm golden glow around Princess Khadijah and Shohan during courage/relief */}
      {(isHeroFocus || fleeing) && (
        <ellipse cx="765" cy="680" rx="280" ry="220" fill={`url(#hero-glow-${uid})`} />
      )}

      {/* Foreground characters integrated with soft blurred stone shadows & twilight harmony */}
      <g
        transform="translate(775 868) scale(.82) translate(-775 -868)"
        filter={`url(#hero-harmony-${uid})`}
      >
        {behind && (
          <g>
            <ellipse cx="762" cy="870" rx="102" ry="10" fill="#1b0f26" opacity=".42" filter={`url(#shadow-${uid})`} />
            <ellipse cx="762" cy="871" rx="82" ry="5.5" fill="#12091c" opacity=".36" />
            <image href={couple.src} x="635" y="505" width="252" height="375" />
          </g>
        )}
        {(guarding || pose || fleeing) && (
          <g>
            <ellipse cx="766" cy="869" rx="134" ry="10" fill="#1b0f26" opacity=".4" filter={`url(#shadow-${uid})`} />
            <ellipse cx="766" cy="870" rx="112" ry="5" fill="#12091c" opacity=".32" />
            {guarding && <image href={standing.src} x="642" y="525" width="151" height="345" />}
            <image
              href={art + (fleeing ? "/reach.webp" : "/guard.webp")}
              x={guarding ? 759 : 651}
              y="496"
              height="370"
              width="126"
            />
            {guarding && (
              <line
                x1="836"
                y1="612"
                x2="883"
                y2="520"
                stroke={`url(#blade-glint-${uid})`}
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity=".72"
              />
            )}
            {(pose || fleeing) && (
              <image
                href={poses[activeGultiPose].src}
                x={leftEdges[activeGultiPose]}
                y="531"
                width={poses[activeGultiPose].width * 338 / poses[activeGultiPose].height}
                height="338"
              />
            )}
          </g>
        )}
      </g>

      {/* Luminous slingshot pebble arc on release */}
      {id === "release" && (
        <g data-projectile transform={still ? "translate(941 555)" : "translate(897 628)"}>
          <circle r="10" fill="#ffd991" opacity=".28" />
          <path d="M-20 4 -5 0" stroke="#ffecc2" strokeLinecap="round" strokeWidth="2.4" opacity=".88" />
          <circle r="4.3" fill="#f3dfc0" stroke="#4f372c" strokeWidth="1.4" />
        </g>
      )}

      {/* Fairytale golden spark & dust puff on stone impact (zero violence) */}
      {fleeing && (
        <g transform="translate(967 609)">
          <ellipse rx="24" ry="7" fill="#ffe4b0" opacity=".26" filter={`url(#shadow-${uid})`} />
          <g fill="none" stroke="#ffe3af" strokeWidth="2.2" strokeLinecap="round">
            <ellipse rx="14" ry="3.6" opacity=".88" />
            <path d="m-11 -7 -6 -7 m14 4 1 -11 m9 11 7 -6 m-2 -1 9 0" />
          </g>
        </g>
      )}

      {/* Cinematic woodland edge vignette */}
      <rect width="1536" height="1024" fill={`url(#vignette-${uid})`} />
    </svg>
  );
}
