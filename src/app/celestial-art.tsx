export function Compass() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="compass">
      <g fill="none" stroke="currentColor" strokeWidth=".7">
        <circle cx="24" cy="24" r="13" strokeDasharray="17 3" />
        <path d="m24 2 2.4 17.5L40 8l-11.5 13.6L46 24l-17.5 2.4L40 40 26.4 28.5 24 46l-2.4-17.5L8 40l11.5-13.6L2 24l17.5-2.4L8 8l13.6 11.5Z" />
      </g>
      <path fill="currentColor" d="m24 9 1.8 12.8L37 24l-11.2 2.2L24 39l-1.8-12.8L11 24l11.2-2.2Z" />
    </svg>
  );
}

export function StarSystem() {
  return (
    <div className="star-anchor" aria-hidden="true">
      <div className="star-system">
        <svg className="orbits" viewBox="0 0 420 210" fill="none">
          <g stroke="#ddbd91" strokeWidth=".65">
            <ellipse cx="210" cy="105" rx="155" ry="30" transform="rotate(-13 210 105)" opacity=".55" />
            <ellipse cx="210" cy="105" rx="116" ry="36" transform="rotate(17 210 105)" opacity=".4" />
            <ellipse cx="210" cy="105" rx="89" ry="64" transform="rotate(-34 210 105)" strokeDasharray="1 5" opacity=".3" />
          </g>
          <g fill="#edd2a2">
            <circle cx="64" cy="143" r="1.7" /><circle cx="354" cy="65" r="2" />
            <circle cx="299" cy="150" r="1.3" />
          </g>
        </svg>
        <div className="sun">
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <defs>
              <radialGradient id="ray-light"><stop stopColor="#fffef1"/><stop offset=".22" stopColor="#fff3d0"/><stop offset="1" stopColor="#fdbe76" stopOpacity=".12"/></radialGradient>
            </defs>
            <g fill="url(#ray-light)">
              <path d="m80 2 3 63 27-17-22 26 70 6-70 4 23 27-28-20-3 69-4-69-29 20 24-27L1 80l70-6-22-26 27 17Z" />
              <path d="m80 23 3 51 51 6-51 3-3 54-3-54-54-3 54-6Z" />
            </g>
            <circle cx="80" cy="80" r="3" fill="#fffdee"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

export function Constellations() {
  return (
    <svg aria-hidden="true" className="constellations" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".55">
        <path d="m1052 181 41 14 35-45 44 12 18-42m-97 75 47 15 32-48" />
        <path d="m129 559 48-30 23 12 22-49 40-16" />
      </g>
      <g fill="currentColor">
        {[[1052,181],[1093,195],[1128,150],[1172,162],[1190,120],[1140,210],[129,559],[177,529],[200,541],[222,492],[262,476]].map(([x,y]) => (
          <circle key={x} cx={x} cy={y} r="1.65"/>
        ))}
      </g>
    </svg>
  );
}
