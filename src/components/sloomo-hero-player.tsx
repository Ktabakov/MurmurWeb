"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The Sloomo hero screenshot with a working play button: tapping the big yellow button in the
 * screenshot plays "tonight's mix" shown on screen (Rain 70% + Fireplace 45%), the app's own free
 * loops re-encoded at 64 kbps (public/sloomo/audio, ~1 MB each, fetched only on the first tap).
 *
 * Loops are played with Web Audio and an equal-power crossfade at each loop point, so there is no
 * gap even if a browser adds AAC padding. The mix fades out after 30 minutes, like the 30m timer
 * selected in the screenshot.
 */

const MIX = [
  { src: "/sloomo/audio/rain.m4a", volume: 0.7 },
  { src: "/sloomo/audio/fireplace.m4a", volume: 0.45 },
];
const CROSSFADE_S = 2;
const FADE_IN_S = 1.5;
const FADE_OUT_S = 0.8;
const SLEEP_TIMER_MS = 30 * 60 * 1000;

/** Where the play button sits in the 603×1311 screenshot, as fractions of the image. */
const BUTTON = { x: 302 / 603, y: 961 / 1311, disc: 168 / 603, ring: 204 / 603 };

type AudioSessionNavigator = Navigator & { audioSession?: { type: string } };

const bufferCache = new Map<string, Promise<AudioBuffer>>();

function loadBuffer(ctx: AudioContext, src: string): Promise<AudioBuffer> {
  let p = bufferCache.get(src);
  if (!p) {
    p = fetch(src)
      .then((r) => {
        if (!r.ok) throw new Error(`${src}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((data) => ctx.decodeAudioData(data));
    p.catch(() => bufferCache.delete(src));
    bufferCache.set(src, p);
  }
  return p;
}

const EQUAL_POWER_IN = Float32Array.from({ length: 64 }, (_, i) => Math.sin((i / 63) * (Math.PI / 2)));
const EQUAL_POWER_OUT = Float32Array.from({ length: 64 }, (_, i) => Math.cos((i / 63) * (Math.PI / 2)));

class LoopingMix {
  private ctx: AudioContext;
  private master: GainNode;
  private timers: number[] = [];
  private stopped = false;

  constructor() {
    const nav = navigator as AudioSessionNavigator;
    // Safari 17+: play even when the iPhone's silent switch is on.
    try {
      if (nav.audioSession) nav.audioSession.type = "playback";
    } catch {
      /* not supported */
    }
    // Created inside the tap handler so iOS lets it make sound.
    this.ctx = new AudioContext();
    void this.ctx.resume();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
  }

  async start(): Promise<void> {
    const buffers = await Promise.all(MIX.map((t) => loadBuffer(this.ctx, t.src)));
    if (this.stopped) return;
    const t0 = this.ctx.currentTime + 0.05;
    this.master.gain.setValueAtTime(0, t0);
    this.master.gain.linearRampToValueAtTime(1, t0 + FADE_IN_S);
    buffers.forEach((buffer, i) => {
      const trackGain = this.ctx.createGain();
      trackGain.gain.value = MIX[i].volume;
      trackGain.connect(this.master);
      this.playLoop(buffer, trackGain, t0, true);
    });
  }

  /** Plays one pass of the loop and schedules the next pass to crossfade in before it ends. */
  private playLoop(buffer: AudioBuffer, out: AudioNode, when: number, first: boolean) {
    if (this.stopped) return;
    const fade = Math.min(CROSSFADE_S, buffer.duration / 4);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const g = this.ctx.createGain();
    if (first) g.gain.setValueAtTime(1, when);
    else g.gain.setValueCurveAtTime(EQUAL_POWER_IN, when, fade);
    const end = when + buffer.duration;
    g.gain.setValueCurveAtTime(EQUAL_POWER_OUT, end - fade, fade);
    src.connect(g).connect(out);
    src.start(when);
    src.stop(end);
    src.onended = () => g.disconnect();

    const next = end - fade;
    const delayMs = Math.max(0, (next - this.ctx.currentTime - 3) * 1000);
    this.timers.push(window.setTimeout(() => this.playLoop(buffer, out, next, false), delayMs));
  }

  stop() {
    if (this.stopped) return;
    this.stopped = true;
    this.timers.forEach((t) => window.clearTimeout(t));
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + FADE_OUT_S);
    window.setTimeout(() => void this.ctx.close(), FADE_OUT_S * 1000 + 100);
  }
}

type State = "idle" | "loading" | "playing" | "error";

export function SloomoHeroPlayer({ src, alt, frameClassName }: { src: string; alt: string; frameClassName?: string }) {
  const [state, setState] = useState<State>("idle");
  const mixRef = useRef<LoopingMix | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    mixRef.current?.stop();
    mixRef.current = null;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    setState("idle");
  }, []);

  const toggle = useCallback(() => {
    if (mixRef.current) {
      stop();
      return;
    }
    let mix: LoopingMix;
    try {
      mix = new LoopingMix();
    } catch {
      setState("error");
      return;
    }
    mixRef.current = mix;
    setState("loading");
    mix.start().then(
      () => {
        if (mixRef.current !== mix) return;
        setState("playing");
        timerRef.current = window.setTimeout(stop, SLEEP_TIMER_MS);
      },
      () => {
        if (mixRef.current !== mix) return;
        mix.stop();
        mixRef.current = null;
        setState("error");
      }
    );
  }, [stop]);

  useEffect(() => () => {
    mixRef.current?.stop();
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const active = state === "loading" || state === "playing";

  return (
    <div>
      <div
        className={`relative overflow-hidden rounded-[2rem] border-[6px] sm:rounded-[2.4rem] sm:border-[7px] ${frameClassName ?? ""}`}
      >
        <img
          src={src}
          alt={alt}
          width={603}
          height={1311}
          loading="eager"
          decoding="async"
          className="block h-auto w-full rounded-[1.6rem] sm:rounded-[1.95rem]"
        />

        {/* Pulsing glow while the mix plays */}
        {state === "playing" && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-sl-moon/25 [animation-duration:2.4s]"
            style={{ left: `${BUTTON.x * 100}%`, top: `${BUTTON.y * 100}%`, width: `${BUTTON.ring * 100}%` }}
          />
        )}

        <button
          type="button"
          onClick={toggle}
          aria-pressed={active}
          aria-label={active ? "Stop tonight's mix" : "Play tonight's mix: rain and fireplace"}
          className="group absolute flex aspect-square -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-sl-moon"
          style={{ left: `${BUTTON.x * 100}%`, top: `${BUTTON.y * 100}%`, width: `${BUTTON.ring * 100}%` }}
        >
          {/* Idle: the screenshot's own play button shows through; just a hover ring. */}
          {!active && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full ring-0 ring-sl-moon/60 transition-[box-shadow] group-hover:ring-4"
            />
          )}
          {/* Playing/loading: cover the screenshot's play icon with a pause icon or spinner. */}
          {active && (
            <span
              aria-hidden="true"
              className="flex aspect-square items-center justify-center rounded-full bg-sl-moon"
              style={{ width: `${(BUTTON.disc / BUTTON.ring) * 100}%` }}
            >
              {state === "loading" ? (
                <span className="block h-[38%] w-[38%] animate-spin rounded-full border-[3px] border-sl-ink/25 border-t-sl-ink" />
              ) : (
                <svg viewBox="0 0 24 24" className="h-[42%] w-[42%] fill-sl-ink">
                  <rect x="5" y="4" width="5" height="16" rx="1.6" />
                  <rect x="14" y="4" width="5" height="16" rx="1.6" />
                </svg>
              )}
            </span>
          )}
        </button>
      </div>
      <p className="mt-4 text-center text-sm font-bold text-sl-soft" aria-live="polite">
        {state === "error"
          ? "Couldn’t play the sound here. Try again?"
          : state === "playing"
            ? "Rain and fireplace, playing. Tap again to stop."
            : state === "loading"
              ? "Lighting the fire…"
              : "Tap play to hear tonight’s mix"}
      </p>
    </div>
  );
}
