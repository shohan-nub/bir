const colors = [
  ["#ffe5d9", "#df91ab", "#ad667f"], ["#f4dcf8", "#c5a0ce", "#926eaa"],
  ["#fff1d4", "#f3bcaa", "#c47f86"], ["#ffd4dd", "#da97a9", "#b6798f"],
];

function petalSprite([edge, center, fold]: string[]) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 128;
  const pen = sprite.getContext("2d")!;
  const color = pen.createLinearGradient(24, 16, 96, 116);
  color.addColorStop(0, edge);
  color.addColorStop(.4, center);
  color.addColorStop(.73, edge);
  color.addColorStop(1, fold);
  pen.fillStyle = color;
  pen.beginPath();
  pen.moveTo(22, 21);
  pen.bezierCurveTo(52, 19, 96, 5, 105, 40);
  pen.bezierCurveTo(127, 77, 91, 107, 66, 118);
  pen.bezierCurveTo(60, 92, 23, 94, 14, 65);
  pen.bezierCurveTo(9, 47, 9, 36, 22, 21);
  pen.fill();
  pen.strokeStyle = fold;
  pen.globalAlpha = .24;
  for (let i = 0; i < 5; i++) {
    pen.beginPath();
    pen.moveTo(66, 115);
    pen.quadraticCurveTo(62 + i * 5, 60, 21 + i * 16, 28);
    pen.stroke();
  }
  return sprite;
}

function butterflyWing() {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 70;
  const pen = sprite.getContext("2d")!;
  const gold = pen.createLinearGradient(2, 35, 65, 9);
  gold.addColorStop(0, "#9d6c59");
  gold.addColorStop(.42, "#efad72");
  gold.addColorStop(.8, "#ffe7af");
  gold.addColorStop(1, "#c78f78");
  pen.fillStyle = gold;
  pen.beginPath();
  pen.moveTo(3, 40);
  pen.bezierCurveTo(8, 19, 44, 0, 61, 5);
  pen.bezierCurveTo(65, 15, 53, 34, 29, 39);
  pen.bezierCurveTo(55, 41, 45, 68, 28, 63);
  pen.quadraticCurveTo(13, 64, 3, 40);
  pen.fill();
  pen.strokeStyle = "#976d5c";
  pen.stroke();
  for (const [x,y] of [[53,9],[48,19],[35,30],[34,55]]) {
    pen.beginPath(); pen.moveTo(4, 40); pen.quadraticCurveTo(23, 39, x, y); pen.stroke();
  }
  return sprite;
}

export function createGardenAir(canvas: HTMLCanvasElement) {
  const pen = canvas.getContext("2d");
  if (!pen) return;
  const sprites = colors.map(petalSprite);
  const wing = butterflyWing();
  let seed = 3041;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const seeds = Array.from({length: 336}, () => ({
    x: random(), y: random(), depth: .28 + .72 * random(), angle: random() * Math.PI * 2,
  }));
  const wind = { life: 0, travel: 0, gust: 0, butterflies: 0 };
  let width = 1, height = 1, ratio = 1, last = -1;

  function draw(time: number, force = false) {
    const mobile = width < 700;
    const frameInterval = mobile ? 1 / 24 : 1 / 30;
    if (!pen || document.hidden || (!force && time - last < frameInterval)) return;
    last = time;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, width, height);
    const cols = mobile ? 9 : 21;
    const rows = mobile ? 13 : 16;
    const count = cols * rows;
    const cell = Math.max(width / cols, height / rows);
    const gust = wind.gust;
    const drift = time * (1 - gust);

    // The closing positions are distributed across the lens, including its edges.
    for (let i = 0; i < count; i++) {
      const p = seeds[i];
      const arrival = Math.max(0, Math.min(1, (gust - p.depth * .22) / .78));
      const ambient = i < (mobile ? 8 : 18);
      if (!ambient && arrival === 0) continue;
      const size = (ambient ? (4 + p.depth * 9) * wind.life : 0) + cell * ((mobile ? 2.15 : 1.9) + p.depth) * arrival ** 2;
      const wave = Math.sin(drift * .35 + p.angle + gust * 4);
      const ax = ambient ? ((p.x + drift * .015 * p.depth + wind.travel * .25) % 1.2 - .1) * width : -width * (.1 + p.x * .85);
      const ay = (p.y + wave * .035) * height;
      const x = ax + (((i % cols + .5 + (p.x - .5) * .74) * width / cols) - ax) * arrival;
      const y = ay + (((Math.floor(i / cols) + .5 + (p.y - .5) * .74) * height / rows) - ay) * arrival;
      pen.save();
      pen.translate(x, y);
      pen.rotate(p.angle + wave * .8 + gust * (1 + p.depth));
      pen.scale(.58 + .42 * Math.abs(Math.sin(drift + p.angle + gust * 3)), 1);
      pen.drawImage(sprites[i % sprites.length], -size / 2, -size / 2, size, size);
      pen.restore();
    }
    if (wind.life === 0 || gust > .94) return;
    for (let i = 0; i < (mobile ? 16 : 54); i++) {
      const p = seeds[i];
      const angle = time * .38 + p.angle;
      const x = width * p.x + Math.sin(angle) * 12 + wind.travel * p.depth * 36;
      const y = height * p.y + Math.cos(angle * .8) * 9;
      pen.fillStyle = "#ffe4ac";
      pen.globalAlpha = wind.life * (.45 + .3 * Math.sin(angle)) * (1 - gust);
      pen.beginPath(); pen.arc(x, y, .6 + p.depth * 1.4, 0, Math.PI * 2); pen.fill();
    }
    for (let i = 0; i < (mobile ? 2 : 5); i++) {
      const p = seeds[i + 64];
      const t = time * .34 + p.angle;
      const x = (.12 + .75 * p.x + Math.sin(t + wind.travel * 4) * .095) * width;
      const y = (.18 + p.y * .52 + Math.sin(t * 1.6) * .048) * height;
      const size = 9 + p.depth * (mobile ? 10 : 20);
      pen.save();
      pen.translate(x, y); pen.rotate(Math.sin(t) * .63);
      pen.globalAlpha = wind.butterflies * .9;
      pen.scale(.25 + Math.abs(Math.sin(time * 5 + p.angle)) * .75, 1);
      pen.drawImage(wing, 0, -size * .6, size, size);
      pen.scale(-1, 1);
      pen.drawImage(wing, 0, -size * .6, size, size);
      pen.restore();
    }
    pen.globalAlpha = 1;
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    ratio = Math.min(devicePixelRatio || 1, width < 700 ? 1.15 : 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    draw(Math.max(0, last), true);
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  // GSAP's second ticker argument is a delta, never pass it to the force flag.
  return { wind, tick: (time: number) => draw(time), still: () => draw(Math.max(0,last), true), dispose: () => observer.disconnect() };
}
