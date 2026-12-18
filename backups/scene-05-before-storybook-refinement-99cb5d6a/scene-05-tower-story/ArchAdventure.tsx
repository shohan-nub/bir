import { useId } from "react";
import head from "./princess-standing.png";

const art = "/images/khadijah-fairytale/arch-adventure";
const hero = "/images/khadijah-fairytale/scene-05-hero";
const princess = "/images/khadijah-fairytale/scene-05-princess-poses";

export function PrincessHead() {
  const clip = useId();
  return <g transform="translate(5 -499) scale(.54)">
    <defs>
      <clipPath id={clip}>
        <path d="M0 0H392V165L293 185 285 205Q250 216 209 210L175 199 136 204 91 194 0 194Z" />
      </clipPath>
    </defs>
    <image href={head.src} width="393" height="935" clipPath={`url(#${clip})`} />
  </g>;
}

export function ForestWitches() {
  return <g data-forest-witches opacity="0">
    <ellipse data-arch-shadow cx="862" cy="617" rx="190" ry="125" fill="url(#arch-shadow)" opacity="0" />
    {(["thorn", "moth"] as const).map((name, index) =>
      <g key={name} data-witch={name} opacity="0" transform={index ? "translate(1005 534) scale(.82)" : "translate(720 575) scale(.9)"}>
        <ellipse cx="0" cy="-1" rx="45" ry="4" fill="#381f30" opacity=".23" />
        <g data-witch-turn transform="scale(1 1) rotate(0)"><g data-witch-step>
          <image href={`${art}/${name}.webp`} filter={`url(#tower-stride-${name})`}
            x={index ? -66 : -70} y={index ? -137 : -170} width={index ? 132 : 141} height={index ? 137 : 170} />
        </g></g>
      </g>)}
  </g>;
}

export function ArchAdventure() {
  return <g data-adventure opacity="0">
    <defs>
      <radialGradient id="arch-shadow">
        <stop stopColor="#191031" stopOpacity=".62" />
        <stop offset="1" stopColor="#362147" stopOpacity="0" />
      </radialGradient>
      <clipPath id="arch-blade"><path d="M34 64L66 4 63 32 46 68 53 70 50 74 31 65Z" /></clipPath>
      <clipPath id="arch-guard-body"><path fillRule="evenodd" clipRule="evenodd" d="M0 0H80V200H0Z M34 64L66 4 63 32 46 68 53 70 50 74 31 65Z" /></clipPath>
    </defs>
    <g data-defender opacity="0" transform="translate(695 866) scale(1.93)">
      <image data-reach href={`${art}/reach.webp`} x="-31" y="-191" width="64" height="191" />
      <g data-guard opacity="0" transform="translate(-31 -191)">
        <image href={`${art}/guard.webp`} width="64" height="191" clipPath="url(#arch-guard-body)" />
        <image data-blade href={`${art}/guard.webp`} width="64" height="191" clipPath="url(#arch-blade)" />
      </g>
    </g>
    <g data-slinger opacity="0" transform="translate(869 866) scale(-.68 .68)">
      <image data-pouch href={`${art}/pouch.webp`} x="3" y="-400" width="187" height="400" />
      <image data-load opacity="0" href={`${art}/load.webp`} x="3" y="-400" width="187" height="400" />
      <image data-hold opacity="0" href={`${art}/hold.webp`} y="-400" width="187" height="400" />
      <image data-pull opacity="0" href={`${art}/pull.webp`} y="-400" width="187" height="400" />
      <image data-aim opacity="0" href={`${art}/sling.webp`} y="-400" width="187" height="400" />
      <PrincessHead />
      <g data-elastic opacity="0"><path data-band d="M2 -397 Q12 -385 24 -397" fill="none" stroke="#633621" strokeWidth="3.6" />
      
      <circle data-pebble cx="14" cy="-390" r="5" fill="#c9b6a3" stroke="#625048" /></g>
    </g>
    <circle data-flying-seed opacity="0" cx="871" cy="589" r="5.2" fill="#f5d6a3" stroke="#59452b" strokeWidth="2" />
    <g data-spark opacity="0" transform="translate(944 602)" stroke="#ffe2a2" fill="none">
      <ellipse data-ripple rx="15" ry="4" strokeWidth="1.8" />
      <path d="M0 -2v-12m-4 9 -6 -7m14 6 7 -6" strokeWidth="2" strokeLinecap="round" />
    </g>
    <g data-reunion opacity="0">
      <image href={`${hero}/meeting.webp`} x="645" y="496" width="100" height="370" />
      <image href={`${princess}/princess-ground-facing-hero.webp`} x="728" y="529" width="143" height="337" />
    </g>
  </g>;
}
