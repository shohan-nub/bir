"use client";

import { useEffect, useRef } from "react";
import styles from "./background-music.module.css";

const MUSIC_PATH = "/audio/background-music.mp3";
const MUSIC_VOLUME = 0.38;

export function BackgroundMusic({ available }: { available: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current!;

    let disposed = false;
    let waitingForInteraction = false;
    let playedOnce = false;

    audio.volume = MUSIC_VOLUME;
    audio.loop = true;
    audio.preload = "auto";
    if (!available) return;

    const stopWaitingForInteraction = () => {
      if (!waitingForInteraction) return;
      waitingForInteraction = false;
      window.removeEventListener("pointerdown", onInteraction, true);
      window.removeEventListener("keydown", onInteraction, true);
      window.removeEventListener("click", onInteraction, true);
    };

    const onInteraction = () => {
      void startPlayback();
    };

    const waitForInteraction = () => {
      if (waitingForInteraction || disposed) return;
      waitingForInteraction = true;
      window.addEventListener("pointerdown", onInteraction, true);
      window.addEventListener("keydown", onInteraction, true);
      window.addEventListener("click", onInteraction, true);
    };

    const onAudioError = () => {
      stopWaitingForInteraction();
    };

    function startPlayback() {
      if (disposed || !audio.src || !audio.paused) return;

      audio.volume = MUSIC_VOLUME;
      void audio.play().then(() => {
        playedOnce = true;
        stopWaitingForInteraction();
      }).catch(() => {
        waitForInteraction();
      });
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && playedOnce && audio.paused) {
        startPlayback();
      }
    };

    audio.addEventListener("error", onAudioError);
    document.addEventListener("visibilitychange", onVisibilityChange);

    startPlayback();

    return () => {
      disposed = true;
      stopWaitingForInteraction();
      audio.removeEventListener("error", onAudioError);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [available]);

  return (
    <audio
      ref={audioRef}
      className={styles.audio}
      src={available ? MUSIC_PATH : undefined}
      loop
      preload="auto"
      playsInline
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
