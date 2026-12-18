import sunset from "./purple-arch-reflection.webp";
import couple from "./sunset-hand-in-hand.webp";
import { ForestIllustration } from "./ArchAdventure";
import { bookPages, type BookMoment } from "./storybook";
import s from "./tower-story.module.css";

function Illustration({moment, still = false}: {moment: BookMoment; still?: boolean}) {
  if (moment.id !== "sunset") return <ForestIllustration moment={moment} still={still} />;
  return <div className={s.sunsetArt} role="img" aria-label={moment.alt} style={{backgroundImage: `url(${sunset.src})`}}>
    <div className={s.sunsetCouple} style={{backgroundImage: `url(${couple.src})`}} />
  </div>;
}

function Passage({page, overlay = false}: {page: typeof bookPages[number]; overlay?: boolean}) {
  return <div className={overlay ? `${s.passage} ${s.overlay}` : s.passage} data-passage={overlay ? page.id : undefined}>
    <span>{page.eyebrow}</span><h3>{page.title}</h3><i aria-hidden="true" /><p>{page.story}</p>
  </div>;
}

export function ForestFrames() {
  return <>{bookPages.flatMap(page => page.moments.map(moment =>
    <div key={moment.id} className={s.forest} data-illustration={moment.id}><Illustration moment={moment} /></div>))}</>;
}

export function BookNarration() {
  return <>{bookPages.map(page => <Passage key={page.id} page={page} overlay />)}</>;
}

export function StaticForest() {
  return <div className={s.staticForest}>{bookPages.map(page =>
    <section key={page.id} data-static-page={page.id}>
      <Passage page={page} />
      <div className={s.plates}>{page.moments.map(moment =>
        <figure key={moment.id} data-still={moment.id}><Illustration moment={moment} still /></figure>)}</div>
    </section>)}</div>;
}
