import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createGardenAir } from "@/app/garden-air";

// The ladder is first carried into view, then rests against the balcony for
// both descent moments.
export const ladder = {
  x: 956, y: 908, angle: Math.atan2(104, 414) * 180 / Math.PI,
  pitch: Math.hypot(104, 414) / 21,
};

export function animateTower(host: HTMLElement) {
  const stage = host.querySelector<HTMLElement>("[data-stage]")!;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia(stage);
  // The story still needs its visual states when reduced-motion is enabled.
  // Previously this media gate did not run at all in that mode, leaving the
  // prince at the JSX default opacity of zero for the entire scene.
  media.add("(prefers-reduced-motion: no-preference), (prefers-reduced-motion: reduce)", () => {
    host.dataset.animated = "";
    const air = createGardenAir(stage.querySelector<HTMLCanvasElement>("[data-air]")!);
    const camera = stage.querySelector<SVGElement>("[data-camera]")!;
    const state = {focusX: 1024, focusY: 735, zoom: 1};
    const compose = () => camera.setAttribute("transform",
      `translate(1024 735) scale(${state.zoom}) translate(${-state.focusX} ${-state.focusY})`);
    compose();

    const tick = (time: number) => air?.tick(time);
    const sync = (trigger: ScrollTrigger) => {
      host.toggleAttribute("data-entered", trigger.progress > 0);
      if (trigger.isActive) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    };
    const film = gsap.timeline({defaults: {ease: "sine.inOut"}, onUpdate: compose, scrollTrigger: {
      trigger: host, pin: stage, start: "top top", end: () => "+=" + stage.offsetHeight * 6.5,
      scrub: .6, invalidateOnRefresh: true, onRefresh: sync, onToggle: sync,
      onUpdate: self => host.toggleAttribute("data-entered", self.progress > 0),
    }});
    const [opening, wonder, perhaps, together] = stage.querySelectorAll("[data-verse]");
    film.set("[data-prince], [data-ladder], [data-hero-walking], [data-hero-looking-up], [data-hero-carrying-ladder], [data-hero-holding-ladder], [data-hero-rear-view], [data-descent-early], [data-descent-late], [data-ground-princess]", {opacity: 0}, 0)
      .fromTo("[data-entry]", {scale: 1.06}, {scale: 1.14, opacity: 0, duration: 8}, 0)
      .from(opening, {opacity: 0, y: 12, duration: 4}, 4)
      .to(opening, {opacity: 0, duration: 3}, 17)
      .set("[data-prince]", {opacity: 1, attr: {transform: "translate(620 568) scale(1.14)"}}, 20)
      .set("[data-hero-walking]", {opacity: 1}, 20)
      .to("[data-prince]", {attr: {transform: "translate(700 568) scale(1.14)"}, duration: 8}, 20)
      .set("[data-hero-walking]", {opacity: 0}, 27)
      .set("[data-hero-looking-up]", {opacity: 1}, 27)
      .to(state, {zoom: 1.12, focusX: 880, focusY: 790, duration: 10}, 20)
      .from(wonder, {opacity: 0, duration: 4}, 24)
      .set("[data-hero-looking-up]", {opacity: 0}, 34)
      .set("[data-hero-carrying-ladder]", {opacity: 1}, 35)
      .set("[data-prince]", {attr: {transform: "translate(600 529) scale(1.14)"}}, 35)
      .set("[data-hero-carrying-ladder]", {opacity: 0}, 42)
      .set("[data-hero-holding-ladder]", {opacity: 1}, 42)
      .set("[data-prince]", {attr: {transform: "translate(760 489) scale(1.14)"}}, 42)
      .to("[data-ladder]", {opacity: 1, attr: {transform: `translate(${ladder.x} ${ladder.y}) rotate(${ladder.angle})`}, duration: 8}, 42)
      .to(state, {focusX: 1020, focusY: 650, zoom: 1.18, duration: 6}, 30)
      .to(wonder, {opacity: 0, duration: 4}, 37)
      .set("[data-balcony-princess]", {opacity: 0}, 38)
      .set("[data-balcony-recognition]", {opacity: 1}, 38.02)
      .to(state, {zoom: 1.28, focusX: 1007, focusY: 744, duration: 11}, 43)
      .set("[data-balcony-recognition]", {opacity: 0}, 61)
      .to("[data-descent-early]", {opacity: 1, duration: 2}, 61.02)
      .to(state, {focusX: 1002, focusY: 744, zoom: 1.42, duration: 16}, 60)
      .set("[data-descent-early]", {opacity: 0}, 75)
      .set("[data-descent-late]", {opacity: 1}, 75.02)
      .set("[data-descent-late]", {opacity: 0}, 88)
      .set("[data-ground-princess]", {opacity: 1}, 88.02)
      .set("[data-hero-holding-ladder]", {opacity: 0}, 88)
      .set("[data-hero-rear-view]", {opacity: 1}, 88.02)
      .to("[data-prince]", {attr: {transform: "translate(835 574) scale(1.14)"}, duration: 8}, 88)
      .to(state, {focusX: 968, focusY: 830, zoom: 1.64, duration: 16}, 90)
      .from(perhaps, {opacity: 0, duration: 3}, 104)
      .to(perhaps, {opacity: 0, duration: 3}, 115)
      .from(together, {opacity: 0, duration: 3}, 119)
      .to(together, {opacity: 0, duration: 4}, 132)
      .to("[data-dusk]", {opacity: .30, duration: 9}, 126)
      .to("[data-dusk]", {opacity: 1, duration: 9}, 135)
      .fromTo("[data-letter]", {opacity: 0, scale: .82}, {opacity: 1, scale: 1, duration: 8}, 138);
    if (air) film.to(air.wind, {life: .55, travel: .5, duration: 8}, 0)
      .to(air.wind, {life: 1, travel: 1, duration: 13}, 124);

    return () => {
      gsap.ticker.remove(tick);
      air?.dispose();
      camera.removeAttribute("transform");
      delete host.dataset.animated;
      delete host.dataset.entered;
    };
  });
  return () => media.revert();
}
