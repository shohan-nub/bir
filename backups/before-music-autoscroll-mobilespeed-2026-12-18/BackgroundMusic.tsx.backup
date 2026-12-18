"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./background-music.module.css";

export type MusicTrack = {
  src: string;
  title: string;
};

const TARGET_VOLUME = 0.35;
const START_FADE_MS = 1600;
const SWITCH_FADE_IN_MS = 1800;
const PAUSE_FADE_MS = 350;
const MUTE_FADE_MS = 260;
const END_FADE_LEAD_SECONDS = 3.0;

type ControllerState = {
  tracks: MusicTrack[];
  trackIndex: number;
  disposed: boolean;
  waitingForInteraction: boolean;
  userPaused: boolean;
  muted: boolean;
  endingFadeStarted: boolean;
  consecutiveErrors: number;
  fadeRaf: number | null;
  switching: boolean;
};

export function BackgroundMusic({ tracks }: { tracks: MusicTrack[] }) {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const ctrlRef = useRef<ControllerState>({
    tracks,
    trackIndex: 0,
    disposed: false,
    waitingForInteraction: false,
    userPaused: false,
    muted: false,
    endingFadeStarted: false,
    consecutiveErrors: 0,
    fadeRaf: null,
    switching: false,
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [awaitingGesture, setAwaitingGesture] = useState(false);

  const trackKey = tracks.map((t) => t.src).join("|");

  const cancelFade = useCallback(() => {
    const ctrl = ctrlRef.current;
    if (ctrl.fadeRaf !== null) {
      cancelAnimationFrame(ctrl.fadeRaf);
      ctrl.fadeRaf = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, to: number, durationMs: number, onComplete?: () => void) => {
      cancelFade();
      const ctrl = ctrlRef.current;
      const from = audio.volume;
      const target = Math.max(0, Math.min(1, to));

      if (durationMs <= 0 || Math.abs(target - from) < 0.005) {
        audio.volume = target;
        onComplete?.();
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        if (ctrl.disposed) {
          ctrl.fadeRaf = null;
          return;
        }
        const t = Math.min(1, (now - startTime) / durationMs);
        // Smooth ease-in-out curve for gentle volume transitions.
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        audio.volume = Math.max(0, Math.min(1, from + (target - from) * eased));
        if (t < 1) {
          ctrl.fadeRaf = requestAnimationFrame(step);
        } else {
          ctrl.fadeRaf = null;
          audio.volume = target;
          onComplete?.();
        }
      };
      ctrl.fadeRaf = requestAnimationFrame(step);
    },
    [cancelFade],
  );

  const beginPlayback = useCallback(
    (fadeMs: number, fromUserGesture = false) => {
      const audio = audioRef.current;
      const ctrl = ctrlRef.current;
      if (!audio || ctrl.disposed || ctrl.tracks.length === 0) return;

      const currentTrack = ctrl.tracks[ctrl.trackIndex];
      if (!currentTrack) return;

      if (!audio.getAttribute("src")) {
        audio.src = currentTrack.src;
      }

      cancelFade();
      audio.muted = ctrl.muted;
      audio.volume = 0;

      const playPromise = audio.play();
      if (!playPromise) return;

      void playPromise
        .then(() => {
          if (ctrl.disposed) return;
          ctrl.consecutiveErrors = 0;
          ctrl.userPaused = false;
          setIsPlaying(true);
          setAwaitingGesture(false);
          if (!ctrl.muted) {
            fadeVolume(audio, TARGET_VOLUME, fadeMs);
          }
        })
        .catch(() => {
          if (ctrl.disposed) return;
          setIsPlaying(false);
          if (!fromUserGesture) {
            setAwaitingGesture(true);
          }
        });
    },
    [cancelFade, fadeVolume],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || tracks.length === 0) return;

    const ctrl = ctrlRef.current;
    ctrl.tracks = tracks;
    ctrl.disposed = false;
    ctrl.trackIndex = 0;
    ctrl.userPaused = false;
    ctrl.endingFadeStarted = false;
    ctrl.consecutiveErrors = 0;
    ctrl.switching = false;

    audio.loop = false;
    audio.preload = "metadata";
    audio.volume = 0;
    audio.src = tracks[0].src;

    const stopWaitingForInteraction = () => {
      if (!ctrl.waitingForInteraction) return;
      ctrl.waitingForInteraction = false;
      window.removeEventListener("pointerdown", onFirstInteraction, true);
      window.removeEventListener("keydown", onFirstInteraction, true);
    };

    const onFirstInteraction = (event: Event) => {
      // Let direct clicks on our own play/mute controls handle themselves.
      if (
        event.target instanceof Node &&
        controlsRef.current?.contains(event.target)
      ) {
        stopWaitingForInteraction();
        return;
      }
      stopWaitingForInteraction();
      if (ctrl.disposed || ctrl.userPaused || !audio.paused) return;
      beginPlayback(START_FADE_MS, true);
    };

    const waitForInteraction = () => {
      if (ctrl.waitingForInteraction || ctrl.disposed) return;
      ctrl.waitingForInteraction = true;
      window.addEventListener("pointerdown", onFirstInteraction, true);
      window.addEventListener("keydown", onFirstInteraction, true);
    };

    const playTrackAt = (nextIndex: number) => {
      if (ctrl.disposed || ctrl.tracks.length === 0) return;
      const wrapped = ((nextIndex % ctrl.tracks.length) + ctrl.tracks.length) % ctrl.tracks.length;
      ctrl.trackIndex = wrapped;
      ctrl.endingFadeStarted = false;
      ctrl.switching = true;
      setTrackIndex(wrapped);

      cancelFade();
      audio.pause();
      audio.volume = 0;
      audio.src = ctrl.tracks[wrapped].src;
      audio.currentTime = 0;
      audio.load();
      audio.muted = ctrl.muted;

      void audio
        .play()
        .then(() => {
          if (ctrl.disposed) return;
          ctrl.switching = false;
          ctrl.consecutiveErrors = 0;
          setIsPlaying(true);
          setAwaitingGesture(false);
          if (!ctrl.muted) {
            fadeVolume(audio, TARGET_VOLUME, SWITCH_FADE_IN_MS);
          }
        })
        .catch(() => {
          if (ctrl.disposed) return;
          ctrl.switching = false;
          setIsPlaying(false);
          setAwaitingGesture(true);
          waitForInteraction();
        });
    };

    const onTimeUpdate = () => {
      if (ctrl.disposed || ctrl.muted || ctrl.userPaused || ctrl.switching || ctrl.endingFadeStarted) {
        return;
      }
      const { duration, currentTime } = audio;
      if (!Number.isFinite(duration) || duration <= END_FADE_LEAD_SECONDS * 2) return;
      const remaining = duration - currentTime;
      if (remaining > 0 && remaining <= END_FADE_LEAD_SECONDS) {
        ctrl.endingFadeStarted = true;
        fadeVolume(audio, 0, Math.max(450, remaining * 920));
      }
    };

    const onEnded = () => {
      if (ctrl.disposed || ctrl.userPaused) return;
      playTrackAt(ctrl.trackIndex + 1);
    };

    const onError = () => {
      if (ctrl.disposed) return;
      ctrl.consecutiveErrors += 1;
      cancelFade();
      // Gracefully skip to the next track; stop if every track failed.
      if (!ctrl.userPaused && ctrl.consecutiveErrors < ctrl.tracks.length) {
        playTrackAt(ctrl.trackIndex + 1);
      } else {
        setIsPlaying(false);
        stopWaitingForInteraction();
      }
    };

    const onPlayEvent = () => {
      if (!ctrl.disposed) setIsPlaying(true);
    };

    const onPauseEvent = () => {
      if (!ctrl.disposed && !ctrl.switching) setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audio.addEventListener("play", onPlayEvent);
    audio.addEventListener("pause", onPauseEvent);

    // Attempt autoplay once; if blocked by browser policy, wait cleanly for first click/tap.
    void audio
      .play()
      .then(() => {
        if (ctrl.disposed) return;
        ctrl.consecutiveErrors = 0;
        setIsPlaying(true);
        setAwaitingGesture(false);
        if (!ctrl.muted) {
          fadeVolume(audio, TARGET_VOLUME, START_FADE_MS);
        }
      })
      .catch(() => {
        if (ctrl.disposed) return;
        setIsPlaying(false);
        setAwaitingGesture(true);
        waitForInteraction();
      });

    return () => {
      ctrl.disposed = true;
      cancelFade();
      stopWaitingForInteraction();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("play", onPlayEvent);
      audio.removeEventListener("pause", onPauseEvent);
      audio.pause();
    };
    // Intentionally keyed only on the immutable playlist URLs so UI re-renders never restart playback.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackKey]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    const ctrl = ctrlRef.current;
    if (!audio || ctrl.tracks.length === 0) return;

    if (isPlaying && !audio.paused) {
      ctrl.userPaused = true;
      setIsPlaying(false);
      setAwaitingGesture(false);
      fadeVolume(audio, 0, PAUSE_FADE_MS, () => {
        if (ctrl.userPaused) {
          audio.pause();
        }
      });
    } else {
      ctrl.userPaused = false;
      ctrl.endingFadeStarted = false;
      beginPlayback(START_FADE_MS, true);
    }
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    const ctrl = ctrlRef.current;
    if (!audio) return;

    const nextMuted = !ctrl.muted;
    ctrl.muted = nextMuted;
    setIsMuted(nextMuted);

    if (nextMuted) {
      fadeVolume(audio, 0, MUTE_FADE_MS, () => {
        if (ctrl.muted) {
          audio.muted = true;
        }
      });
    } else {
      audio.muted = false;
      if (!audio.paused) {
        audio.volume = 0;
        fadeVolume(audio, TARGET_VOLUME, MUTE_FADE_MS);
      } else {
        audio.volume = TARGET_VOLUME;
      }
    }
  };

  const [locking, setLocking] = useState(false);

  const handleLock = async () => {
    if (locking) return;
    setLocking(true);
    const audio = audioRef.current;
    if (audio) {
      cancelFade();
      audio.pause();
    }
    try {
      await fetch("/api/auth/logout", { method: "POST", cache: "no-store" });
    } finally {
      router.replace("/unlock");
      router.refresh();
    }
  };

  if (tracks.length === 0) {
    return (
      <div
        ref={controlsRef}
        className={styles.controls}
        role="region"
        aria-label="Private storybook controls"
      >
        <button
          type="button"
          className={styles.button}
          onClick={handleLock}
          disabled={locking}
          aria-label="Lock private storybook"
          title="Lock storybook"
        >
          <svg viewBox="0 0 18 18" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="8" width="10" height="7.2" rx="1.6" />
            <path d="M6.2 8V5.8a2.8 2.8 0 0 1 5.6 0V8" />
          </svg>
        </button>
      </div>
    );
  }

  const currentTrack = tracks[trackIndex] ?? tracks[0];
  const activeSound = isPlaying && !isMuted;

  return (
    <>
      <audio
        ref={audioRef}
        className={styles.audio}
        preload="metadata"
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      />
      <div
        ref={controlsRef}
        className={styles.controls}
        data-playing={activeSound ? "" : undefined}
        data-awaiting={awaitingGesture && !isPlaying ? "" : undefined}
        role="region"
        aria-label="Background music controls"
        title={`Now playing (${trackIndex + 1}/${tracks.length}): ${currentTrack.title}`}
      >
        <button
          type="button"
          className={awaitingGesture && !isPlaying ? `${styles.button} ${styles.promptButton}` : styles.button}
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
              <rect x="3.2" y="2.5" width="3.1" height="11" rx="1" />
              <rect x="9.7" y="2.5" width="3.1" height="11" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
              <path d="M4.2 2.6a.9.9 0 0 1 1.35-.77l8.2 5.4a.9.9 0 0 1 0 1.54l-8.2 5.4a.9.9 0 0 1-1.35-.77V2.6Z" />
            </svg>
          )}
          {awaitingGesture && !isPlaying && (
            <span className={styles.promptLabel}>Begin Music</span>
          )}
        </button>

        <span className={styles.bars} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <button
          type="button"
          className={styles.button}
          onClick={handleToggleMute}
          aria-label={isMuted ? "Turn background music sound on" : "Mute background music"}
          aria-pressed={isMuted}
        >
          {isMuted ? (
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2.5 7v4h3.2L10 14.3V3.7L5.7 7H2.5Z" fill="currentColor" stroke="none" />
              <path d="m12.5 6.8 3.6 3.6m0-3.6-3.6 3.6" />
            </svg>
          ) : (
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2.5 7v4h3.2L10 14.3V3.7L5.7 7H2.5Z" fill="currentColor" stroke="none" />
              <path d="M12.6 6.2a4 4 0 0 1 0 5.6" />
              <path d="M14.7 4.2a6.8 6.8 0 0 1 0 9.6" opacity=".72" />
            </svg>
          )}
        </button>

        <span className={styles.divider} aria-hidden="true" />

        <button
          type="button"
          className={styles.button}
          onClick={handleLock}
          disabled={locking}
          aria-label="Lock private storybook"
          title="Lock storybook"
        >
          <svg viewBox="0 0 18 18" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="8" width="10" height="7.2" rx="1.6" />
            <path d="M6.2 8V5.8a2.8 2.8 0 0 1 5.6 0V8" />
          </svg>
        </button>
      </div>
    </>
  );
}
