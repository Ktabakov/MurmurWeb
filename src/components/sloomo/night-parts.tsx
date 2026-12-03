"use client";

import { useRef, useState } from "react";
import { PLAY_BUTTON, ROOMS } from "@/lib/sloomo-art";
import { Band, Cloud, Hill, Moon, Star, Tree } from "./moonlit";
import { SOUNDS, useNightAudio, type SoundId } from "./night-audio";
import { Phone, ScreenImage } from "./phone";
import { Weather } from "./scenes";

function PlayGlyph({ playing, className }: { playing: boolean; className?: string }) {
  return playing ? (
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

/** The loudest sound sets the room, as in the app. Nothing turned up = the rain window. */
function useRoom(): SoundId {
  const { levels } = useNightAudio();
  return SOUNDS.reduce<SoundId>((best, s) => (levels[s.id] > levels[best] ? s.id : best), "rain");
}

/** A phone that works: its own play button starts the mix and Pip lies down; the loudest sound changes the room. */
function TonightPhone({ className, sizes, eager = false }: { className?: string; sizes: string; eager?: boolean }) {
  const { state, toggle } = useNightAudio();
  const room = useRoom();
  const on = state === "playing" || state === "loading";
  const shown = ROOMS[room][on ? "asleep" : "idle"];
  // The phone at the top only loads the rain until another room is needed.
  const rooms = (Object.keys(ROOMS) as SoundId[]).filter((id) => !eager || id === "rain" || id === room);
  return (
    <Phone className={className}>
      {rooms.flatMap((id) => [ROOMS[id].idle, ROOMS[id].asleep]).map((screen, i) => (
        <ScreenImage
          key={screen}
          screen={screen}
          eager={eager}
          decorative={screen !== shown}
          sizes={sizes}
          className={`sl-fade ${i > 0 ? "absolute inset-0" : ""} ${screen === shown ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? "Stop the sound" : `Play ${ROOM_SOUND[room]}`}
        className="sl-play"
        style={{ left: `${PLAY_BUTTON.x}%`, top: `${PLAY_BUTTON.y}%`, width: `${PLAY_BUTTON.width}%` }}
      />
    </Phone>
  );
}

const ROOM_SOUND: Record<SoundId, string> = { rain: "the rain", fireplace: "the fireplace", ocean: "the ocean" };

/**
 * Hero: three real app screens in front of the moon. The middle phone works: its play button starts the app's own sounds,
 * Pip lies down, and the evening sky turns to night (`data-night`, see .sl-hero in globals.css).
 */
export function NightHero({ header, children }: { header: React.ReactNode; children: React.ReactNode }) {
  const { state } = useNightAudio();
  const room = useRoom();
  const on = state === "playing" || state === "loading";
  const caption =
    state === "loading"
      ? "Pip is fetching the sounds…"
      : state === "playing"
        ? "Good night. The sound fades out in 30 minutes."
        : state === "error"
          ? "The sounds didn’t load. Tap play to try again."
          : `Tap play on the phone to hear ${ROOM_SOUND[room]}.`;

  return (
    <section className="sl-hero relative isolate overflow-hidden" data-night={on || undefined}>
      <div aria-hidden="true" className="sl-hero-night absolute inset-0 -z-10" />
      <div aria-hidden="true" className="sl-stars sl-hero-stars pointer-events-none absolute inset-0 -z-10" />
      {header}

      <div className="page-shell relative grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-8">
        <div className="relative z-10 pb-12 pt-8 sm:pt-12 lg:pb-44 lg:pt-4">{children}</div>

        <div className="sl-fan relative mx-auto w-full max-w-[660px]">
          <Moon className="left-1/2 top-[-5%] w-[80%] -translate-x-[22%] lg:top-[-3%] lg:w-[66%]" />
          <Cloud className="-left-[6%] top-[4%] w-[21%]" />
          <Cloud className="-right-[4%] top-[20%] w-[25%]" />
          <Star className="right-[3%] top-[-9%] w-[5%] rotate-12 lg:right-[2%] lg:top-[3%]" />
          <Star className="left-[24%] top-[-3%] w-[4%] -rotate-12" />
          <Phone screen="story" eager sizes="(min-width: 1024px) 250px, 42vw" className="sl-fan-left" />
          <Phone screen="mixer" eager sizes="(min-width: 1024px) 250px, 42vw" className="sl-fan-right" />
          <TonightPhone eager sizes="(min-width: 1024px) 300px, 56vw" className="sl-fan-centre" />
        </div>
      </div>

      <div className="relative bg-[#2c2a66] pb-20 pt-1 text-center sm:pb-28 lg:pb-36">
        <Hill shape="b" fill="#55509f" className="bottom-full h-20 sm:h-28" />
        <Tree className="bottom-[calc(100%+2.6rem)] left-[5%] -z-10 hidden w-16 sm:block" />
        <Hill shape="c" fill="#2c2a66" className="bottom-[calc(100%-2px)] h-9 sm:h-14" />
        <div className="page-shell relative lg:grid lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          <p className="text-base font-bold text-sl-cream sm:text-lg lg:col-start-2" aria-live="polite">
            {caption}
          </p>
        </div>
      </div>
    </section>
  );
}

/** The mixer's band takes the colour of your mix, as the app does, and Pip moves to the loudest sound's room. */
export function SoundsBand({ children }: { children: React.ReactNode }) {
  const { levels, state } = useNightAudio();
  return (
    <Band
      id="features"
      shape="a"
      labelledBy="sounds-title"
      style={{ "--band": mixColour(levels) } as React.CSSProperties}
      scene={<Weather rain={levels.rain} fire={levels.fireplace} ocean={levels.ocean} moving={state === "playing"} />}
      className="grid grid-cols-1 items-center gap-14 pb-36 pt-16 sm:pb-52 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20"
    >
      <div>
        {children}
        <NightMixer />
      </div>
      <TonightPhone sizes="330px" className="mx-auto w-full max-w-[290px] rotate-3 sm:max-w-[330px]" />
    </Band>
  );
}

/** The sounds' scene colours, blended by volume (cubed, so the loudest sound sets the room). Silence is the night sky. */
function mixColour(levels: Record<SoundId, number>): string {
  const weight = (id: SoundId) => levels[id] ** 3;
  const total = SOUNDS.reduce((sum, s) => sum + weight(s.id), 0);
  if (total === 0) return "#1d2145";
  const rgb = [1, 3, 5].map((at) =>
    Math.round(SOUNDS.reduce((sum, s) => sum + parseInt(s.base.slice(at, at + 2), 16) * weight(s.id), 0) / total)
  );
  return `rgb(${rgb.join(" ")})`;
}

/** A working mini mixer: the same sounds as the hero, three volumes. */
function NightMixer() {
  const { state, levels, toggle, setLevel } = useNightAudio();
  const on = state === "playing" || state === "loading";
  return (
    <div className="mt-9 max-w-[620px] rounded-[28px] bg-sl-deep/45 p-5 sm:p-7">
      <ul className="space-y-5">
        {SOUNDS.map((s) => {
          const pct = Math.round(levels[s.id] * 100);
          return (
            <li key={s.id} className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full"
                style={{ background: s.bright }}
              >
                <SoundIcon id={s.id} />
              </span>
              <label className="flex-1">
                <span className="flex items-baseline justify-between text-base font-bold">
                  {s.name}
                  <span className="text-sm font-semibold tabular-nums text-sl-cream/85">{pct}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={pct}
                  onChange={(e) => setLevel(s.id, Number(e.target.value) / 100)}
                  className="sl-range mt-2 w-full"
                  style={{ "--fill": s.bright, "--pct": `${pct}%` } as React.CSSProperties}
                  aria-label={`${s.name} volume`}
                />
              </label>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-sl-moon px-6 py-3.5 text-base font-extrabold text-sl-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sl-moon/50"
      >
        <PlayGlyph playing={on} className="h-5 w-5" />
        {on ? "Pause the mix" : "Play the mix"}
      </button>
    </div>
  );
}

function SoundIcon({ id }: { id: string }) {
  const common = { fill: "none", stroke: "white", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "rain")
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
        <path d="M7 14a4 4 0 0 1 .5-8A5 5 0 0 1 17 7a3.5 3.5 0 0 1 0 7Z" fill="white" stroke="none" />
        <path d="M9 17l-1 3M13 17l-1 3M17 17l-1 3" />
      </svg>
    );
  if (id === "fireplace")
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <path d="M12 3c1 3.5 5 5.4 5 10a5 5 0 0 1-10 0c0-2.4 1.3-3.9 2.4-5 .2 1.6 1 2.6 2 3-.6-2.8-.2-5.6.6-8Z" fill="white" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
      <path d="M3 9c2.2 0 2.2-2 4.5-2S9.7 9 12 9s2.2-2 4.5-2S18.8 9 21 9M3 14c2.2 0 2.2-2 4.5-2s2.2 2 4.5 2 2.2-2 4.5-2 2.3 2 4.5 2M3 19c2.2 0 2.2-2 4.5-2s2.2 2 4.5 2 2.2-2 4.5-2 2.3 2 4.5 2" />
    </svg>
  );
}

/** Grandpa reads the opening of "A Visit from St. Nicholas" (the app's own audio, cut without re-encoding). */
export function StorySample() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) void a.play();
    else a.pause();
  };
  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className="inline-flex items-center gap-3 rounded-full bg-white/[0.08] py-2 pl-2 pr-5 text-base font-bold ring-1 ring-white/15 transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sl-moon/50"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-sl-moon text-sl-ink">
          <PlayGlyph playing={playing} className="h-5 w-5" />
        </span>
        {playing ? "Pause Grandpa" : "Hear Grandpa read it"}
      </button>
      <audio
        ref={audio}
        src="/sloomo/audio/st-nicholas-grandpa-sample.mp3"
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </div>
  );
}
