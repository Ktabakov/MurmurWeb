"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Course, PipLang } from "./texts";
import css from "./pip.module.css";

/** Pip starts here, before the first walk. */
const START = 0.1;
const MIDDLE = 0.5;

const actions = {
  en: { sleep: "Tap sleepy Pip", travel: "Wish Pip a good trip" },
  de: { sleep: "Den müden Pip antippen", travel: "Pip eine gute Reise wünschen" },
  bg: { sleep: "Докосни сънливия Пип", travel: "Пожелай на Пип приятен път" },
};

function useReaction() {
  const count = useRef(0);
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!beat) return;
    const timer = window.setTimeout(() => setBeat(0), 1550);
    return () => window.clearTimeout(timer);
  }, [beat]);
  return { beat, react: () => setBeat(++count.current), stop: () => setBeat(0) };
}

/** The two still scenes keep their own timing. Only the art moves, never the hit target. */
export function PipAside({ scene, lang, course, children }: {
  scene: "sleep" | "travel"; lang: PipLang; course: Course; children: ReactNode;
}) {
  const { beat, react } = useReaction();
  const sleeping = scene === "sleep";
  return (
    <button type="button" className={sleeping ? css.sleeper : css.waiting}
      aria-label={actions[lang][scene]} data-pip={scene} onClick={react}>
      <span className={css.pose} key={beat} data-react={beat || undefined}>
        {children}
      </span>
      {beat > 0 && (sleeping ? (
        <span key={"zzz" + beat} className={css.dream} aria-hidden>
          <i>z</i><i>z</i><i>Z</i>
        </span>
      ) : (
        <span key={"trip" + beat} className={css.reply} lang={course} role="status">
          {course === "bg" ? "Приятен път!" : "Gute Reise!"}
        </span>
      ))}
    </button>
  );
}

/**
 * The idea of the app in one picture: the town is a pale drawing, and where Pip has been it is printed in colour.
 * An ordinary slider lies over Pip, so it works with a finger, a mouse and the arrow keys.
 */
export function Town({ course, hint, label }: { course: Course; hint: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const walker = useRef<HTMLDivElement>(null);
  const touch = useRef<{ id: number; x: number; y: number } | null>(null);
  const { beat, react, stop } = useReaction();
  const greeting = course === "bg" ? ["Здравей!", "Аз съм Пип!"] : ["Hallo!", "Ich bin Pip!"];
  const moved = useRef(false);
  const last = useRef({ t: START, way: 0, rest: 0 as ReturnType<typeof setTimeout> | 0 });

  function go(t: number) {
    const el = box.current;
    if (!el) return;
    const l = last.current;
    l.way += Math.abs(t - l.t) * 34;
    const lean = t === l.t ? 0 : t > l.t ? 1 : -1;
    l.t = t;
    el.style.setProperty("--t", t.toFixed(4));
    el.style.setProperty("--hop", Math.abs(Math.sin(l.way)).toFixed(3));
    el.style.setProperty("--lean", `${(lean * 3 + Math.sin(l.way) * 3).toFixed(2)}deg`);
    el.toggleAttribute("data-done", t > 0.985);
    if (l.rest) clearTimeout(l.rest);
    l.rest = setTimeout(() => {
      el.style.setProperty("--hop", "0");
      el.style.setProperty("--lean", "0deg");
    }, 90);
  }

  function greet() {
    moved.current = true;
    react();
  }

  function pull(percent: number) {
    if (beat) stop();
    moved.current = true;
    box.current?.setAttribute("data-moved", "");
    go(percent / 100);
  }

  useEffect(() => {
    const set = (t: number) => {
      go(t);
      if (slider.current) slider.current.value = String(t * 100);
    };
    const state = last.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(MIDDLE);
      return () => clearTimeout(state.rest);
    }
    // Pip walks to the middle once, to show what happens when somebody pulls.
    let frame = 0;
    const begin = performance.now() + 500;
    const step = (now: number) => {
      if (moved.current) return;
      const k = Math.min(1, Math.max(0, (now - begin) / 2600));
      const eased = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      if (k > 0) set(START + (MIDDLE - START) * eased);
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(state.rest);
    };
  }, []);

  return (
    <div ref={box} className={css.town} style={{ "--t": START } as React.CSSProperties}>
      <div className={css.land} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/pip/town-${course}-line.webp`} alt="" width={2400} height={960} fetchPriority="high" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/pip/town-${course}-color.webp`} alt="" width={2400} height={960} fetchPriority="high" className={css.printed} />
      </div>
      <input
        ref={slider}
        type="range"
        min={0}
        max={100}
        step="any"
        defaultValue={START * 100}
        aria-label={label}
        className={css.pull}
        data-pip="town"
        aria-keyshortcuts="Enter Space"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          touch.current = null;
          const r = walker.current?.getBoundingClientRect();
          if (!r || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top) return;
          // Pause the opening walk under the finger. The range still handles every drag.
          moved.current = true;
          touch.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          const t = touch.current;
          if (t?.id === e.pointerId && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 9) touch.current = null;
        }}
        onPointerCancel={() => { touch.current = null; }}
        onPointerUp={(e) => {
          const t = touch.current;
          touch.current = null;
          if (t?.id === e.pointerId && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 9) greet();
        }}
        onInput={(e) => pull(Number(e.currentTarget.value))}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!e.repeat) greet();
            return;
          }
          const way = { ArrowRight: 4, ArrowUp: 4, ArrowLeft: -4, ArrowDown: -4 }[e.key];
          if (!way) return;
          e.preventDefault();
          const at = Math.min(100, Math.max(0, Math.round(Number(e.currentTarget.value)) + way));
          e.currentTarget.value = String(at);
          pull(at);
        }}
      />
      <div ref={walker} className={css.walker} data-react={beat || undefined}>
        <span className={css.hint} aria-hidden>{hint}</span>
        {beat > 0 && (
          <span key={beat} className={css.reply} lang={course} role="status">
            {greeting[(beat - 1) % greeting.length]}
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pip/pip-wave.webp?v=13" alt="" width={1056} height={1008} fetchPriority="high" className={css.waving} />
        <span className={css.cheering} key={"wave" + beat}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pip/pip-cheer.webp?v=13" alt="" width={1056} height={1008} />
        </span>
      </div>
    </div>
  );
}
