import sunset from "./purple-arch-reflection.webp";
import couple from "./sunset-hand-in-hand.webp";
import { ForestIllustration } from "./ArchAdventure";
import { bookPages, type BookMoment } from "./storybook";
import s from "./tower-story.module.css";

function Illustration({moment, still = false}: {moment: BookMoment; still?: boolean}) {
  if (moment.id !== "sunset" && moment.id !== "arch") {
    return <ForestIllustration moment={moment} still={still} />;
  }
  return <div className={s.sunsetArt} role="img" aria-label={moment.alt} style={{backgroundImage: `url(${sunset.src})`}}>
    {moment.id === "sunset" && <div className={s.sunsetCouple} style={{backgroundImage: `url(${couple.src})`}} />}
  </div>;
}

function Passage({page, overlay = false}: {page: typeof bookPages[number]; overlay?: boolean}) {
  return <div className={overlay ? `${s.passage} ${s.overlay}` : s.passage} data-passage={overlay ? page.id : undefined}>
    <span>{page.chapter}</span>
    <h3>{page.title}</h3>
    <i aria-hidden="true" />
    <div className={s.prose}>
      {page.passages.map(({at, paragraphs}) => <div key={at} data-reading={overlay ? at : undefined}>
        {paragraphs.map(line => <p key={line}>{line}</p>)}
      </div>)}
    </div>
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
      {page.moments.length > 0 && <div className={s.plates}>{page.moments.map(moment =>
        <figure key={moment.id} data-still={moment.id}><Illustration moment={moment} still /></figure>)}</div>}
    </section>)}</div>;
}

export function Epilogue() {
  return <section className={s.epilogue} aria-labelledby="epilogue-title">
    <div className={s.passage}>
      <span>Epilogue</span>
      <h3 id="epilogue-title">A Letter From My Heart</h3>
      <i aria-hidden="true" />
      <p>Some fairytales end when the princess finds her way out of the tower.</p>
      <p>But this one was never really about a tower, a sword, a forest or a hidden passage.</p>
      <p>It was about finding someone who makes every ordinary moment feel extraordinary.</p>
      <p>Someone whose smile becomes your favourite view, whose happiness becomes one of your biggest dreams, and whose presence makes even the longest journey feel like home.</p>
      <p>And if this story has taught us anything, it is that the most beautiful adventures are not about where the road takes us.</p>
      <p>They are about who walks beside us.</p>
      <p><strong>And Khadijah, my favourite story will always be the one I get to write with you.</strong></p>
    </div>
  </section>;
}
