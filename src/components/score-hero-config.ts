/**
 * The hero's soundtracks: four real Murmur presets / Story Worlds, rendered by Orpheus for the lake clip
 * from the app's own prompts. The first entry is what the big play button plays first.
 */
export type HeroTrackId =
  | "italian-golden-hour"
  | "japanese-koto"
  | "tiny-planet-campfire"
  | "campfire-on-the-range";

/**
 * Which render plays for each track (paths in /public, no extension: the player loads ".m4a" and falls
 * back to ".webm"). Both seeds are in public/media/hero/ — to try the other take of a track, change "-s1"
 * to "-s2" here. Nothing else needs editing.
 */
export const HERO_SOUNDTRACK_FILES: Record<HeroTrackId, string> = {
  "italian-golden-hour": "/media/hero/lake-italian-golden-hour-s1",
  "japanese-koto": "/media/hero/lake-japanese-koto-s1",
  "tiny-planet-campfire": "/media/hero/lake-tiny-planet-campfire-s1",
  "campfire-on-the-range": "/media/hero/lake-campfire-on-the-range-s1",
};

export type HeroTrack = {
  id: HeroTrackId;
  name: string;
  kind: "Preset" | "Story World";
  detail: string;
  /** App colours: presets use the Score mood palette, Story Worlds their own accent (StoryWorlds.tsx). */
  accent: string;
};

export const HERO_TRACKS: HeroTrack[] = [
  {
    id: "italian-golden-hour",
    name: "Italian Golden Hour",
    kind: "Preset",
    detail: "Wistful clarinet and nylon guitar",
    accent: "#ffc15e",
  },
  {
    id: "japanese-koto",
    name: "Japanese Koto",
    kind: "Preset",
    detail: "Koto and shakuhachi, calm",
    accent: "#4dd6e0",
  },
  {
    id: "tiny-planet-campfire",
    name: "Tiny Planet Campfire",
    kind: "Story World",
    detail: "Space folk with a banjo",
    accent: "#7dd3a8",
  },
  {
    id: "campfire-on-the-range",
    name: "Campfire on the Range",
    kind: "Story World",
    detail: "Pedal steel on a quiet night",
    accent: "#f0a35e",
  },
];

/** How long "Composing…" shows at least, in ms (longer only while the audio is really still loading). */
export const COMPOSE_MS = 1600;

export const HERO_DEFAULT_TRACK: HeroTrackId = HERO_TRACKS[0].id;

export const HERO_VIDEO = {
  mp4: "/media/hero/lake.mp4",
  webm: "/media/hero/lake.webm",
  poster: "/media/hero/lake-poster.webp",
};
