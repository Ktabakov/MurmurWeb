# Sloomo page: putting in the new art

The page (`src/app/sloomo/page.tsx`) was rebuilt on 2026-12-03 with the art we had. When the hand-drawn Pip and backgrounds
are ready, nothing in the layout needs to change. There are six places to update.

| What | Where it lives | How to replace it |
|---|---|---|
| App screenshots (12) | `public/sloomo/art/*-480.webp`, `*-880.webp` | Take new captures, then run the first command below |
| Pip's animations (5) | `public/sloomo/pip/*.json` (also used on the home page) | Run the second command below, or drop in new files |
| Moon, clouds, stars, trees, hills | `src/components/sloomo/moonlit.tsx` | One component per piece. Replace the `<svg>` with an `<img>` of the drawing and keep the `className` |
| Section backgrounds: village, castle and story tree, pine forest, sky | `src/components/sloomo/scenes.tsx` | One component per section (`StoryScene`, `ForestScene`, `VillageScene`, `SkyScene`). Replace what is inside with the drawing |
| Rain, sparks and waves behind the mixer | `Weather` in the same file | Each one follows its slider and only moves while the sound plays |
| Link preview picture | `public/sloomo/art/link-preview.jpg`, 1200 × 630 | Second argument of the first command, or save a new JPG there |

## Commands (run in this repo)

```bash
scripts/sloomo-art.sh <Sloomo>/design/store-screenshots/v2/raw/en <Sloomo>/design/store-screenshots/v2/out/header/en-US.png
```

```bash
node scripts/sloomo-pip.mjs <Sloomo>/app/Sloomo/Resources/Sloth
```

## Screenshots

- Same size as now: 1320 × 2868 (iPhone 17 Pro Max), and the same file names: `tonight-idle`, `tonight-rain`, `tonight-fire`,
  `tonight-fire-idle`, `tonight-ocean`, `tonight-ocean-idle`, `story`, `stories`, `mixer`, `morning`, `pip`, `wardrobe`.
  `capture.sh` in the Sloomo folder above makes them.
- Three pairs must each show the same room, first awake with the play button, then asleep with the pause button:
  `tonight-idle` + `tonight-rain`, `tonight-fire-idle` + `tonight-fire`, `tonight-ocean-idle` + `tonight-ocean`.
  The two working phones (top of the page and "Mix your own night") fade from one to the other when someone presses play,
  and the loudest sound picks the room. The pairs are listed in `ROOMS` in `src/lib/sloomo-art.ts`.
- If the round play button moves in the app, change `PLAY_BUTTON` in `src/lib/sloomo-art.ts`.
- If a screen shows something else now, change its description in `SCREEN_ALT` in the same file.
- The current captures are from 2026-11-30. They still show the "Sounds" tab, which the app has since replaced with "Sleep".

## Pip

- The five moods: `sleepy`, `liedown`, `sleeping`, `wakeup`, `waving`. The app's files show bare fur; the script adds the
  starry pyjamas.
- If the new Pip is not a Lottie animation, only `src/components/sloomo/pip.tsx` has to change. The pages just ask for a mood.

## Colours

- Sky colours: `.sl-hero`, `.sl-hero-night` and `.sl-dawn` in `src/app/globals.css`.
- Section colours: the `color` of each `<Band>` in `page.tsx`. The mixer section blends the three sound colours by itself.
- The home page's Sloomo section uses the same clouds and hills, and `.home-sloomo` for its sky.

## On release day

Set `SLOOMO.IS_RELEASED` to `true` in `src/lib/site.ts`. Every "Coming soon" label becomes an App Store button.
