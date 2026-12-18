// One canvas carries the light from the star's screen position into the meadow.
export function createMeadowLight(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;

  let seed = 2107;
  const sample = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const motes = Array.from({ length: 86 }, () => ({
    x: sample(), y: sample(), depth: .2 + sample() * .8, phase: sample() * 6.283,
  }));
  const light = { scatter: 0, approach: 0 };
  let width = 0, height = 0, previous = -1;
  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const mobile = width < 700;
    const pixelRatio = Math.min(devicePixelRatio || 1, mobile ? 1.15 : 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  function draw(time: number) {
    const mobile = width < 700;
    const frameInterval = mobile ? 1 / 24 : 1 / 30;
    if (!context || document.hidden || time - previous < frameInterval) return;
    previous = time;
    context.clearRect(0, 0, width, height);
    const count = mobile ? 28 : motes.length;
    for (let i = 0; i < count; i++) {
      const { x, y, depth, phase } = motes[i];
      const angle = time * (.12 + depth * .14) + phase;
      const spread = light.scatter * (1 + depth * light.approach * .25);
      const px = width * (.5 + (x - .5) * spread) + Math.cos(angle) * 16 * depth;
      const py = height * (.355 + (y - .355) * spread) + Math.sin(angle) * 13 * depth;
      const radius = .5 + depth * 1.5;
      const shimmer = .56 + Math.sin(angle * 1.7) * .24;
      context.fillStyle = "#ffcf7c";
      context.globalAlpha = shimmer * .13;
      context.beginPath();
      context.arc(px, py, radius * 2.8, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#fff0ba";
      context.globalAlpha = shimmer;
      context.beginPath();
      context.arc(px, py, radius, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  }
  return { light, draw, dispose: () => observer.disconnect() };
}
