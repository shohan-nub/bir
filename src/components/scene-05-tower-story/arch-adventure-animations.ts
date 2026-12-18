import type gsap from "gsap";
import { bookPages, adventureEnd, splitPassageChunks } from "./storybook";

export function addArchAdventure(film: gsap.core.Timeline, isMobile = false) {
  let lastArt = "";
  let lastChapter = "";
  for (let pageIndex = 0; pageIndex < bookPages.length; pageIndex++) {
    const page = bookPages[pageIndex];
    const start = page.passages[0].at;
    const pageEnd =
      pageIndex + 1 < bookPages.length
        ? bookPages[pageIndex + 1].passages[0].at
        : adventureEnd - 4;
    const chapter = `[data-passage="${page.id}"]`;
    // Animate autoAlpha only on .overlay so GSAP never sets inline
    // `translate: none` and never breaks CSS vertical centering.
    if (lastChapter) film.to(lastChapter, {autoAlpha: 0, duration: 1.8, ease: "sine.inOut"}, start);
    film.to(chapter, {autoAlpha: 1, duration: 2.8, ease: "sine.out"}, start + 1.4);
    lastChapter = chapter;

    // Hold the chapter heading in place while its paragraphs change.
    let lastReading = "";
    for (let readingIndex = 0; readingIndex < page.passages.length; readingIndex++) {
      const {at, paragraphs} = page.passages[readingIndex];
      const nextAt =
        readingIndex + 1 < page.passages.length
          ? page.passages[readingIndex + 1].at
          : pageEnd;
      const reading = `[data-reading="${at}"]`;
      if (lastReading) film.to(lastReading, {autoAlpha: 0, duration: 1.6, ease: "sine.inOut"}, at);
      film.to(reading, {autoAlpha: 1, duration: 2.2, ease: "sine.out"}, at + 1.4);
      lastReading = reading;

      // On mobile portrait viewports, reveal multi-sentence/multi-paragraph
      // narrations progressively at natural sentence/paragraph boundaries so
      // illustrations stay dominant while preserving every word.
      if (isMobile) {
        const chunks = splitPassageChunks(paragraphs);
        if (chunks.length > 1) {
          const activeStart = at + 1.4;
          const span = Math.max(6, nextAt - activeStart);
          const step = span / chunks.length;
          film.set(`[data-chunk="${at}-0"]`, {autoAlpha: 1}, at);
          for (let c = 1; c < chunks.length; c++) {
            const prevChunk = `[data-chunk="${at}-${c - 1}"]`;
            const nextChunk = `[data-chunk="${at}-${c}"]`;
            const switchAt = activeStart + step * c;
            film.to(prevChunk, {autoAlpha: 0, duration: 1.15, ease: "sine.inOut"}, switchAt - 0.9);
            film.to(nextChunk, {autoAlpha: 1, duration: 1.55, ease: "sine.out"}, switchAt + 0.3);
          }
        }
      }
    }

    for (const moment of page.moments) {
      const art = `[data-illustration="${moment.id}"]`;
      const duration = moment.id === "sunset" ? 4.2 : moment.plate ? 3.4 : 2.8;
      film.to(art, {autoAlpha: 1, duration, ease: "sine.inOut"}, moment.at);
      if (lastArt) film.set(lastArt, {autoAlpha: 0}, moment.at + duration);
      lastArt = art;

      if (moment.id === "release") {
        film.to("[data-projectile]", {attr: {transform: "translate(950 550)"}, duration: 5, ease: "sine.out"}, moment.at + 3)
          .to("[data-projectile]", {attr: {transform: "translate(967 609)"}, duration: 6, ease: "sine.in"}, moment.at + 8);
      }
      if (moment.id === "lights") {
        film.fromTo("[data-firefly]", {opacity: 0, y: 4}, {opacity: 1, y: 0, stagger: 1.05, duration: 3.8}, moment.at + 4);
      }
    }
  }
  // Gentle dusk-amber dissolve into Scene 06's candlelit wooden tabletop.
  film.to("[data-outro-veil]", {opacity: .68, duration: 5.5, ease: "sine.inOut"}, adventureEnd - 6);
  film.to({}, {duration: 1}, adventureEnd - 1);
}
