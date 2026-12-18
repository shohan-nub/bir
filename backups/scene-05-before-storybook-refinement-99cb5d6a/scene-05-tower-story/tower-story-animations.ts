import { addArchAdventure, adventureEnd } from "./arch-adventure-animations";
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
  media.add("(prefers-reduced-motion: no-preference)", () => {
    host.dataset.animated = "";
    const air = createGardenAir(stage.querySelector<HTMLCanvasElement>("[data-air]")!);
    const camera = stage.querySelector<SVGElement>("[data-camera]")!;
    const state = {focusX: 1024, focusY: 610, zoom: 1};
    const compose = () => camera.setAttribute("transform",
      `translate(1024 610) scale(${state.zoom}) translate(${-state.focusX} ${-state.focusY})`);
    compose();

    const tick = (time: number) => air?.tick(time);
    const sync = (trigger: ScrollTrigger) => {
      host.toggleAttribute("data-entered", trigger.progress > 0);
      if (trigger.isActive) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    };
    const film = gsap.timeline({defaults: {ease: "sine.inOut"}, onUpdate: compose, scrollTrigger: {
      trigger: host, pin: stage, start: "top top", end: () => "+=" + stage.offsetHeight * 8.5 * adventureEnd / 190,
      scrub: .6, invalidateOnRefresh: true, onRefresh: sync, onToggle: sync,
      onUpdate: self => host.toggleAttribute("data-entered", self.progress > 0),
    }});
    // Tie each stride to scroll distance so scrubbing backward restores the same footfall.
    const strides = (id: string, at: number, duration: number, steps: number, amplitude: number) => {
      const map = stage.querySelector<SVGFEDisplacementMapElement>(`[data-stride="${id}"]`)!;
      const gait = {phase: 0};
      film.to(gait, {phase: Math.PI * steps, duration, ease: "none", onUpdate: () => {
        map.setAttribute("scale", String(Math.sin(gait.phase) * amplitude));
      }}, at);
    };
    const [opening, wonder, perhaps, together] = stage.querySelectorAll("[data-verse]");
    // The markup is the static garden meeting. The scrubbed film starts on the balcony.
    film.set("[data-ground-princess], [data-walk]", {opacity: 0}, 0)
      .set("[data-balcony-princess]", {opacity: 1}, 0)
      .fromTo("[data-entry]", {opacity: 1}, {opacity: 0, duration: 5}, 0)
      .from(opening, {opacity: 0, duration: 4}, 5)
      .to(opening, {opacity: 0, duration: 3}, 19)
      .to("[data-mist]", {xPercent: 8, duration: 135}, 0)
      .to("[data-enter]", {opacity: 1, duration: 2}, 18)
      .to("[data-enter]", {attr: {x: 777}, duration: 9}, 18)
      .to(state, {focusX: 933, focusY: 652, zoom: 1.18, duration: 9}, 18)
      .to("[data-enter]", {opacity: 0, duration: 1}, 27)
      .to("[data-amazed]", {opacity: 1, duration: 1}, 27)
      .to("[data-subtitle]", {opacity: 1, duration: 1}, 29)
      .to("[data-subtitle]", {opacity: 0, duration: 1}, 38)
      .to("[data-amazed]", {opacity: 0, duration: 1}, 39)
      .to("[data-enter]", {opacity: 1, duration: 1}, 39)
      .to("[data-enter]", {attr: {x: 860, y: 710, width: 135, height: 202}, duration: 10}, 39)
      .to("[data-enter]", {attr: {x: 723, y: 710}, duration: 6}, 46)
      .to("[data-enter]", {opacity: 0, duration: 1}, 52)
      .fromTo("[data-arrival]", {attr: {x: 723, y: 710, width: 135, height: 202}},
        {opacity: 1, duration: 1}, 52)
      .to("[data-arrival]", {attr: {x: 875, y: 681, width: 158, height: 237}, duration: 8}, 53)
      .to("[data-arrival]", {opacity: 0, duration: 1.5}, 61)
      .fromTo("[data-ladder]", {attr: {transform: "translate(888 789) rotate(64) scale(.85 .36)"}},
        {opacity: 1, duration: 1.5}, 61)
      .to("[data-ladder]", {attr: {transform: "translate(956 908) rotate(21) scale(1 .88)"}, duration: 3}, 62)
      .to("[data-ladder]", {attr: {transform: `translate(${ladder.x} ${ladder.y}) rotate(${ladder.angle})`}, duration: 4}, 65)
      .to("[data-brace]", {opacity: 1, duration: 1.5}, 61)
      .to("[data-brace]", {attr: {x: 932}, duration: 3}, 62)
      .to("[data-brace]", {attr: {x: 905}, duration: 4}, 65)
      .to("[data-brace]", {opacity: 0, duration: 1.2}, 70)
      .fromTo("[data-glance]", {attr: {x: 873}}, {opacity: 1, duration: 1.2}, 70)
      .to("[data-glance]", {attr: {x: 808}, duration: 5}, 71)
      .to(state, {focusX: 964, focusY: 653, zoom: 1.19, duration: 10}, 71)
      .from(wonder, {opacity: 0, duration: 3}, 74)
      .to(wonder, {opacity: 0, duration: 3}, 90)
      .to("[data-balcony-princess]", {attr: {x: 1016, y: 374}, duration: 2}, 93)
      .to("[data-balcony-princess]", {opacity: 0, duration: 1}, 95)
      .to("[data-descent-early]", {opacity: 1, duration: 1}, 95)
      .to(state, {focusX: 977, focusY: 617, zoom: 1.39, duration: 8}, 94)
      .to("[data-descent-early]", {opacity: 0, duration: 1}, 109)
      .to("[data-descent-late]", {opacity: 1, duration: 1}, 109)
      .to(state, {focusX: 970, focusY: 739, zoom: 1.57, duration: 15}, 107)
      .to("[data-descent-late]", {opacity: 0, duration: 1.2}, 123)
      .fromTo("[data-ground-princess]", {attr: {x: 925, y: 690}, opacity: 0},
        {opacity: 1, duration: 1.2}, 123)
      .to("[data-glance]", {opacity: 0, duration: 1}, 129)
      .fromTo("[data-walk]", {opacity: 0, attr: {x: 797, y: 682, width: 158, height: 237}},
        {opacity: 1, duration: 1}, 129)
      .to("[data-walk]", {attr: {x: 844, y: 669, width: 161, height: 241}, duration: 12}, 130)
      .from(perhaps, {opacity: 0, duration: 2}, 124)
      .to(perhaps, {opacity: 0, duration: 2}, 137)
      .to(state, {focusX: 939, focusY: 739, zoom: 2.5, duration: 9}, 139)
      .to("[data-walk]", {opacity: 0, duration: 1.3}, 145)
      .to("[data-close]", {opacity: 1, duration: 1.3}, 145)
      .from(together, {opacity: 0, duration: 3}, 149)
      .to(together, {opacity: 0, duration: 4}, 165)
      .to("[data-tower-heading]", {opacity: 0, duration: 2}, 166)
      .to("[data-forest]", {autoAlpha: 1, duration: 3}, 166)
      .to("[data-forest-heading]", {autoAlpha: 1, duration: 2}, 169)
      .to("[data-pair]", {attr: {transform: "translate(632 866)"}, ease: "sine.inOut", duration: 20}, 170)
      .to("[data-forest]", {attr: {viewBox: "0 120 1536 860"}, duration: 20}, 170);

    // Each weight transfer ends at a rung. The two poses share a boot anchor.
    const verticalPitch = ladder.pitch * Math.cos(ladder.angle * Math.PI / 180);
    for (let step = 1; step <= 19; step++) {
      const y = ladder.y - (19 - step) * verticalPitch;
      const x = ladder.x + (ladder.y - y) * 104 / 414;
      const scale = .8 + .37 * step / 19;
      film.to("[data-climb]", {attr: {transform: `translate(${x} ${y}) scale(${scale})`},
        ease: "sine.inOut", duration: 1.14}, 96 + (step - 1) * 1.41);
    }
    strides("enter", 18, 9, 4, 22);
    strides("enter", 39, 7, 4, 20);
    strides("enter", 46, 6, 5, -24);
    strides("carry", 53, 8, 4, 20);
    strides("approach", 130, 12, 4, 24);
    strides("companion", 170, 20, 6, 14);
    strides("partner", 170, 20, 6, -14);
    addArchAdventure(film);
    strides("thorn", 261, 10, 14, 15);
    strides("moth", 262, 10, 14, 14);
    strides("companion", 288, 18, 8, 14);
    strides("partner", 288, 18, 8, -14);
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
