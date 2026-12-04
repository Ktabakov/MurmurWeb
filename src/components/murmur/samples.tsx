"use client";

import { clsx } from "clsx";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { PlayGlyph, SCORE_START_EVENT } from "@/components/score-player";

/**
 * Every play button below the Murmur hero: one shared <audio> element, so only one thing sounds at a time.
 * The element sits in the DOM because the hero's player listens for its `play` event and gives way; when the
 * hero starts, it fires SCORE_START_EVENT and this one stops.
 */
type SampleState = "idle" | "loading" | "playing" | "error";
type Samples = {
  stateOf: (src: string) => SampleState;
  toggle: (src: string) => void;
  /** Callback ref for the playing sample's progress fill (scaled along x). */
  bar: (el: HTMLElement | null) => void;
};

const Ctx = createContext<Samples | null>(null);

export function SampleProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const fill = useRef<HTMLElement | null>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [state, setState] = useState<SampleState>("idle");

  const stop = useCallback(() => {
    audio.current?.pause();
    setCurrent(null);
    setState("idle");
  }, []);

  const toggle = useCallback(
    (src: string) => {
      const a = audio.current;
      if (!a) return;
      if (current === src && (state === "playing" || state === "loading")) return stop();
      a.src = src;
      setCurrent(src);
      setState("loading");
      a.play().catch((e: unknown) => {
        // AbortError: another sample (or the hero) took over before this one had loaded.
        if (!(e instanceof DOMException && e.name === "AbortError")) setState("error");
      });
    },
    [current, state, stop]
  );

  useEffect(() => {
    const onHide = () => document.visibilityState === "hidden" && stop();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener(SCORE_START_EVENT, stop);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener(SCORE_START_EVENT, stop);
    };
  }, [stop]);

  useEffect(() => {
    if (state !== "playing") return;
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const a = audio.current;
      if (a?.duration && fill.current) fill.current.style.transform = `scaleX(${(a.currentTime / a.duration).toFixed(4)})`;
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  const bar = useCallback((el: HTMLElement | null) => {
    fill.current = el;
  }, []);
  const stateOf = useCallback((src: string): SampleState => (current === src ? state : "idle"), [current, state]);
  const value = useMemo(() => ({ stateOf, toggle, bar }), [stateOf, toggle, bar]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <audio
        ref={audio}
        preload="none"
        onPlaying={() => setState("playing")}
        onWaiting={() => setState("loading")}
        onEnded={stop}
        className="hidden"
      />
    </Ctx.Provider>
  );
}

function useSample(src: string) {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSample outside SampleProvider");
  const state = ctx.stateOf(src);
  return { state, on: state === "playing" || state === "loading", toggle: () => ctx.toggle(src), bar: ctx.bar };
}

const FAILED = "Didn’t load. Tap to try again.";

/* ── Story Worlds: six names on lilac; the playing one colours the whole band ─ */

export type World = { name: string; line: string; src: string; accent: string };

export function WorldsBand({ worlds, intro, outro }: { worlds: World[]; intro: React.ReactNode; outro: React.ReactNode }) {
  const ctx = useContext(Ctx);
  const playing = worlds.find((w) => {
    const s = ctx?.stateOf(w.src);
    return s === "playing" || s === "loading";
  });
  return (
    <section
      id="story-worlds"
      aria-labelledby="worlds-title"
      className="mm-worlds scroll-mt-0"
      style={playing && { backgroundColor: playing.accent }}
    >
      <div className="page-shell py-20 sm:py-28">
        {intro}
        <ul className="mt-10 border-b-2 border-[#1d0f2b] sm:mt-14">
          {worlds.map((w) => (
            <WorldRow key={w.src} world={w} />
          ))}
        </ul>
        {outro}
      </div>
    </section>
  );
}

function WorldRow({ world }: { world: World }) {
  const { state, on, toggle, bar } = useSample(world.src);
  return (
    <li className="relative border-t-2 border-[#1d0f2b]">
      <button type="button" onClick={toggle} aria-pressed={on} className="mm-world" data-on={on || undefined}>
        <span className="mm-world-glyph">
          <PlayGlyph on={on} className="h-full w-full" />
        </span>
        <span className="mm-world-name">{world.name}</span>
        <span className="mm-world-line">{state === "error" ? FAILED : state === "loading" ? "Loading…" : world.line}</span>
      </button>
      {on && (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5">
          <span ref={bar} className="block h-full origin-left bg-[#1d0f2b]" style={{ transform: "scaleX(0)" }} />
        </span>
      )}
    </li>
  );
}

/* ── Presets: eight pads that light up in their app colour ──────────────── */

export type Pad = { label: string; color: string; src: string };

export function PresetPads({ pads }: { pads: Pad[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-4" aria-label="One sample from each style">
      {pads.map((p) => (
        <PadButton key={p.src} pad={p} />
      ))}
    </ul>
  );
}

function PadButton({ pad }: { pad: Pad }) {
  const { state, on, toggle } = useSample(pad.src);
  return (
    <li>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        className="mm-pad"
        style={{ "--pad": pad.color } as React.CSSProperties}
        data-on={on || undefined}
      >
        <PlayGlyph on={on} className="h-6 w-6" />
        <span>{state === "error" ? "Tap to try again" : pad.label}</span>
      </button>
    </li>
  );
}

/* ── Prompts: the words, and what Murmur made from them ─────────────────── */

export type Prompt = { text: string; src: string };

export function PromptList({ prompts }: { prompts: Prompt[] }) {
  return (
    <ul className="border-b border-white/15">
      {prompts.map((p) => (
        <PromptRow key={p.src} prompt={p} />
      ))}
    </ul>
  );
}

function PromptRow({ prompt }: { prompt: Prompt }) {
  const { state, on, toggle, bar } = useSample(prompt.src);
  return (
    <li className="relative border-t border-white/15">
      <button type="button" onClick={toggle} aria-pressed={on} className="mm-prompt" data-on={on || undefined}>
        <PlayGlyph on={on} className="mt-1 h-6 w-6 shrink-0 text-lilac" />
        <span>{state === "error" ? FAILED : prompt.text}</span>
      </button>
      {on && (
        <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5">
          <span ref={bar} className="block h-full origin-left bg-lilac" style={{ transform: "scaleX(0)" }} />
        </span>
      )}
    </li>
  );
}

/* ── The play button that is already in a screenshot ───────────────────── */

export function ScreenPlay({ src, label, className }: { src: string; label: string; className?: string }) {
  const { on, toggle } = useSample(src);
  return (
    <button type="button" onClick={toggle} aria-pressed={on} aria-label={`${on ? "Stop" : "Play"} ${label}`} className={clsx("mm-screen-play", className)} data-on={on || undefined}>
      <PlayGlyph on={on} className="h-1/2 w-1/2" />
    </button>
  );
}

/** The same sound as a text button, for people who do not guess that the phone plays. */
export function PlayLink({ src, children }: { src: string; children: React.ReactNode }) {
  const { state, on, toggle } = useSample(src);
  return (
    <button type="button" onClick={toggle} aria-pressed={on} className="mm-play-link">
      <PlayGlyph on={on} className="h-4 w-4" />
      {state === "error" ? FAILED : on ? "Stop" : children}
    </button>
  );
}
