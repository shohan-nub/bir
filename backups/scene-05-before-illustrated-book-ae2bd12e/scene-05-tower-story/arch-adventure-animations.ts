import type gsap from "gsap";

// Last beat of the sunset hold. Pin distance uses the same time units as the film.
export const adventureEnd = 334;


export function addArchAdventure(film: gsap.core.Timeline) {
  const thorn = '[data-witch="thorn"]';
  const moth = '[data-witch="moth"]';
  film.set("[data-adventure], [data-forest-witches]", {opacity: 1}, 190)
    .to('[data-passage="forest"]', {autoAlpha: 0, duration: 2}, 190)
    .to('[data-frame-title="6"]', {autoAlpha: 1, duration: 2}, 192)
    .to("[data-arch-shadow]", {opacity: .8, duration: 9}, 191)
    .to("[data-forest]", {attr: {viewBox: "45 100 1536 860"}, duration: 9}, 191)
    .to(thorn, {opacity: 1, attr: {transform: "translate(861 604) scale(1.12)"}, duration: 4}, 190)
    .to(moth, {opacity: 1, attr: {transform: "translate(940 582) scale(1.02)"}, duration: 5}, 191)
    .to("[data-companion]", {opacity: 0, duration: 1.5}, 204)
    .to("[data-defender]", {opacity: 1, duration: 1.5}, 204)
    .to("[data-defender]", {attr: {transform: "translate(704 840) scale(1.93)"}, duration: 6}, 205)
    .to("[data-reach]", {rotation: 3, svgOrigin: "0 -103", duration: 2}, 211)
    .to("[data-reach]", {opacity: 0, duration: 1.5}, 214)
    .to("[data-guard]", {opacity: 1, duration: 1.5}, 214)
    .fromTo("[data-blade]", {rotation: 24, scaleY: .24, svgOrigin: "41 66"}, {rotation: 0, scaleY: 1, duration: 3}, 214)
    .to("[data-forest]", {attr: {viewBox: "34 116 1536 860"}, duration: 6}, 215)
    .to("[data-partner]", {opacity: 0, duration: 1.5}, 221)
    .to("[data-pair]", {opacity: 0, duration: 1.5}, 221)
    .to("[data-slinger]", {opacity: 1, duration: 1.5}, 221)
    .to("[data-slinger]", {attr: {transform: "translate(879 862) scale(-.68 .68)"}, duration: 4}, 221)
    .set("[data-pouch]", {opacity: 0}, 225)
    .set("[data-load]", {opacity: 1}, 225)
    .set("[data-load]", {opacity: 0}, 231)
    .set("[data-hold], [data-elastic]", {opacity: 1}, 231)
    .set("[data-hold]", {opacity: 0}, 233)
    .set("[data-pull]", {opacity: 1}, 233)
    .set("[data-pull]", {opacity: 0}, 238)
    .set("[data-aim]", {opacity: 1}, 238)
    .to("[data-band]", {attr: {d: "M2 -397 L138 -367 L24 -397"}, duration: 3.1}, 232)
    .to("[data-pebble]", {attr: {cx: 138, cy: -367}, duration: 3.1}, 232)
    .to("[data-forest]", {attr: {viewBox: "50 90 1536 860"}, duration: 4}, 238)
    .to("[data-band]", {attr: {d: "M2 -397 L12 -402 L24 -397"}, duration: .45}, 243)
    .set("[data-pebble]", {opacity: 0}, 243.4)
    .set("[data-flying-seed]", {opacity: 1}, 243.4)
    .to("[data-flying-seed]", {attr: {cx: 910, cy: 561}, ease: "sine.out", duration: 5}, 243.4)
    .to("[data-flying-seed]", {attr: {cx: 944, cy: 602}, ease: "sine.in", duration: 5}, 248.4)
    .set("[data-flying-seed]", {opacity: 0}, 253.4)
    .fromTo("[data-spark]", {opacity: 0}, {opacity: 1, duration: .2}, 253.4)
    .to("[data-ripple]", {attr: {rx: 30, ry: 7}, duration: 1.8}, 253.6)
    .to("[data-spark]", {opacity: 0, duration: 2}, 256.2);

  for (const [index, witch] of [thorn, moth].entries()) {
    const turn = witch + " [data-witch-turn]";
    const at = 259.1 + index * .8;
    film.to(turn, {attr: {transform: "scale(-1 1) rotate(6)"}, duration: 1.3}, at)
      .to(witch + " [data-witch-step]", {y: -5, duration: .55, repeat: 15, yoyo: true}, at + 1.3)
      .to(witch, {attr: {transform: `translate(${912 + index * 49} ${575 - index * 13}) scale(${index ? 1.02 : 1.12})`}, duration: 5}, at + 1)
      .to(witch, {attr: {transform: `translate(${977 + index * 32} ${520 - index * 14}) scale(${index ? 1.02 : 1.12})`}, duration: 6}, at + 6)
      .to(witch, {opacity: 0, duration: 2.5}, at + 10);
  }

  film.to("[data-arch-shadow]", {opacity: 0, duration: 5}, 271)
    .to("[data-blade]", {rotation: 54, duration: 2.3}, 273)
    .to("[data-guard]", {opacity: 0, duration: 1.4}, 275)
    .to("[data-reach]", {opacity: 1, duration: 1.4}, 275)
    .to("[data-defender]", {attr: {transform: "translate(695 866) scale(1.93)"}, duration: 4}, 277)
    .to("[data-aim], [data-elastic]", {opacity: 0, duration: 1.4}, 272)
    .to("[data-pouch]", {opacity: 1, duration: 1.4}, 272)
    .to("[data-slinger]", {attr: {transform: "translate(870 866) scale(-.68 .68)"}, duration: 3}, 276)
    .to("[data-slinger]", {opacity: 0, duration: 1.6}, 279)
    .to("[data-defender]", {opacity: 0, duration: 1.6}, 280)
    .to("[data-reunion]", {opacity: 1, duration: 2}, 279.7)
    .to("[data-forest]", {attr: {viewBox: "0 113 1536 860"}, duration: 5}, 277)
    .to("[data-reunion]", {opacity: 0, duration: 2}, 287)
    .set("[data-companion], [data-partner]", {opacity: 1}, 287)
    .to("[data-pair]", {opacity: 1, duration: 2}, 287)
    .to("[data-pair]", {attr: {transform: "translate(672 785)"}, ease: "none", duration: 18}, 288)
    .to("[data-forest]", {attr: {viewBox: "0 68 1536 860"}, duration: 18}, 288)
    .to("[data-sunset]", {autoAlpha: 1, duration: 5}, 305)
    .to('[data-frame-title="6"]', {autoAlpha: 0, duration: 2}, 305)
    .to('[data-passage="sunset"]', {autoAlpha: 1, duration: 2}, 308)
    .to({}, {duration: adventureEnd - 310}, 310);
}
