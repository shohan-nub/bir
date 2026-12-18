import type gsap from "gsap";
import { bookPages, adventureEnd } from "./storybook";

export function addArchAdventure(film: gsap.core.Timeline) {
  let lastArt = "";
  let lastChapter = "";
  for (const page of bookPages) {
    const start = page.passages[0].at;
    const chapter = `[data-passage="${page.id}"]`;
    if (lastChapter) film.to(lastChapter, {autoAlpha: 0, duration: 1.5}, start);
    film.to(chapter, {autoAlpha: 1, duration: 2.5}, start + 1.5);
    lastChapter = chapter;

    // Hold the chapter heading in place while its paragraphs change.
    let lastReading = "";
    for (const {at} of page.passages) {
      const reading = `[data-reading="${at}"]`;
      if (lastReading) film.to(lastReading, {autoAlpha: 0, duration: 1.5}, at);
      film.to(reading, {autoAlpha: 1, duration: 2}, at + 1.5);
      lastReading = reading;
    }

    for (const moment of page.moments) {
      const art = `[data-illustration="${moment.id}"]`;
      const duration = moment.id === "arch" ? 6 : 2.5;
      film.to(art, {autoAlpha: 1, duration}, moment.at);
      if (lastArt) film.set(lastArt, {autoAlpha: 0}, moment.at + duration);
      lastArt = art;

      if (moment.id === "release") {
        film.to("[data-projectile]", {attr: {transform: "translate(950 550)"}, duration: 5, ease: "sine.out"}, moment.at + 3)
          .to("[data-projectile]", {attr: {transform: "translate(967 609)"}, duration: 6, ease: "sine.in"}, moment.at + 8);
      }
      if (moment.id === "lights") {
        film.fromTo("[data-firefly]", {opacity: 0, y: 4}, {opacity: 1, y: 0, stagger: 1.45, duration: 4}, moment.at + 5);
      }
    }
  }
  film.to({}, {duration: 1}, adventureEnd - 1);
}
