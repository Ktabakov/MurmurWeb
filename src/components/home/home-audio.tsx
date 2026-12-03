"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { NightAudioProvider, useNightAudio } from "@/components/sloomo/night-audio";
import { Pip } from "@/components/sloomo/pip";

/**
 * The home page's listening room: one real sound from each app, one at a time.
 * Murmur and Lala play through one <audio> element (fetched only on the first tap); Sloomo uses the Sloomo
 * page's own night mix (rain + fireplace, Web Audio loops). Starting one stops the others.
 */

export type TrackId = "murmur" | "lala" | "sloomo";
type FileTrack = Exclude<TrackId, "sloomo">;
export type PlayState = "idle" | "loading" | "playing" | "error";

const FILES: Record<FileTrack, string> = {
  murmur: "/media/hero/lake-italian-golden-hour-s1.m4a",
  lala: "/lala/examples/cat-en.m4a",
};

type HomeAudio = {
  /** State of one track. */
  stateOf: (id: TrackId) => PlayState;
  toggle: (id: TrackId) => void;
  /** 0–1 position of the file track that is playing (Murmur or Lala). */
  progress: number;
  /** The <audio> element's clock, for the Murmur clip to follow. */
  audioTime: () => number;
};

const Ctx = createContext<HomeAudio | null>(null);

function FileAudio({ children }: { children: React.ReactNode }) {
  const night = useNightAudio();
  const audio = useRef<HTMLAudioElement | null>(null);
  const [current, setCurrent] = useState<FileTrack | null>(null);
  const [state, setState] = useState<PlayState>("idle");
  const [progress, setProgress] = useState(0);

  const stopFile = useCallback(() => {
    audio.current?.pause();
    setState("idle");
    setCurrent(null);
    setProgress(0);
  }, []);

  const toggle = useCallback(
    (id: TrackId) => {
      const n = night;
      if (id === "sloomo") {
        if (n.state === "idle" || n.state === "error") stopFile();
        n.toggle();
        return;
      }
      if (current === id && (state === "playing" || state === "loading")) return stopFile();
      if (n.state === "playing" || n.state === "loading") n.toggle(); // the night mix stops

      let a = audio.current;
      if (!a) {
        a = new Audio();
        a.preload = "auto";
        audio.current = a;
      }
      const el = a;
      el.onplaying = () => setState("playing");
      el.onwaiting = () => setState("loading");
      el.ontimeupdate = () => setProgress(el.duration ? el.currentTime / el.duration : 0);
      el.onended = () => {
        setState("idle");
        setCurrent(null);
        setProgress(0);
      };
      el.onerror = () => setState("error");
      if (!el.src.endsWith(FILES[id])) el.src = FILES[id];
      el.currentTime = 0;
      setCurrent(id);
      setState("loading");
      setProgress(0);
      el.play().catch(() => setState("error"));
    },
    [current, state, stopFile, night]
  );

  // The night mix started from somewhere else: the file track gives way.
  useEffect(() => {
    if ((night.state === "loading" || night.state === "playing") && current) stopFile();
  }, [night.state, current, stopFile]);

  // Hiding the page on a phone stops the sound, like the Sloomo page does.
  useEffect(() => {
    const onHide = () => document.visibilityState === "hidden" && stopFile();
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      audio.current?.pause();
    };
  }, [stopFile]);

  const stateOf = useCallback(
    (id: TrackId): PlayState => (id === "sloomo" ? night.state : current === id ? state : "idle"),
    [night.state, current, state]
  );
  const audioTime = useCallback(() => audio.current?.currentTime ?? 0, []);

  const value = useMemo(() => ({ stateOf, toggle, progress, audioTime }), [stateOf, toggle, progress, audioTime]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function HomeAudioProvider({ children }: { children: React.ReactNode }) {
  return (
    <NightAudioProvider>
      <FileAudio>{children}</FileAudio>
    </NightAudioProvider>
  );
}

export function useHomeAudio(): HomeAudio {
  const v = useContext(Ctx);
  if (!v) throw new Error("useHomeAudio outside HomeAudioProvider");
  return v;
}

export function PlayGlyph({ on, className }: { on: boolean; className?: string }) {
  return on ? (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="6" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor" />
      <rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8a1 1 0 0 0 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2Z" fill="currentColor" />
    </svg>
  );
}

const isOn = (s: PlayState) => s === "playing" || s === "loading";

/* ── Hero tracklist ─────────────────────────────────────────────────────── */

const TRACKS: { id: TrackId; icon: string; title: string; by: string; length: string; href: string }[] = [
  {
    id: "murmur",
    icon: "/icon-192.png",
    title: "Italian Golden Hour",
    by: "Murmur wrote it for a lake clip",
    length: "0:15",
    href: "#murmur",
  },
  {
    id: "lala",
    icon: "/lala/icon.webp",
    title: "Luna, 5 AM",
    by: "Lala sings about a cat who wakes you up",
    length: "0:53",
    href: "#lala",
  },
  {
    id: "sloomo",
    icon: "/sloomo/icon.webp",
    title: "Rain and fireplace",
    by: "Sloomo’s free night mix",
    length: "loops",
    href: "#sloomo",
  },
];

export function Tracklist() {
  const { stateOf, toggle } = useHomeAudio();
  return (
    <ol className="home-tracklist" aria-label="One sound from each app">
      {TRACKS.map((t) => {
        const s = stateOf(t.id);
        const on = isOn(s);
        return (
          <li key={t.id} className="home-track" data-on={on || undefined}>
            <button
              type="button"
              onClick={() => toggle(t.id)}
              aria-pressed={on}
              aria-label={`${on ? "Stop" : "Play"} ${t.title}: ${t.by}`}
              className="home-track-btn"
            >
              <span className="home-track-disc">
                <PlayGlyph on={on} className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-lg font-semibold leading-tight">{t.title}</span>
                <span className="mt-1 flex items-start gap-2 text-[0.95rem] leading-snug text-st-muted">
                  <img src={t.icon} alt="" width={20} height={20} className="mt-px h-5 w-5 shrink-0 rounded-[28%]" />
                  <span>{s === "error" ? "Didn’t load. Tap to try again." : s === "loading" ? "Loading…" : t.by}</span>
                </span>
              </span>
              <span className="shrink-0 self-start pt-1 text-sm tabular-nums text-st-muted">{t.length}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/* ── Murmur: the lake clip plays along with the score Murmur wrote for it ─ */

export function MurmurClip() {
  const { stateOf, toggle, progress, audioTime } = useHomeAudio();
  const video = useRef<HTMLVideoElement>(null);
  const s = stateOf("murmur");
  const on = isOn(s);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (s === "playing") {
      v.currentTime = audioTime();
      v.play().catch(() => {});
    } else if (!on) {
      v.pause();
      v.currentTime = 0;
    }
  }, [s, on, audioTime]);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#110d1e] ring-1 ring-white/10">
        <video
          ref={video}
          className="h-full w-full object-cover"
          poster="/media/hero/lake-poster.webp"
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/media/hero/lake.webm" type="video/webm" />
          <source src="/media/hero/lake.mp4" type="video/mp4" />
        </video>
      </div>
      <figcaption className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={() => toggle("murmur")}
          aria-pressed={on}
          aria-label={on ? "Stop Italian Golden Hour" : "Play Italian Golden Hour, the score Murmur wrote for this clip"}
          className="home-murmur-play"
        >
          <PlayGlyph on={on} className="h-6 w-6" />
        </button>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-white">Italian Golden Hour</span>
          <span className="block text-sm text-murmur-text-2">
            {s === "error" ? "The music didn’t load. Tap play to try again." : "Murmur’s score for this clip. Clarinet, nylon guitar."}
          </span>
          <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <span
              className="block h-full origin-left rounded-full bg-lilac"
              style={{ transform: `scaleX(${s === "playing" ? progress : 0})` }}
            />
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/* ── Lala: play button on the song sheet ───────────────────────────────── */

export function LalaPlay() {
  const { stateOf, toggle, progress } = useHomeAudio();
  const s = stateOf("lala");
  const on = isOn(s);
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => toggle("lala")}
        aria-pressed={on}
        aria-label={on ? "Stop Luna, 5 AM" : "Play Luna, 5 AM, a song Lala wrote and sang"}
        className="home-lala-play"
      >
        <PlayGlyph on={on} className="h-6 w-6" />
      </button>
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-sr-ink-soft">
          {s === "error" ? "The song didn’t load. Tap play to try again." : "Pop · female voice · English · 0:53"}
        </span>
        <span className="mt-2 block h-1 overflow-hidden rounded-full bg-sr-ink/10" aria-hidden="true">
          <span
            className="block h-full origin-left rounded-full bg-sr-verm"
            style={{ transform: `scaleX(${s === "playing" ? progress : 0})` }}
          />
        </span>
      </span>
    </div>
  );
}

/* ── Sloomo: Pip yawns; the moon plays tonight's mix and Pip falls asleep ─ */

export function SloomoNight() {
  const { stateOf, toggle } = useHomeAudio();
  const s = stateOf("sloomo");
  const asleep = isOn(s);
  const [hasSlept, setHasSlept] = useState(false);
  if (asleep && !hasSlept) setHasSlept(true);
  const pose = asleep
    ? { intro: "liedown" as const, mood: "sleeping" as const }
    : hasSlept
      ? { intro: "wakeup" as const, mood: "sleepy" as const }
      : { mood: "sleepy" as const };

  const caption =
    s === "loading"
      ? "Pip is fetching the rain…"
      : s === "playing"
        ? "Rain and fireplace. Tap the moon to stop."
        : s === "error"
          ? "The sounds didn’t load. Tap the moon to try again."
          : "Tap the moon to hear tonight’s mix.";

  return (
    <div className="flex flex-col items-center text-center">
      <Pip
        key={`${pose.intro ?? ""}-${pose.mood}`}
        mood={pose.mood}
        intro={pose.intro}
        label={asleep ? "Pip asleep on his pillow" : "Pip in his nightcap, yawning"}
        className="aspect-square w-[min(72vw,320px)]"
      />
      <button
        type="button"
        onClick={() => toggle("sloomo")}
        aria-pressed={asleep}
        aria-label={asleep ? "Stop tonight's mix" : "Play tonight's mix: rain and fireplace"}
        className="home-moon -mt-3"
      >
        <span className={s === "loading" ? "animate-pulse" : undefined}>
          <PlayGlyph on={asleep} className="h-9 w-9" />
        </span>
      </button>
      <p className="mt-4 min-h-[1.75rem] text-base font-semibold text-sl-soft" aria-live="polite">
        {caption}
      </p>
    </div>
  );
}
