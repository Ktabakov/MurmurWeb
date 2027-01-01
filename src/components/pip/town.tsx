"use client";

import { useEffect, useRef } from "react";
import type { Course } from "./texts";
import css from "./pip.module.css";

/** Pip starts here, before the first walk. */
const START = 0.1;
const MIDDLE = 0.5;

/**
 * The idea of the app in one picture: the town is a pale drawing, and where Pip has been it is printed in colour.
 * An ordinary slider lies over Pip, so it works with a finger, a mouse and the arrow keys.
 */
export function Town({ course, hint, label }: { course: Course; hint: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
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

  function pull(percent: number) {
    moved.current = true;
    box.current?.setAttribute("data-moved", "");
    go(percent / 100);
  }

  useEffect(() => {
    const set = (t: number) => {
      go(t);
      if (slider.current) slider.current.value = String(t * 100);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(MIDDLE);
      return;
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
    return () => cancelAnimationFrame(frame);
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
        onInput={(e) => pull(Number(e.currentTarget.value))}
        onKeyDown={(e) => {
          const way = { ArrowRight: 4, ArrowUp: 4, ArrowLeft: -4, ArrowDown: -4 }[e.key];
          if (!way) return;
          e.preventDefault();
          const at = Math.min(100, Math.max(0, Math.round(Number(e.currentTarget.value)) + way));
          e.currentTarget.value = String(at);
          pull(at);
        }}
      />
      <div className={css.walker} aria-hidden>
        <span className={css.hint}>{hint}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pip/pip-wave.webp?v=13" alt="" width={1056} height={1008} fetchPriority="high" className={css.waving} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pip/pip-cheer.webp?v=13" alt="" width={1056} height={1008} className={css.cheering} />
      </div>
    </div>
  );
}
