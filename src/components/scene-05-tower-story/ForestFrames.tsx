import worldBeyond from "./wisteria-at-dusk.webp";
import { ForestIllustration, GoldenLightsIllustration, StoryPlate } from "./ArchAdventure";
import { bookPages, splitPassageChunks, type BookMoment } from "./storybook";
import s from "./tower-story.module.css";

function Illustration({moment, still = false}: {moment: BookMoment; still?: boolean}) {
  if (moment.id === "sunset") {
    return <StoryPlate src={worldBeyond.src} moment={moment} still={still} />;
  }
  if (moment.id === "lights") {
    return <GoldenLightsIllustration moment={moment} still={still} />;
  }
  if (moment.plate) {
    return <StoryPlate src={moment.plate} moment={moment} still={still} />;
  }
  return <ForestIllustration moment={moment} still={still} />;
}

function Passage({page, overlay = false}: {page: typeof bookPages[number]; overlay?: boolean}) {
  return <div
    className={overlay ? `${s.passage} ${s.overlay}` : s.passage}
    data-passage={overlay ? page.id : undefined}
    data-side={overlay ? page.side : undefined}
    data-style={overlay ? page.style : undefined}
  >
    <span>{page.chapter}</span>
    <h3>{page.title}</h3>
    <i aria-hidden="true" />
    <div className={s.prose}>
      {page.passages.map(({at, paragraphs}) => {
        const chunks = overlay ? splitPassageChunks(paragraphs) : [];
        const hasChunks = overlay && chunks.length > 1;
        if (!hasChunks) {
          return (
            <div key={at} data-reading={overlay ? at : undefined}>
              {paragraphs.map(line => <p key={line}>{line}</p>)}
            </div>
          );
        }
        if (paragraphs.length === 1) {
          return (
            <div key={at} data-reading={at}>
              <p className={s.chunkGroup}>
                {chunks.map((lines, idx) => (
                  <span key={idx} className={s.chunkInline} data-chunk={`${at}-${idx}`}>
                    {idx > 0 ? " " : ""}{lines[0]}
                  </span>
                ))}
              </p>
            </div>
          );
        }
        return (
          <div key={at} data-reading={at} data-chunked="">
            {chunks.map((lines, idx) => (
              <div key={idx} className={s.chunkBlock} data-chunk={`${at}-${idx}`}>
                {lines.map(line => <p key={line}>{line}</p>)}
              </div>
            ))}
          </div>
        );
      })}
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
