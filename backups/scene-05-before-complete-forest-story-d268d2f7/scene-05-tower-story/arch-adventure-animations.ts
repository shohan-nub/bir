import type gsap from "gsap";

export const adventureEnd = 286;


export function addArchAdventure(film: gsap.core.Timeline) {
  const thorn = '[data-witch="thorn"]';
  const moth = '[data-witch="moth"]';
  film.set("[data-adventure], [data-forest-witches]", {opacity: 1}, 190)
    .set('[data-frame-title="5"]', {opacity: 0}, 190)
    .set('[data-frame-title="6"]', {opacity: 1}, 190)
    .to("[data-arch-shadow]", {opacity: .8, duration: 9}, 191)
    .to("[data-forest]", {attr: {viewBox: "0 100 1536 860"}, duration: 9}, 191)
    .to(thorn, {opacity: 1, attr: {transform: "translate(863 606) scale(.9)"}, duration: 9}, 193)
    .to(moth, {opacity: 1, attr: {transform: "translate(912 571) scale(.82)"}, duration: 8}, 196)
    .to("[data-companion]", {opacity: 0, duration: 1.5}, 204)
    .to("[data-defender]", {opacity: 1, duration: 1.5}, 204)
    .to("[data-defender]", {attr: {transform: "translate(704 840) scale(1.93)"}, duration: 6}, 205)
    .to("[data-reach]", {rotation: 3, svgOrigin: "0 -103", duration: 2}, 211)
    .to("[data-reach]", {opacity: 0, duration: 1.5}, 214)
    .to("[data-guard]", {opacity: 1, duration: 1.5}, 214)
    .fromTo("[data-blade]", {rotation: 24, scaleY: .24, svgOrigin: "41 66"}, {rotation: 0, scaleY: 1, duration: 3}, 214)
    .to("[data-forest]", {attr: {viewBox: "0 119 1536 860"}, duration: 6}, 215)
    .to("[data-partner]", {opacity: 0, duration: 1.5}, 221)
    .to("[data-pair]", {opacity: 0, duration: 1.5}, 221)
    .to("[data-slinger]", {opacity: 1, duration: 1.5}, 221)
    .to("[data-slinger]", {attr: {transform: "translate(879 862) scale(-.68 .68)"}, duration: 4}, 221)
    .set("[data-pouch]", {opacity: 0}, 225)
    .set("[data-load]", {opacity: 1}, 225)
    .set("[data-load]", {opacity: 0}, 228)
    .set("[data-hold], [data-elastic]", {opacity: 1}, 228)
    .set("[data-hold]", {opacity: 0}, 230)
    .set("[data-pull]", {opacity: 1}, 230)
    .set("[data-pull]", {opacity: 0}, 232)
    .set("[data-aim]", {opacity: 1}, 232)
    .to("[data-band]", {attr: {d: "M2 -397 L138 -367 L24 -397"}, duration: 3.1}, 229)
    .to("[data-pebble]", {attr: {cx: 138, cy: -367}, duration: 3.1}, 229)
    .to("[data-forest]", {attr: {viewBox: "0 90 1536 860"}, duration: 4}, 232)
    .to("[data-band]", {attr: {d: "M2 -397 L12 -402 L24 -397"}, duration: .45}, 237)
    .set("[data-pebble]", {opacity: 0}, 237.4)
    .set("[data-flying-seed]", {opacity: 1}, 237.4)
    .to("[data-flying-seed]", {attr: {cx: 898, cy: 606}, ease: "power1.in", duration: 1.3}, 237.4)
    .set("[data-flying-seed]", {opacity: 0}, 238.7)
    .fromTo("[data-spark]", {opacity: 0}, {opacity: 1, duration: .2}, 238.7)
    .to("[data-ripple]", {attr: {rx: 30, ry: 7}, duration: 1.8}, 239)
    .to("[data-spark]", {opacity: 0, duration: 2}, 239.4);

  for (const [index, witch] of [thorn, moth].entries()) {
    const turn = witch + " [data-witch-turn]";
    const at = 239.1 + index * .8;
    film.to(turn, {attr: {transform: "scale(-1 1) rotate(6)"}, duration: 1.3}, at)
      .to(witch + " [data-witch-step]", {y: -5, duration: .55, repeat: 15, yoyo: true}, at + 1.3)
      .to(witch, {attr: {transform: `translate(${904 + index * 40} ${575 - index * 13}) scale(${index ? .82 : .9})`}, duration: 5}, at + 1)
      .to(witch, {attr: {transform: `translate(${1017 + index * 27} ${520 - index * 14}) scale(${index ? .82 : .9})`}, duration: 6}, at + 6)
      .to(witch, {opacity: 0, duration: 2.5}, at + 10);
  }

  film.to("[data-arch-shadow]", {opacity: 0, duration: 5}, 251)
    .to("[data-blade]", {rotation: 54, duration: 2.3}, 253)
    .to("[data-guard]", {opacity: 0, duration: 1.4}, 255)
    .to("[data-reach]", {opacity: 1, duration: 1.4}, 255)
    .to("[data-defender]", {attr: {transform: "translate(695 866) scale(1.93)"}, duration: 4}, 257)
    .to("[data-aim], [data-elastic]", {opacity: 0, duration: 1.4}, 252)
    .to("[data-pouch]", {opacity: 1, duration: 1.4}, 252)
    .to("[data-slinger]", {attr: {transform: "translate(870 866) scale(-.68 .68)"}, duration: 3}, 256)
    .to("[data-slinger]", {opacity: 0, duration: 1.6}, 259)
    .to("[data-defender]", {opacity: 0, duration: 1.6}, 260)
    .to("[data-reunion]", {opacity: 1, duration: 2}, 259.7)
    .to("[data-forest]", {attr: {viewBox: "0 113 1536 860"}, duration: 5}, 257)
    .to("[data-reunion]", {opacity: 0, duration: 2}, 267)
    .set("[data-companion], [data-partner]", {opacity: 1}, 267)
    .to("[data-pair]", {opacity: 1, duration: 2}, 267)
    .to("[data-pair]", {attr: {transform: "translate(672 785)"}, ease: "none", duration: 18}, 268)
    .to("[data-forest]", {attr: {viewBox: "0 68 1536 860"}, duration: 18}, 268);
}
