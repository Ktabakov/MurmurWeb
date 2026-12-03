/**
 * Every app screenshot on the Sloomo page, in one list. To replace the art, run `scripts/sloomo-art.sh <captures>`
 * (same file names) and update the `alt` texts here. Steps: docs/SLOOMO_ART_SWAP.md.
 */
export type ScreenId =
  | "tonight-idle"
  | "tonight-rain"
  | "tonight-fire-idle"
  | "tonight-fire"
  | "tonight-ocean-idle"
  | "tonight-ocean"
  | "story"
  | "stories"
  | "mixer"
  | "morning"
  | "pip"
  | "wardrobe";

/** Size of the captures (iPhone 17 Pro Max). */
export const CAPTURE = { width: 1320, height: 2868 };

export const SCREEN_ALT: Record<ScreenId, string> = {
  "tonight-idle": "Sloomo's Tonight screen: Pip the sloth sits at a rainy window above a moon-yellow play button",
  "tonight-rain": "Sloomo's Tonight screen while rain plays: Pip is asleep at the window, 29 minutes left on the timer",
  "tonight-fire": "Sloomo's Tonight screen while the fire plays: Pip is asleep in front of a brick fireplace",
  "tonight-fire-idle": "Sloomo's Tonight screen: Pip sits in front of a brick fireplace above the play button",
  "tonight-ocean-idle": "Sloomo's Tonight screen: Pip sits on a raft at sea by a lighthouse, above the play button",
  "tonight-ocean": "Sloomo's Tonight screen while the ocean plays: Pip is asleep on a raft under a full moon",
  story: "A bedtime story in Sloomo: Down the Rabbit-Hole, read by Grandpa or Melisa, with rain underneath",
  stories: "Sloomo's story list: Christmas stories, fairy tales and journeys, each with its own picture of Pip",
  mixer: "Sloomo's mixer: rain at 70, fireplace at 40 and ocean at 30 percent",
  morning: "Sloomo's morning card, My rainy Sunday: Pip waves and lists three snores and a mumble you can play back",
  pip: "Pip's room in Sloomo with a plant, a lantern and a window, 10 nights counted, bedtime 22:30 and a wake-up alarm",
  wardrobe: "Dressing Pip in Sloomo: four cap colours and six pyjamas",
};

export const screenSrc = (id: ScreenId, width: 480 | 880) => `/sloomo/art/${id}-${width}.webp`;

/** The Tonight screen in each sound's room, before and after pressing play. */
export const ROOMS = {
  rain: { idle: "tonight-idle", asleep: "tonight-rain" },
  fireplace: { idle: "tonight-fire-idle", asleep: "tonight-fire" },
  ocean: { idle: "tonight-ocean-idle", asleep: "tonight-ocean" },
} as const satisfies Record<string, { idle: ScreenId; asleep: ScreenId }>;

/** Where the round play button sits on the Tonight captures, in percent of the screen (centre x, centre y, width). */
export const PLAY_BUTTON = { x: 50, y: 73.55, width: 32 };

/** 1200 × 630, shown when someone shares the link. */
export const LINK_PREVIEW = "/sloomo/art/link-preview.jpg";
