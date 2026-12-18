import { adventureEnd } from "./storybook";
import { addArchAdventure } from "./arch-adventure-animations";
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
    camera.setAttribute("transform", "translate(1024 610) scale(1.32) translate(-960 -640)");

    const tick = (time: number) => air?.tick(time);
    const sync = (trigger: ScrollTrigger) => {
      host.toggleAttribute("data-entered", trigger.progress > 0);
      if (trigger.isActive) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    };
    const film = gsap.timeline({defaults: {ease: "sine.inOut"}, scrollTrigger: {
      trigger: host, pin: stage, start: "top top", end: () => "+=" + stage.offsetHeight * 8.5 * adventureEnd / 190,
      scrub: .6, invalidateOnRefresh: true, onRefresh: sync, onToggle: sync,
      onUpdate: self => host.toggleAttribute("data-entered", self.progress > 0),
    }});
    const [opening, wonder, perhaps, together] = stage.querySelectorAll("[data-verse]");
    film.set("[data-ground-princess], [data-walk]", {opacity: 0}, 0)
      .set("[data-balcony-princess]", {opacity: 1}, 0)
      .fromTo("[data-entry]", {opacity: 1}, {opacity: 0, duration: 5}, 0)
      .from(opening, {opacity: 0, duration: 4}, 5)
      .to(opening, {opacity: 0, duration: 3}, 19)
      .to("[data-mist]", {xPercent: 8, duration: 135}, 0)
      .to("[data-enter]", {opacity: 1, duration: 2}, 18)
      .to("[data-enter]", {opacity: 0, duration: 2}, 30)
      .to("[data-amazed]", {opacity: 1, duration: 2}, 30)
      .to("[data-amazed]", {opacity: 0, duration: 2}, 51)
      .to("[data-arrival]", {opacity: 1, duration: 2}, 51)
      .to("[data-arrival]", {opacity: 0, duration: 2}, 61)
      .to("[data-ladder], [data-brace]", {opacity: 1, duration: 2}, 61)
      .to("[data-brace]", {opacity: 0, duration: 2}, 70)
      .to("[data-glance]", {opacity: 1, duration: 2}, 70)
      .from(wonder, {opacity: 0, duration: 3}, 74)
      .to(wonder, {opacity: 0, duration: 3}, 90)
      .to("[data-balcony-princess]", {opacity: 0, duration: 2}, 95)
      .to("[data-descent-early]", {opacity: 1, duration: 2}, 95)
      .to("[data-descent-early]", {opacity: 0, duration: 2}, 109)
      .to("[data-descent-late]", {opacity: 1, duration: 2}, 109)
      .to("[data-descent-late]", {opacity: 0, duration: 2}, 123)
      .to("[data-ground-princess]", {opacity: 1, duration: 2}, 123)
      .from(perhaps, {opacity: 0, duration: 2}, 124)
      .to(perhaps, {opacity: 0, duration: 2}, 137)
      .to("[data-glance]", {opacity: 0, duration: 2}, 140)
      .to("[data-close]", {opacity: 1, duration: 2}, 140)
      .from(together, {opacity: 0, duration: 3}, 149)
      .to(together, {opacity: 0, duration: 3}, 163)
      .to("[data-tower-heading]", {opacity: 0, duration: 2}, 165);
    addArchAdventure(film);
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
