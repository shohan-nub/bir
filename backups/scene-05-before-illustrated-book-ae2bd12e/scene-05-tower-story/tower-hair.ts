// Coordinates are local to a small canvas attached to the balcony rail.
// Each lock shares a root but travels with a different phase and taper.
export function paintHair(canvas: HTMLCanvasElement) {
  const pen = canvas.getContext("2d");
  const state = { length: 0, light: 0 };
  function draw(time: number) {
    if (!pen) return;
    pen.clearRect(0, 0, 260, 710);
    if (state.length <= 0) return;
    for (let strand = 0; strand < 108; strand++) {
      const u = strand / 107;
      const phase = u * 15;
      const end = state.length * (.88 + .12 * Math.sin(u * 9) ** 2);
      pen.beginPath();
      for (let step = 0; step <= 38; step++) {
        const t = step / 38 * end;
        const width = (1 - t ** 2) * (27 + 12 * Math.sin(t * 14 + u));
        const x = 154 - 74 * Math.sin(t * 2.2) + Math.sin(t * 19 + time * .85) * t * 18
          + (u - .5) * width + Math.sin(t * 29 + phase) * (2 + 8 * t);
        const y = 6 + t * 690;
        if (!step) pen.moveTo(x, y); else pen.lineTo(x, y);
      }
      const glint = (.5 + .5 * Math.sin(phase + end * 3)) ** 4;
      pen.strokeStyle = `hsl(${22 + state.light * 17} 47% ${8 + 20 * glint + state.light * 36}%)`;
      pen.lineWidth = strand % 4 ? 1.6 : 3.3;
      pen.lineCap = "round";
      pen.stroke();
    }
    for (let i = 0; i < 48 && state.light > 0; i++) {
      const t = (i * .618 + time * .085) % 1;
      const x = 152 - 74 * Math.sin(t * 2.2) + Math.sin(i * 8 + time) * state.light * 62;
      pen.fillStyle = `rgba(255,219,151,${state.light * (1 - t)})`;
      pen.beginPath();
      pen.arc(x, 6 + 680 * (1 - t), 1 + i % 3, 0, Math.PI * 2);
      pen.fill();
    }
  }
  return { state, draw };
}
