type Point = { x: number; y: number; depth: number; phase: number };

export function createStarfield(canvas: HTMLCanvasElement, anchor: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let seed = 701;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stars: Point[] = Array.from({ length: 260 }, () => ({
    x: random(), y: random(), depth: random(), phase: random() * Math.PI * 2,
  }));
  const dust = stars.slice(0, 64);
  const motion = { travel: 0, light: 0 };
  let width = 0, height = 0, centerY = 0, orbitWidth = 0;
  let lastFrame = -1;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    centerY = anchor.offsetTop;
    orbitWidth = anchor.offsetWidth;
    const mobile = width < 700;
    const ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.15 : 1.6);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(time: number) {
    const mobile = width < 700;
    const frameInterval = mobile ? 1 / 24 : 1 / 32;
    if (!ctx || document.hidden || time - lastFrame < frameInterval) return;
    lastFrame = time;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < (mobile ? 95 : stars.length); i++) {
      const star = stars[i];
      const zoom = 1 + motion.travel * (.18 + star.depth * 1.55);
      const x = (star.x - .5) * width * zoom + width / 2;
      const y = (star.y * height - centerY) * zoom + centerY;
      const r = .35 + star.depth * .9;
      ctx.globalAlpha = .37 + .48 * (.5 + .5 * Math.sin(time * .45 + star.phase));
      ctx.fillStyle = i % 6 === 0 ? "#e9c496" : "#e8e0ef";
      ctx.fillRect(x, y, r, r);
      if (i % 41 === 0) {
        ctx.fillRect(x - r * 2, y, r * 5, .5);
        ctx.fillRect(x, y - r * 2, .5, r * 5);
      }
    }
    const scale = 1 + motion.travel * .7;
    const dustCount = mobile ? 30 : dust.length;
    for (let i = 0; i < dustCount; i++) {
      const mote = dust[i];
      const angle = mote.phase + time * (.04 + mote.depth * .08) + motion.travel * 1.7;
      const radius = orbitWidth * (.08 + mote.x * .32) * scale;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * (.11 + mote.y * .17);
      ctx.globalAlpha = motion.light * (.23 + .68 * mote.depth);
      ctx.fillStyle = "#ffd192";
      ctx.beginPath();
      ctx.arc(width / 2 + x, centerY + y - x * .23, .35 + mote.depth, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  return { motion, draw, dispose: () => observer.disconnect() };
}
