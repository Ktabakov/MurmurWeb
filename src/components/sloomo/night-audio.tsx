"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

/**
 * One shared "tonight's mix" for the Sloomo page: the hero's moon button and the mixer play the same sounds.
 * The app's own free loops (public/sloomo/audio), fetched only on the first tap, looped with Web Audio and an
 * equal-power crossfade at each loop point so there is never a gap. Fades out after 30 minutes, like the app's timer.
 */

export type SoundId = "rain" | "fireplace" | "ocean";

export const SOUNDS: { id: SoundId; name: string; src: string; base: string; bright: string }[] = [
  { id: "rain", name: "Rain", src: "/sloomo/audio/rain.m4a", base: "#1F5F6B", bright: "#35A9B6" },
  { id: "fireplace", name: "Fireplace", src: "/sloomo/audio/fireplace.m4a", base: "#7A3524", bright: "#E5683F" },
  { id: "ocean", name: "Ocean", src: "/sloomo/audio/ocean.m4a", base: "#1D3F8A", bright: "#4B86E8" },
];

const START_LEVELS: Record<SoundId, number> = { rain: 0.7, fireplace: 0.45, ocean: 0 };
const CROSSFADE_S = 2;
const FADE_IN_S = 1.5;
const FADE_OUT_S = 0.8;
const SLEEP_TIMER_MS = 30 * 60 * 1000;

type AudioSessionNavigator = Navigator & { audioSession?: { type: string } };

const EQUAL_POWER_IN = Float32Array.from({ length: 64 }, (_, i) => Math.sin((i / 63) * (Math.PI / 2)));
const EQUAL_POWER_OUT = Float32Array.from({ length: 64 }, (_, i) => Math.cos((i / 63) * (Math.PI / 2)));

class NightMix {
  private ctx: AudioContext;
  private master: GainNode;
  private gains = new Map<SoundId, GainNode>();
  private timers: number[] = [];
  private stopped = false;

  constructor() {
    const nav = navigator as AudioSessionNavigator;
    try {
      if (nav.audioSession) nav.audioSession.type = "playback"; // Safari 17+: play with the silent switch on
    } catch {
      /* not supported */
    }
    this.ctx = new AudioContext(); // created inside the tap so iOS lets it make sound
    void this.ctx.resume();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
  }

  async start(levels: Record<SoundId, number>): Promise<void> {
    const buffers = await Promise.all(
      SOUNDS.map((s) =>
        fetch(s.src)
          .then((r) => {
            if (!r.ok) throw new Error(`${s.src}: ${r.status}`);
            return r.arrayBuffer();
          })
          .then((d) => this.ctx.decodeAudioData(d))
      )
    );
    if (this.stopped) return;
    const t0 = this.ctx.currentTime + 0.05;
    this.master.gain.setValueAtTime(0, t0);
    this.master.gain.linearRampToValueAtTime(1, t0 + FADE_IN_S);
    buffers.forEach((buffer, i) => {
      const id = SOUNDS[i].id;
      const g = this.ctx.createGain();
      g.gain.value = levels[id];
      g.connect(this.master);
      this.gains.set(id, g);
      this.playLoop(buffer, g, t0, true);
    });
  }

  setLevel(id: SoundId, level: number) {
    const g = this.gains.get(id);
    if (!g) return;
    const now = this.ctx.currentTime;
    g.gain.cancelScheduledValues(now);
    g.gain.setTargetAtTime(level, now, 0.08);
  }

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

export type NightState = "idle" | "loading" | "playing" | "error";

type NightAudio = {
  state: NightState;
  levels: Record<SoundId, number>;
  toggle: () => void;
  setLevel: (id: SoundId, level: number) => void;
};

const Ctx = createContext<NightAudio | null>(null);

export function NightAudioProvider({
  children,
  startLevels = START_LEVELS,
}: {
  children: React.ReactNode;
  /** The mix before anyone touches a slider. */
  startLevels?: Record<SoundId, number>;
}) {
  const [state, setState] = useState<NightState>("idle");
  const [levels, setLevels] = useState<Record<SoundId, number>>(startLevels);
  const mix = useRef<NightMix | null>(null);
  const levelsRef = useRef(levels);
  const timer = useRef<number | null>(null);

  const stop = useCallback(() => {
    mix.current?.stop();
    mix.current = null;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    setState("idle");
  }, []);

  const toggle = useCallback(() => {
    if (mix.current) return stop();
    const m = new NightMix();
    mix.current = m;
    setState("loading");
    m.start(levelsRef.current)
      .then(() => {
        if (mix.current !== m) return;
        setState("playing");
        timer.current = window.setTimeout(stop, SLEEP_TIMER_MS);
      })
      .catch(() => {
        if (mix.current === m) {
          m.stop();
          mix.current = null;
          setState("error");
        }
      });
  }, [stop]);

  const setLevel = useCallback((id: SoundId, level: number) => {
    levelsRef.current = { ...levelsRef.current, [id]: level };
    setLevels(levelsRef.current);
    mix.current?.setLevel(id, level);
  }, []);

  // Leaving the page (or hiding it on a phone) stops the sound, like the app's own pause.
  useEffect(() => {
    const onHide = () => document.visibilityState === "hidden" && mix.current && stop();
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      mix.current?.stop();
    };
  }, [stop]);

  const value = useMemo(() => ({ state, levels, toggle, setLevel }), [state, levels, toggle, setLevel]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNightAudio(): NightAudio {
  const v = useContext(Ctx);
  if (!v) throw new Error("useNightAudio outside NightAudioProvider");
  return v;
}
