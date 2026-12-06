// The incoming curves share the coordinate system of the meadow's closing shot.
function incomingStrand(index: number) {
  const offset = (index - 26) * 4 + Math.round(Math.sin(index * 2.1) * 3000) / 1000;
  return `M1710 ${210 + offset * .22} C1230 ${-420 + offset * .75} 1040 ${1040 + offset * 1.2} 470 ${530 + offset} S-110 ${350 + offset * .6} -390 ${710 + offset * .4}`;
}

function vine(index: number) {
  const curl = Math.round(Math.sin(index * 2) * 7000) / 1000;
  switch (index % 3) {
    case 0: return `M1510 -40 C1220 ${40 + curl} 1060 ${-70 + curl} 820 4 S100 ${156 + curl} -90 4`;
    case 1: return `M1500 642 C1220 ${510 + curl} 1540 ${95 + curl} 1270 108 S1200 ${16 + curl} 1080 -42`;
    default: return `M590 966 C480 ${760 + curl} 64 ${935 + curl} 105 632 S-65 ${560 + curl} -50 356`;
  }
}

export function GardenVines() {
  return (
    <svg data-vines="" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="garden-silk" x2=".8" y2="1">
          <stop stopColor="#70421e" /><stop offset=".28" stopColor="#deac62" />
          <stop offset=".46" stopColor="#ffe1a0" /><stop offset=".68" stopColor="#b77d3b" />
          <stop offset=".91" stopColor="#edc677" /><stop offset="1" stopColor="#815129" />
        </linearGradient>
        <radialGradient id="garden-corolla" cx=".4" cy=".8" r="1">
          <stop stopColor="#dca675" /><stop offset=".32" stopColor="#af728c" />
          <stop offset=".78" stopColor="#f3bfcf" /><stop offset="1" stopColor="#ffdfdb" />
        </radialGradient>
        <g id="garden-floret">
          <path d="M0 1Q-22 -2 -30 -22Q-5 -20 0 1M1 1Q16 -12 24 -7Q17 3 1 1" fill="#7e895b" />
          {[0,72,144,216,288].map(angle => <path key={angle} transform={`rotate(${angle})`}
            d="M0 1C-5 -1 -12 -7 -9 -12C-7 -17 -2 -15 0 -14C6 -18 13 -10 7 -5Z" fill="url(#garden-corolla)" />)}
          <circle r="2.4" fill="#efc67e" />
        </g>
        {[0,1,2].map(i => <path key={i} data-stem={i} d={vine(i)} />)}
      </defs>
      <g data-strands="" fill="none" strokeLinecap="round">
        {Array.from({ length: 52 }, (_, i) => (
          <path key={i} data-grown={vine(i)} d={incomingStrand(i)}
            stroke={i % 7 === 0 ? "#ffdf99" : "url(#garden-silk)"}
            strokeWidth={i < 4 || i > 48 ? 1.2 : 5.8} opacity={i % 5 === 0 ? .76 : 1} />
        ))}
      </g>
      {Array.from({ length: 39 }, (_, i) => (
        <g key={i} data-flower={i}>
          <g transform={`rotate(${i * 47}) scale(${.45 + (i % 5) * .15})`}>
            <use href="#garden-floret" />
          </g>
        </g>
      ))}
    </svg>
  );
}
