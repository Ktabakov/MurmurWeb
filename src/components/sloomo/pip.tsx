"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

/**
 * Pip, alive: the app's own Lottie moods (public/sloomo/pip, the same files the iOS app plays, in his starry pyjamas:
 * scripts/sloomo-pip.mjs).
 * `mood` loops; with `intro`, the intro plays once first (lie down → sleeping, wake up → waving).
 * Paused while off screen. With Reduce Motion, Pip holds still on the mood's first frame.
 */

export type PipMood = "sleepy" | "liedown" | "sleeping" | "wakeup" | "waving";

type Lottie = typeof import("lottie-web/build/player/lottie_svg").default;
let lottiePromise: Promise<Lottie> | null = null;
const loadLottie = () => (lottiePromise ??= import("lottie-web/build/player/lottie_svg").then((m) => m.default));

const jsonCache = new Map<PipMood, Promise<unknown>>();
const loadMood = (m: PipMood) => {
  let p = jsonCache.get(m);
  if (!p) {
    p = fetch(`/sloomo/pip/${m}.json`).then((r) => r.json());
    p.catch(() => jsonCache.delete(m));
    jsonCache.set(m, p);
  }
  return p;
};

export function Pip({
  mood,
  intro,
  label,
  className,
}: {
  mood: PipMood;
  intro?: PipMood;
  /** Spoken description; leave empty when the text next to Pip already says it. */
  label?: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let anim: AnimationItem | null = null;
    let cancelled = false;
    let visible = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const show = async (m: PipMood, loop: boolean, then?: () => void) => {
      const [lottie, data] = await Promise.all([loadLottie(), loadMood(m)]);
      if (cancelled) return;
      anim?.destroy();
      anim = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop,
        autoplay: !still && visible,
        animationData: data,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
      });
      if (still) anim.goToAndStop(0, true);
      else if (then) anim.addEventListener("complete", then);
    };

    if (intro && !still) void show(intro, false, () => void show(mood, true));
    else void show(mood, true);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!anim || still) return;
      if (visible) anim.play();
      else anim.pause();
    });
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      anim?.destroy();
    };
  }, [mood, intro]);

  return (
    <div
      ref={box}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
