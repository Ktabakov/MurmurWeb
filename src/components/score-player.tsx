"use client";

import { clsx } from "clsx";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HERO_LOOP_SECONDS, SyncedSoundtrack } from "@/components/score-hero-audio";
import {
  COMPOSE_MS,
  HERO_DEFAULT_TRACK,
  HERO_SOUNDTRACK_FILES,
  HERO_TRACKS,
  type HeroTrackId,
} from "@/components/score-hero-config";

export type PlayerStatus = "idle" | "loading" | "playing";
/** Fired on window when the hero starts: the page's <audio> samples stop. */
export const SCORE_START_EVENT = "murmur:score-start";
/** initial: nothing composed yet · composing: the fake-free "Composing…" wait · composed: tracks switch at once. */
export type ComposePhase = "initial" | "composing" | "composed";

const EQ_BARS = 4;
const IDLE_EQ = [0.55, 0.9, 0.7, 0.45];
export const LOOP_LABEL = formatTime(HERO_LOOP_SECONDS);

function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function trackById(id: HeroTrackId) {
  return HERO_TRACKS.find((t) => t.id === id) ?? HERO_TRACKS[0];
}

// Server snapshot is "no preference"; the client re-renders with the real value after hydration.
export const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  );
}

/**
 * The hero's Score player: a muted looping <video> (not for reduced motion / Data Saver) + the shared
 * audio engine + UI state. A tap adds the sound, in sync with the clip.
 */
export function useScorePlayer() {
  const reduced = usePrefersReducedMotion();
  const reducedRef = useRef(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const engineRef = useRef<SyncedSoundtrack | null>(null);
  const preloadedRef = useRef(false);
  const timeRef = useRef<HTMLSpanElement | null>(null);
  // Progress and equalizer bars register themselves.
  const progressEls = useRef(new Set<HTMLElement>());
  const eqEls = useRef(new Set<HTMLElement>());

  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [selected, setSelected] = useState<HeroTrackId>(HERO_DEFAULT_TRACK);
  const [loadingId, setLoadingId] = useState<HeroTrackId | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [phase, setPhase] = useState<ComposePhase>("initial");
  const [failed, setFailed] = useState(false);
  // True when the minimum compose time has passed but the audio is still loading.
  const [composeSlow, setComposeSlow] = useState(false);
  const composedRef = useRef(false);
  const composeToken = useRef(0);
  const composeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousSelected = useRef<HeroTrackId>(HERO_DEFAULT_TRACK);

  const videoClockAllowed = useCallback(() => !reducedRef.current, []);

  const markStopped = useCallback(() => {
    setStatus("idle");
    setLoadingId(null);
  }, []);

  /** Callback ref for a progress-bar fill (scaled 0..1 along x). */
  const progressBar = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const set = progressEls.current;
    set.add(el);
    return () => {
      set.delete(el);
    };
  }, []);

  /** Callback ref for one equalizer bar; its data-bar attribute picks the band. */
  const eqBar = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const set = eqEls.current;
    set.add(el);
    return () => {
      set.delete(el);
    };
  }, []);

  const getEngine = useCallback(() => {
    if (!engineRef.current) {
      engineRef.current = new SyncedSoundtrack({
        files: HERO_SOUNDTRACK_FILES,
        getVideo: () => videoRef.current,
        videoClockAllowed,
        onInterrupted: markStopped,
      });
    }
    return engineRef.current;
  }, [markStopped, videoClockAllowed]);

  const stop = useCallback(
    (announce = true) => {
      engineRef.current?.stop();
      markStopped();
      if (announce) setAnnouncement("Soundtrack stopped.");
    },
    [markStopped]
  );

  /** Inside a tap: unlock audio (iOS) and make sure the muted clip runs (Low Power Mode / Data Saver may have blocked it). */
  const unlockInTap = useCallback(() => {
    const engine = getEngine();
    engine.unlock(); // synchronous, inside the tap
    setFailed(false);
    window.dispatchEvent(new Event(SCORE_START_EVENT));
    const video = videoRef.current;
    if (video && video.paused && videoClockAllowed()) {
      video.muted = true;
      video.play().catch(() => {});
    }
    return engine;
  }, [getEngine, videoClockAllowed]);

  /** Invalidate a running compose (timer + pending continuation). */
  const dropCompose = useCallback(() => {
    composeToken.current++;
    if (composeTimer.current) clearTimeout(composeTimer.current);
    composeTimer.current = null;
    setComposeSlow(false);
  }, []);

  const play = useCallback(
    (id: HeroTrackId) => {
      const engine = unlockInTap();
      setSelected(id);
      setLoadingId(id);
      setStatus((s) => (s === "playing" ? "playing" : "loading"));
      engine
        .play(id)
        .then((started) => {
          if (!started) return;
          setLoadingId(null);
          setStatus("playing");
          const track = trackById(id);
          setAnnouncement(`Now playing: ${track.name}, ${track.kind}.`);
          if (!preloadedRef.current) {
            preloadedRef.current = true;
            void engine.preload(HERO_TRACKS.map((t) => t.id).filter((t) => t !== id));
          }
        })
        .catch(() => {
          setLoadingId(null);
          setStatus(engine.isPlaying ? "playing" : "idle");
          setFailed(true);
          setAnnouncement("The soundtrack could not be loaded. Please try again.");
        });
    },
    [unlockInTap]
  );

  /**
   * "Compose score": a short composing state (COMPOSE_MS minimum, longer only while the
   * audio is still loading), then the soundtrack starts in sync with the clip.
   * Taking longer than COMPOSE_MS only ever happens because the file is really still downloading.
   */
  const compose = useCallback(
    (id: HeroTrackId) => {
      const engine = unlockInTap();
      dropCompose();
      const token = composeToken.current;
      previousSelected.current = selected;
      engine.stop(); // silence while composing (compose again) ...
      engine.unlock(); // ... but keep the audio context running: the next start is not inside a tap
      setSelected(id);
      setLoadingId(null);
      setStatus("idle");
      setPhase("composing");
      setAnnouncement("Composing…");

      let loaded = false;
      const load = engine.load(id).then(() => {
        loaded = true;
      });
      const wait = new Promise<void>((resolve) => {
        composeTimer.current = setTimeout(resolve, COMPOSE_MS);
      });
      void wait.then(() => {
        if (token === composeToken.current && !loaded) setComposeSlow(true);
      });

      Promise.all([load, wait])
        .then(() => (token === composeToken.current ? engine.play(id) : false))
        .then((started) => {
          if (!started || token !== composeToken.current) return;
          composeTimer.current = null;
          composedRef.current = true;
          setComposeSlow(false);
          setPhase("composed");
          setStatus("playing");
          const track = trackById(id);
          setAnnouncement(`Now playing: ${track.name}, ${track.kind}.`);
          if (!preloadedRef.current) {
            preloadedRef.current = true;
            void engine.preload(HERO_TRACKS.map((t) => t.id).filter((t) => t !== id));
          }
        })
        .catch(() => {
          if (token !== composeToken.current) return;
          dropCompose();
          setSelected(previousSelected.current);
          setPhase(composedRef.current ? "composed" : "initial");
          setFailed(true);
          setAnnouncement("The soundtrack could not be loaded. Please try again.");
        });
    },
    [dropCompose, selected, unlockInTap]
  );

  /** A second tap while composing. */
  const cancelCompose = useCallback(() => {
    dropCompose();
    engineRef.current?.stop();
    setSelected(previousSelected.current);
    setPhase(composedRef.current ? "composed" : "initial");
    setAnnouncement("Composing cancelled.");
  }, [dropCompose]);

  /** The main button: Compose score → (cancel while composing) → Play / Stop. */
  const primary = useCallback(() => {
    if (phase === "initial") compose(HERO_DEFAULT_TRACK);
    else if (phase === "composing") cancelCompose();
    else if (status === "idle") play(selected);
    else stop();
  }, [cancelCompose, compose, phase, play, selected, status, stop]);

  const pick = useCallback(
    (id: HeroTrackId) => {
      if (phase === "initial") compose(id);
      else if (phase === "composing") {
        if (id === selected) return cancelCompose();
        // Picking another score while composing: skip the wait, no fake delay.
        dropCompose();
        setPhase("composed");
        play(id);
      } else if (status === "playing" && selected === id && !loadingId) stop();
      else play(id);
    },
    [cancelCompose, compose, dropCompose, loadingId, phase, play, selected, status, stop]
  );

  // Ambient: start the muted loop (not for reduced motion or Data Saver: the poster stays a still).
  useEffect(() => {
    // Read the query directly: during hydration `reduced` is still the server value (false).
    reducedRef.current = window.matchMedia(REDUCED_QUERY).matches;
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedRef.current || saveData) {
      video.pause();
      return;
    }
    video.preload = "auto";
    video.play().catch(() => {});
  }, [reduced]);

  // Visible: keep the progress bar + level bars moving; offscreen and silent: pause the ambient loop.
  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;
    let raf = 0;
    let shownSecond = -1;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const engine = engineRef.current;
      const pos = engine?.position ?? video.currentTime;
      const progress = `scaleX(${Math.min(1, pos / HERO_LOOP_SECONDS).toFixed(4)})`;
      progressEls.current.forEach((el) => {
        el.style.transform = progress;
      });
      const whole = Math.floor(pos);
      if (whole !== shownSecond && timeRef.current) {
        shownSecond = whole;
        timeRef.current.textContent = formatTime(whole);
      }
      const freq = reducedRef.current ? null : engine?.levels() ?? null;
      eqEls.current.forEach((el) => {
        const i = Number(el.dataset.bar) || 0;
        const level = freq ? Math.min(1, (freq[2 + i * 7] / 255) * 1.2) : IDLE_EQ[i % IDLE_EQ.length];
        el.style.transform = `scaleY(${(0.15 + level * 0.85).toFixed(3)})`;
      });
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        raf = requestAnimationFrame(frame);
        if (video.paused && video.preload === "auto" && !reducedRef.current) {
          video.play().catch(() => {});
        }
      } else if (!engineRef.current?.isPlaying) {
        video.pause();
      }
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // A plain <audio> player elsewhere on the page started: hand the speakers over.
  useEffect(() => {
    const onPlay = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLAudioElement)) return;
      if (phase === "composing") cancelCompose();
      else if (engineRef.current?.isPlaying || status === "loading") stop(false);
    };
    document.addEventListener("play", onPlay, true);
    return () => document.removeEventListener("play", onPlay, true);
  }, [cancelCompose, phase, status, stop]);

  useEffect(
    () => () => {
      composeToken.current++;
      if (composeTimer.current) clearTimeout(composeTimer.current);
      engineRef.current?.dispose();
      engineRef.current = null;
    },
    []
  );

  return {
    reduced,
    rootRef,
    videoRef,
    timeRef,
    progressBar,
    eqBar,
    status,
    selected,
    loadingId,
    announcement,
    phase,
    failed,
    composeSlow,
    primary,
    pick,
  };
}

export type ScorePlayer = Omit<ReturnType<typeof useScorePlayer>, "rootRef" | "videoRef">;

// ---- UI ------------------------------------------------------------------------------------------

export function PlayGlyph({ on, className }: { on: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      {on ? (
        <>
          <rect x="6" y="4.5" width="4.2" height="15" rx="1.4" />
          <rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" />
        </>
      ) : (
        <path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9L20 12.900a1 1 0 0 0 0-1.800L9.600 4.300C8.900 3.900 8 4.400 8 5.200Z" />
      )}
    </svg>
  );
}

function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx("block rounded-full border-2 border-current/30 border-t-current animate-spin motion-reduce:animate-none", className)}
    />
  );
}

/** What the clip is playing: one big play button, the score's name and where it is. */
export function ScoreBar({ player, className }: { player: ScorePlayer; className?: string }) {
  const { phase, composeSlow, status, selected, failed, primary, progressBar, timeRef } = player;
  const track = trackById(selected);
  const composing = phase === "composing";
  const busy = composing || status === "loading";
  const on = busy || status === "playing";
  const fresh = phase === "initial";

  const title = failed ? "The music didn\u2019t load" : fresh ? "Hear this clip with music" : composing ? "Composing\u2026" : track.name;
  const line = failed
    ? "Tap to try again."
    : composing
      ? composeSlow
        ? "Still loading. Tap to cancel."
        : track.name
      : fresh
        ? "Murmur wrote it for this lake."
        : track.detail;

  return (
    <div data-perf="panel" className={className}>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={primary}
          aria-busy={busy || undefined}
          aria-label={on ? (composing ? "Cancel composing" : `Stop ${track.name}`) : `Play ${track.name}, the score Murmur wrote for this clip`}
          className="home-murmur-play"
        >
          {busy ? <Spinner className="h-5 w-5" /> : <PlayGlyph on={on} className="h-6 w-6" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold leading-tight text-white">{title}</p>
          <p className="mt-0.5 truncate text-sm text-murmur-text-2">{line}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3 text-sm tabular-nums text-murmur-text-2" aria-hidden="true">
        <span ref={timeRef}>0:00</span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
          <span ref={progressBar} className="block h-full origin-left bg-lilac" style={{ transform: "scaleX(0)" }} />
        </span>
        <span>{LOOP_LABEL}</span>
      </div>
    </div>
  );
}

/** Four scores Murmur wrote for the same clip. Each row plays; the clip keeps running underneath. */
export function ScoreList({ player, className }: { player: ScorePlayer; className?: string }) {
  const { phase, status, selected, loadingId, pick, eqBar } = player;
  return (
    <div className={className}>
      <ul aria-label="Four scores for this clip">
        {HERO_TRACKS.map((track) => {
          const isSelected = selected === track.id;
          const busy = loadingId === track.id || (phase === "composing" && isSelected);
          const on = isSelected && (busy || status === "playing");
          return (
            <li key={track.id} className="border-t border-white/10">
              <button
                type="button"
                aria-pressed={on}
                aria-busy={busy || undefined}
                onClick={() => pick(track.id)}
                className="mm-score-row"
                data-on={on || undefined}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center" style={{ color: on ? track.accent : undefined }}>
                  {busy ? (
                    <Spinner className="h-4 w-4" />
                  ) : on ? (
                    <Equalizer barRef={eqBar} className="h-4" />
                  ) : (
                    <PlayGlyph on={false} className="h-5 w-5" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold leading-tight text-white">{track.name}</span>
                  <span className="mt-0.5 block truncate text-sm text-murmur-text-2">{track.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Equalizer({ barRef, className }: { barRef: (el: HTMLElement | null) => void; className?: string }) {
  return (
    <span aria-hidden="true" className={clsx("flex items-center gap-[3px]", className)}>
      {Array.from({ length: EQ_BARS }, (_, i) => (
        <span key={i} ref={barRef} data-bar={i} className="hero-level-bar h-full w-[3px] rounded-full bg-current" />
      ))}
    </span>
  );
}
