"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Course, PipLang } from "./texts";
import css from "./pip.module.css";

const folders = { de: "de-from-bg", bg: "bg-from-de" };
const labels = {
  en: { hello: "Hear Pip in German", cafe: "Hear the coffee order", retry: "Couldn’t play the recording. Tap to try again." },
  de: { hello: "Pip auf Bulgarisch hören", cafe: "Bestellung anhören", retry: "Aufnahme nicht verfügbar. Zum Wiederholen tippen." },
  bg: { hello: "Чуй Пип на немски", cafe: "Чуй поръчката", retry: "Записът не тръгна. Докосни, за да опиташ пак." },
};

type Voice = {
  playing: string | null;
  play: (clip: string) => void;
  text: (typeof labels)[PipLang];
};
const Channel = createContext<Voice | null>(null);

export function Voices({ children, course, lang }: { children: ReactNode; course: Course; lang: PipLang }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const active = useRef<string | null>(null);

  useEffect(() => {
    const stop = () => {
      active.current = null;
      audio.current?.pause();
      setPlaying(null);
    };
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      audio.current?.pause();
      audio.current = null;
    };
  }, []);

  function play(clip: string) {
    // Reuse a single element so a tap can start playback immediately on iPhone.
    const a = audio.current ??= new Audio();
    a.onpause = a.onended = a.onerror = null;
    a.pause();
    setFailed(null);
    if (active.current === clip) {
      active.current = null;
      setPlaying(null);
      return;
    }
    active.current = clip;
    setPlaying(clip);
    const base = "/pip/audio/" + folders[course] + "-" + clip;
    function finish(error = false) {
      if (audio.current !== a || active.current !== clip) return;
      active.current = null;
      setPlaying(null);
      if (error) setFailed(clip);
    }
    function start(format: "m4a" | "mp3") {
      const current = () => audio.current === a && active.current === clip && a.onerror === fallback;
      function fallback() {
        if (!current()) return;
        if (format === "m4a") start("mp3");
        else finish(true);
      }
      a.onerror = fallback;
      a.onended = () => { if (a.ended) finish(); };
      a.onpause = () => { if (a.paused && !a.error) finish(); };
      a.src = base + "." + format;
      a.play().catch((e) => {
        if (!current() || e.name === "AbortError") return;
        if (e.name === "NotAllowedError") finish(true);
        else fallback();
      });
    }
    start(a.canPlayType("audio/mp4") ? "m4a" : "mp3");
  }

  return (
    <Channel.Provider value={{ playing, play, text: labels[lang] }}>
      {children}
      {failed && <button className={css.retry} onClick={() => play(failed)}><span role="alert">{labels[lang].retry}</span></button>}
    </Channel.Provider>
  );
}

function Speaker({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={css.speaker}>
      {active ? <path d="M5 5h14v14H5z" fill="currentColor" /> : <>
        <path d="M3 9.2v5.6h3.6l5 4V5.2l-5 4z" fill="currentColor" />
        <path d="M15 8.6a4.8 4.8 0 0 1 0 6.8M17.7 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </>}
    </svg>
  );
}

export function Sample({ clip }: { clip: "hello" | "cafe" }) {
  const { playing, play, text } = useContext(Channel)!;
  return (
    <button type="button" className={css.sample} onClick={() => play(clip)} aria-pressed={playing === clip} data-clip={clip}>
      <Speaker active={playing === clip} />{text[clip]}
    </button>
  );
}

export function Phone({ children, clip, label }: { children: ReactNode; clip: "say" | "cafe"; label: string }) {
  const { playing, play, text } = useContext(Channel)!;
  return (
    <button type="button" className={clip === "cafe" ? css.phoneBehind : css.phonePlay}
      onClick={() => play(clip)} data-clip={clip} aria-pressed={playing === clip}
      aria-label={clip === "cafe" ? text.cafe + ". " + label : label}>
      {children}
    </button>
  );
}

export function Stamps({ course, hear, list }: { course: Course; hear: string; list: [string, string, string][] }) {
  const { playing, play } = useContext(Channel)!;
  return (
    <ul className={css.stamps}>
      {list.map(([stamp, word, meaning]) => (
        <li key={stamp}>
          <button type="button" data-clip={stamp} onClick={() => play(stamp)} data-on={playing === stamp || undefined}
            aria-pressed={playing === stamp} aria-label={hear + ": " + word + ", " + meaning}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={"/pip/stamps/" + stamp + ".webp"} alt="" width={360} height={360} loading="lazy" decoding="async" />
            <b lang={course}><Speaker active={playing === stamp} />{word}</b>
            <span>{meaning}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Sentence({ course, hear, sentence, meaning }: { course: Course; hear: string; sentence: string; meaning: string }) {
  const { playing, play } = useContext(Channel)!;
  return (
    <button type="button" className={css.bubble} onClick={() => play("say")} data-on={playing === "say" || undefined}
      aria-pressed={playing === "say"} data-clip="say" aria-label={hear + ": " + sentence}>
      <Speaker active={playing === "say"} />
      <span>
        <b lang={course}>{sentence}</b>
        <span>{meaning}</span>
      </span>
    </button>
  );
}
