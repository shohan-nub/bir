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
  ScrollTrigger.config({ ignoreMobileResize: true });
  const media = gsap.matchMedia(stage);
  media.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      mobilePortrait: "(max-width: 767px) and (max-aspect-ratio: 1/1)",
      mobileWidth: "(max-width: 767px)",
    },
    (context) => {
      if (!context.conditions?.motion) return;
      const isMobilePortrait = Boolean(context.conditions.mobilePortrait);
      const isCompactTouch = Boolean(context.conditions.mobileWidth);
      host.dataset.animated = "";
      const air = createGardenAir(stage.querySelector<HTMLCanvasElement>("[data-air]")!);
      const camera = stage.querySelector<SVGElement>("[data-camera]")!;
      camera.setAttribute("transform", "translate(1024 610) scale(1.32) translate(-960 -640)");

      const state: { film?: gsap.core.Timeline; trigger?: ScrollTrigger } = {};
      const syncEntered = () => {
        const entered = (state.trigger?.progress ?? 0) > 0 || (state.film?.progress() ?? 0) > 0;
        host.toggleAttribute("data-entered", entered);
      };
      const tick = (time: number) => air?.tick(time);
      const sync = (trigger: ScrollTrigger) => {
        state.trigger = trigger;
        syncEntered();
        if (trigger.isActive) gsap.ticker.add(tick);
        else gsap.ticker.remove(tick);
      };
      const scrollScale = isCompactTouch ? 4.8 : 8.5;
      const film = gsap.timeline({
        defaults: {ease: "sine.inOut"},
        onUpdate: syncEntered,
        scrollTrigger: {
          trigger: host, pin: stage, start: "top top",
          end: () => "+=" + Math.round(stage.offsetHeight * scrollScale * adventureEnd / 190),
          scrub: isCompactTouch ? .18 : .55, invalidateOnRefresh: true, onRefresh: sync, onToggle: sync,
        onUpdate(self) {
          state.trigger = self;
          syncEntered();
        },
      },
    });
    state.film = film;
    film.set("[data-ground-princess], [data-walk]", {opacity: 0}, 0)
      .set("[data-balcony-princess]", {opacity: 1}, 0)
      .set("[data-tower-bg]", {autoAlpha: 1}, 0)
      // Match EnchantedGarden's closing petal-light scale (1.06) and hold briefly
      // at t=0..0.4 so forward and reverse seams never flash or snap in scale.
      .set("[data-entry]", {opacity: 1, scale: 1.06}, 0)
      .to("[data-entry]", {opacity: 0, scale: 1.1, duration: 5.2, ease: "sine.inOut"}, .4)
      .to("[data-mist]", {xPercent: 8, duration: 135}, 0)
      .to("[data-enter]", {opacity: 1, duration: 2}, 75)
      .to("[data-enter]", {opacity: 0, duration: 2}, 87)
      .to("[data-amazed]", {opacity: 1, duration: 2}, 87)
      .to("[data-amazed]", {opacity: 0, duration: 2}, 124)
      .to("[data-arrival]", {opacity: 1, duration: 2}, 124)
      .to("[data-arrival]", {opacity: 0, duration: 2}, 130)
      .to("[data-ladder], [data-brace]", {opacity: 1, duration: 2}, 130)
      .to("[data-brace]", {opacity: 0, duration: 2}, 134)
      .to("[data-glance]", {opacity: 1, duration: 2}, 134)
      .to("[data-balcony-princess]", {opacity: 0, duration: 2}, 137)
      .to("[data-descent-early]", {opacity: 1, duration: 2}, 137)
      .to("[data-descent-early]", {opacity: 0, duration: 2}, 141)
      .to("[data-descent-late]", {opacity: 1, duration: 2}, 141)
      .to("[data-descent-late]", {opacity: 0, duration: 2}, 145)
      .to("[data-ground-princess]", {opacity: 1, duration: 2}, 145)
      .to("[data-glance]", {opacity: 0, duration: 2}, 148)
      .to("[data-close]", {opacity: 1, duration: 2}, 148)
      // Deactivate the tower background once Chapter I is fully opaque so no
      // textless tower frame ever lingers or bleeds through later chapters.
      .set("[data-tower-bg]", {autoAlpha: 0}, 163.5);
    addArchAdventure(film, isMobilePortrait);
    if (air) film.to(air.wind, {life: .55, travel: .5, duration: 8}, 0)
      .to(air.wind, {life: 1, travel: 1, duration: 13}, 124);

    // Recalculate all ScrollTrigger boundaries once all overlapping sections have mounted.
    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      gsap.ticker.remove(tick);
      air?.dispose();
      camera.removeAttribute("transform");
      delete host.dataset.animated;
      delete host.dataset.entered;
    };
  });
  return () => media.revert();
}
