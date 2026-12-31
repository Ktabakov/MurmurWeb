"use client";

import { useEffect, useState } from "react";
import type { Course } from "./texts";
import css from "./pip.module.css";

const FOLDER: Record<Course, string> = { de: "de-from-bg", bg: "bg-from-de" };

/** One voice at a time on the whole page: a new recording stops the one before. */
let hush: (() => void) | null = null;

function useVoice(course: Course) {
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => () => hush?.(), []);
  function play(name: string) {
    hush?.();
    const a = new Audio(`/pip/audio/${FOLDER[course]}-${name}.m4a`);
    let over = false;
    const end = () => {
      if (over) return;
      over = true;
      if (hush === end) hush = null;
      a.pause();
      setPlaying((p) => (p === name ? null : p));
    };
    hush = end;
    a.onended = end;
    a.onerror = end;
    setPlaying(name);
    a.play().catch(end);
  }
  return { playing, play };
}

export function Speaker() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={css.speaker}>
      <path d="M3 9.2v5.6h3.6l5 4V5.2l-5 4z" fill="currentColor" />
      <path d="M15 8.6a4.8 4.8 0 0 1 0 6.8M17.7 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

/** The word stamps of the app. Touch one and hear the word, in the voice of the course. */
export function Stamps({ course, hear, list }: { course: Course; hear: string; list: [string, string, string][] }) {
  const { playing, play } = useVoice(course);
  return (
    <ul className={css.stamps}>
      {list.map(([stamp, word, meaning]) => (
        <li key={stamp}>
          <button type="button" onClick={() => play(stamp)} data-on={playing === stamp || undefined} aria-label={`${hear}: ${word}, ${meaning}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/pip/stamps/${stamp}.webp`} alt="" width={360} height={360} loading="lazy" decoding="async" />
            <b lang={course}>{word}</b>
            <span>{meaning}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** The sentence from the picture next to it, as a speech bubble that speaks. */
export function Sentence({ course, hear, sentence, meaning }: { course: Course; hear: string; sentence: string; meaning: string }) {
  const { playing, play } = useVoice(course);
  return (
    <button type="button" className={css.bubble} onClick={() => play("say")} data-on={playing === "say" || undefined} aria-label={`${hear}: ${sentence}`}>
      <Speaker />
      <span>
        <b lang={course}>{sentence}</b>
        <span>{meaning}</span>
      </span>
    </button>
  );
}
