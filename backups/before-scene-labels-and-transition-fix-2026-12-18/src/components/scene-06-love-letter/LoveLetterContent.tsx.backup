"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import s from "./love-letter.module.css";

type LetterBlock = { kind: "title" | "subtitle" | "paragraph"; text: string };
type LetterState = { blocks: LetterBlock[]; error: string | null; loading: boolean };

function parseLetter(value: string) {
  const blocks: LetterBlock[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) {
      blocks.push({kind: "paragraph", text: paragraph.join("\n")});
      paragraph = [];
    }
  };
  for (const line of value.replace(/\r\n?/g, "\n").split("\n")) {
    const heading = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (heading) {
      flush();
      blocks.push({kind: heading[1].length === 1 ? "title" : "subtitle", text: heading[2]});
    } else if (line.trim()) {
      paragraph.push(line);
    } else {
      flush();
    }
  }
  flush();
  return blocks;
}

export function LoveLetterContent() {
  const [state, setState] = useState<LetterState>({blocks: [], error: null, loading: true});

  useEffect(() => {
    let active = true;
    fetch("/Khadijah_Birthday_Letter.md", {cache: "no-store"})
      .then((response) => {
        if (!response.ok) throw new Error(`Letter unavailable (${response.status})`);
        return response.text();
      })
      .then((value) => {
        if (active) setState({blocks: parseLetter(value), error: null, loading: false});
      })
      .catch(() => {
        if (active) setState({blocks: [], error: "Your letter could not be opened right now.", loading: false});
      });
    return () => { active = false; };
  }, []);

  return (
    <article className={s.letter} aria-live="polite" aria-busy={state.loading}>
      <span className={s.paperTopEdge} aria-hidden="true" />
      <span className={`${s.paperSideEdge} ${s.paperSideLeft}`} aria-hidden="true" />
      <span className={`${s.paperSideEdge} ${s.paperSideRight}`} aria-hidden="true" />
      <span className={s.paperBottomEdge} aria-hidden="true" />
      <Image
        className={s.waxSeal}
        src="/images/scene-06/vintage-wax-seal.png"
        alt=""
        aria-hidden="true"
        width={220}
        height={220}
        priority
      />
      <div className={s.letterInner}>
        {state.loading && <p className={s.letterStatus}>The ink is still settling...</p>}
        {!state.loading && state.error && <p className={s.letterStatus}>{state.error}</p>}
        {!state.loading && !state.error && state.blocks.length === 0 && (
          <p className={s.letterStatus}>Your letter is waiting for your words.</p>
        )}
        {!state.loading && !state.error && state.blocks.map((block, index) => {
          if (block.kind === "title") return <h1 key={`${index}-${block.text}`}>{block.text}</h1>;
          if (block.kind === "subtitle") return <h2 key={`${index}-${block.text}`}>{block.text}</h2>;
          const trimmed = block.text.trim();
          const classes = [
            trimmed.length < 90 ? s.accent : "",
            /^(Always and endlessly yours|Your boy\.)/.test(trimmed) ? s.signature : "",
            /^P\.S\./.test(trimmed) ? s.postscript : "",
          ].filter(Boolean).join(" ");
          return <p className={classes || undefined} key={`${index}-${block.text.slice(0, 20)}`}>{block.text}</p>;
        })}
      </div>
    </article>
  );
}
