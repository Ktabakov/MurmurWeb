"use client";

import type { ReactNode } from "react";
import { HERO_VIDEO } from "@/components/score-hero-config";
import { ScoreBar, ScoreList, useScorePlayer } from "@/components/score-player";

/**
 * The Murmur hero: the lake clip, muted and looping, and the scores Murmur wrote for it, playing in sync.
 * - Phones: clip, player bar, headline + download, then the other scores.
 * - Wide screens: the clip fills the hero; headline on the left, player bar + scores docked bottom-right
 *   (the boat rows left to right and stops at about 60% of the width, so it never passes under the panel).
 */
export function ScoreHero({ children }: { children: ReactNode }) {
  const { rootRef, videoRef, ...player } = useScorePlayer();

  return (
    <section
      ref={rootRef}
      aria-label="A lake clip with the music Murmur wrote for it"
      className="relative isolate lg:h-[min(56.25vw,100svh)] lg:min-h-[700px]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-murmur-top sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto">
        <video
          ref={videoRef}
          data-perf="video"
          className="absolute inset-0 h-full w-full object-cover"
          poster={HERO_VIDEO.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={HERO_VIDEO.mp4} type="video/mp4" />
          <source src={HERO_VIDEO.webm} type="video/webm" />
        </video>
        <div aria-hidden="true" data-perf="grade" className="mm-hero-shade" />
      </div>

      <div className="relative z-10 lg:absolute lg:inset-0">
        <div className="page-shell mm-hero-grid">
          <ScoreBar player={player} className="mm-hero-bar" />
          <div className="mm-hero-copy">{children}</div>
          <ScoreList player={player} className="mm-hero-list" />
        </div>
      </div>

      <p className="sr-only" aria-live="polite" role="status">
        {player.announcement}
      </p>
    </section>
  );
}
