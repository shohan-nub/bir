import type gsap from "gsap";
import { bookPages, adventureEnd } from "./storybook";

export function addArchAdventure(film: gsap.core.Timeline) {
  let lastArt = "";
  let lastText = "";
  for (const page of bookPages) {
    const start = page.moments[0].at;
    const text = `[data-passage="${page.id}"]`;
    if (lastText) film.to(lastText, {autoAlpha: 0, duration: 1.5}, start);
    film.to(text, {autoAlpha: 1, duration: 3}, start + 2);
    lastText = text;
    for (const moment of page.moments) {
      const art = `[data-illustration="${moment.id}"]`;
      // Keep the outgoing plate opaque underneath the incoming one during the dissolve.
      film.to(art, {autoAlpha: 1, duration: 2.5}, moment.at);
      if (lastArt) film.set(lastArt, {autoAlpha: 0}, moment.at + 2.5);
      lastArt = art;
    }
  }
  film.to("[data-projectile]", {attr: {transform: "translate(950 550)"}, duration: 5, ease: "sine.out"}, 284)
    .to("[data-projectile]", {attr: {transform: "translate(967 609)"}, duration: 6, ease: "sine.in"}, 289)
    .fromTo("[data-firefly]", {opacity: 0, y: 4}, {opacity: 1, y: 0, stagger: .64, duration: 3}, 313)
    .to({}, {duration: adventureEnd - 335}, 335);
}
