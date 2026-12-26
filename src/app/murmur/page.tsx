import Image from "next/image";
import type { Metadata, Viewport } from "next";
import { HERO_TRACKS, HERO_SOUNDTRACK_FILES, HERO_VIDEO } from "@/components/score-hero-config";
import { peaks } from "@/components/studio/peaks";
import { SERENADA } from "@/lib/site";
import {
  Shell,
  Install,
  Play,
  Review,
  Timeline,
  Word,
  Questions,
  Close,
  Tour,
  lake,
} from "@/components/studio/shell";

export const metadata: Metadata = {
  title: { absolute: "Murmur: Royalty-Free AI Music for Videos, Made on iPhone" },
  description:
    "Royalty-free music for your videos, photos, games and podcasts, made on your iPhone, even offline. 3 free tracks a day. Pay once for Pro, no subscription.",
  category: "music",
  keywords: [
    "royalty-free AI music",
    "copyright-free background music",
    "AI soundtrack generator",
    "AI music for videos",
    "video soundtrack generator",
    "add music to video iPhone",
    "music for photos",
    "background music for Reels",
    "score video with AI",
    "live AI music",
    "real-time AI music generator",
    "instrumental AI music",
    "no vocals AI music",
    "AI music for YouTube",
    "AI music for TikTok",
    "video editor background music",
    "indie game music generator",
    "content creator music app",
    "WAV export music app",
    "offline AI music iPhone",
    "on-device AI music",
    "no subscription AI music",
    "one-time purchase music app",
    "Magenta RT",
    "Apple Neural Engine",
  ],
  alternates: { canonical: "https://murmurapps.com/murmur/" },
  openGraph: {
    type: "website",
    siteName: "Murmur",
    title: "Murmur: Royalty-Free AI Music for Videos",
    description:
      "Generate royalty-free soundtracks on iPhone — or go Live and DJ instrumental music in real time. Export WAV for YouTube, TikTok, games, and podcasts. On-device, no subscription.",
    url: "https://murmurapps.com/murmur/",
    locale: "en_US",
    images: [
      {
        url: "https://murmurapps.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Murmur — royalty-free AI music app for creators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Murmur: Royalty-Free AI Music for Videos",
    description:
      "Original, royalty-free soundtracks on iPhone — plus Live mode for real-time instrumental music. For YouTube, TikTok, games, and podcasts. On-device, WAV export, no subscription.",
    images: ["https://murmurapps.com/og-image.png"],
  },
  // Smart App Banner — Safari on iOS shows a native "open in App Store" banner.
  itunes: {
    appId: "6776807467",
  },
};

export const viewport: Viewport = {
  themeColor: "#111017",
  colorScheme: "dark",
};

const SITE_URL = "https://murmurapps.com";
const PAGE_URL = `${SITE_URL}/murmur/`;
// Geo-neutral App Store link: Apple redirects each visitor to their own country's
// storefront. Do NOT hardcode a country segment (e.g. /de/) — that forced every
// visitor onto the German store regardless of where they live.
const APP_STORE_URL = "https://apps.apple.com/app/id6776807467";
const APP_STORE_NAME = "Murmur: On-Device AI Music";
const YOUTUBE_DEMO_URL = "https://youtube.com/shorts/6yVzCr-LWgo?si=XNPmg6FgI9V3HBCs";

// Structured data for richer search results (SoftwareApplication / music).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: APP_STORE_NAME,
  applicationCategory: "MusicApplication",
  operatingSystem: "iOS 26 or later",
  url: PAGE_URL,
  downloadUrl: APP_STORE_URL,
  description:
    "Compose your scene on iPhone — or go Live and stream instrumental music in real time with the knob deck. Royalty-free, royalty-free soundtracks for YouTube, TikTok, indie games, and podcasts. Export-ready WAV, fully on-device, no subscription.",
  audience: {
    "@type": "Audience",
    audienceType: "Content creators, video editors, and indie game developers",
  },
  featureList: [
    "100% royalty-free — every track, free or Pro",
    "Pure instrumental — no vocals or lyrics",
    "On-device AI soundtrack generation",
    "Live mode — continuous instrumental music streamed in real time",
    "Live knob deck — DJ the mix with layer knobs while the music plays",
    "Export high-quality WAV files",
    "200+ curated instrumental presets",
    "Custom scene prompts in your own words",
    "Score mode: on-device soundtracks for your photos and videos",
    "Moments: 31 ready-made soundtracks for everyday scenes",
    "Story Worlds: 40+ film and game moods, searchable by place, mood or scene",
    "App in 11 languages, with prompts translated on the device",
    "One-time purchase — no subscription",
    "Private — no cloud rendering",
  ],
  keywords:
    "royalty-free AI music, copyright-free soundtrack, AI music for videos, video soundtrack generator, music for photos, background music for Reels, instrumental AI music, live AI music, real-time AI music generator, AI DJ, scene music generator, YouTube background music, TikTok music app, indie game music, WAV export, on-device AI music, no vocals AI music, content creator music app, Orpheus engine, Stability AI, Magenta RT, Apple Neural Engine",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  inLanguage: ["en", "de", "fr", "es", "pt-BR", "ja", "it", "ko", "pl", "uk", "zh-Hans"],
  publisher: {
    "@type": "Organization",
    name: "Murmur Apps",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-192.png`,
  },
  sameAs: [APP_STORE_URL, YOUTUBE_DEMO_URL.split("?")[0]],
};

const faqItems: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: "How much does Murmur cost? Is there a free version?",
    answer:
      "Murmur is free to download, and you get free tracks every day: with the Orpheus engine, three tracks a day up to 30 seconds, plus one free long track. Every track is royalty-free, free tier or Pro. Murmur Pro is a one-time purchase (a lifetime unlock, not a subscription) that opens the full studio: unlimited tracks up to 6 minutes each, all 200+ presets, custom scene prompts, Live mode, WAV export, and advanced controls. No monthly fees, ever. Check the current price on the App Store.",
  },
  {
    question: "Which iPhones does Murmur work on?",
    answer:
      "Any iPhone with iOS 26 or later. iPhone 15 Pro and newer get the full Orpheus engine, a one-time download of about 2.1 GB. Older iPhones get Orpheus Small, a lighter version of about 1.2 GB with tracks up to 2 minutes, and iPhones with 4 GB of memory use the Classic engine. Wi-Fi is best for the download; after that Murmur works offline.",
  },
  {
    question: "Can I use the music on YouTube or in my commercial game?",
    answer:
      "Yes. Every track you generate with Murmur, free tier or Pro, is royalty-free and can be used commercially. There is nothing to license, and neither Murmur nor its model providers claim rights over what you generate. As with any AI-generated audio, an automated system like YouTube's Content ID could in rare cases flag a false match; that's a third-party detection issue, not a rights issue, and is disputable.",
  },
  {
    question: "Can Murmur make music for my videos and photos?",
    answer: `Yes, with Score mode. Pick a photo or video and Murmur composes a soundtrack for it on your iPhone, exactly as long as your video. On iPhones with Apple Intelligence (iPhone 15 Pro or newer, iOS 27), Apple's on-device model looks at the scene and suggests three musical ideas that fit it. On other iPhones, Score still works: start from presets, Moments, Story Worlds, or your own words. You can keep or mix in the original sound, then save the finished video to Photos, share it, or post it to Instagram. Free scores cover photos and videos up to 30 seconds and carry a small "Made with Murmur" mark; Pro scores full-length videos without it. Your photos and videos never leave your iPhone. Score uses the Orpheus engine (iOS 26 or later).`,
  },
  {
    question: "Does Murmur generate vocals or lyrics?",
    answer:
      "No. Murmur is a pure instrumental music generator. It is designed specifically to create high-quality background soundscapes, lo-fi beats, and cinematic loops that fit seamlessly under video production and indie games without vocal clutter. For songs with singing, try our other app, Lala.",
    link: { href: SERENADA.path, label: "Lala, the offline AI song maker" },
  },
  {
    question: "What is the Orpheus engine?",
    answer:
      "Orpheus is Murmur's newest music engine, powered by Stability AI. It composes a full 30-second track in seconds on recent iPhones and goes up to about 6 minutes per track, right on your iPhone, with no internet needed after a one-time download. Its model was trained on licensed and Creative Commons audio. Murmur's original Magenta RT engines are still there: they power Live mode and stay selectable as the Classic engine in Settings. Orpheus needs iOS 26 or later.",
  },
  {
    question: "Can Murmur play music live, as it's being generated?",
    answer:
      "Yes. Live mode streams a continuous instrumental set, composed second-by-second on your iPhone by a dedicated fast on-device engine. Pick a starting instrument, tap Go Live, and the music starts within seconds. Then steer it like a DJ with the knob deck, fading layers like beat, bass, keys, pads, guitar, synth, strings, brass, and arps in and out while it plays. You can save the jam to your Library when you're done.",
  },
  {
    question: "How long can Live mode run?",
    answer:
      "Free sessions are 90 seconds, and you get three to try. With Pro, a session runs until you stop it or your iPhone gets too warm to keep up, usually after a few minutes. Real-time generation is hard work for the chip. Murmur is built for jamming and capturing a take, not hour-long sets. Save your session to the Library before it ends. As future iPhones get faster and more efficient, Live mode will only get better.",
  },
  {
    question: "Can I generate AI music locally on my phone?",
    answer:
      "Yes. Murmur generates AI music entirely on your iPhone, with the Orpheus engine (powered by Stability AI) and Google's Magenta RT models, accelerated by Apple silicon. Your prompts and generated audio are processed locally, not sent to a cloud server for rendering.",
  },
  {
    question: "Is Murmur private? Does my music go to the cloud?",
    answer:
      "Murmur is built for privacy. The core music generation flow runs on-device, so your prompts and generated instrumentals stay on your phone. We don't collect your audio, and there's no cloud rendering step.",
  },
  {
    question: "What's the best offline AI music app for iPhone?",
    answer:
      "Murmur is designed for private, on-device AI music generation on iPhone. Once the AI models are downloaded, you can compose instrumental tracks from presets or your own scene prompts without relying on cloud generation.",
  },
  {
    question: "How does on-device AI music generation work?",
    answer:
      "You pick a preset or describe a scene in your own words. The Orpheus engine (powered by Stability AI) turns that text into an original instrumental track with a diffusion model running on your iPhone's GPU. A 30-second track takes seconds. Live mode uses Google's Magenta RT on the Apple Neural Engine to compose music in real time.",
  },
  {
    question: "Do I need an internet connection to make music?",
    answer:
      "You need a connection the first time to download the AI models. After that, generation runs locally on your phone. Murmur doesn't require cloud rendering for each new piece of music you create.",
  },
  {
    question: "What makes Murmur different from other AI music generators?",
    answer:
      "Most AI music tools render in the cloud, which means expensive GPU servers and costly monthly subscriptions. Murmur generates music on your iPhone instead: no cloud rendering, no expensive data servers to run, and no pricey subscription just to cover infrastructure. You get private, local generation with instrumental output, 200+ curated presets, and custom scene prompts powered by on-device AI.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

/** Story Worlds, in the app's own names, words and colours. All six were made in Murmur. */
const worlds = [
  {
    name: "80s Small-Town Mystery",
    line: "Flashlight beams, bike lights at dusk, and a low hum beneath the sleeping town.",
    src: "/audio/worlds/80s-small-town-mystery.m4a",
    accent: "#f28b82",
  },
  {
    name: "Midnight Heist",
    line: "A vault at midnight, a laser grid, and ninety seconds to get out.",
    src: "/audio/worlds/midnight-heist.m4a",
    accent: "#e8758a",
  },
  {
    name: "Left Bank Midnight",
    line: "Rain on the cobblestones, lamplight on the river, and a saxophone that only plays after midnight.",
    src: "/audio/worlds/left-bank-midnight.m4a",
    accent: "#e0a458",
  },
  {
    name: "Silver Sword Wanderer",
    line: "A lone hunter, a crossroads tavern, and a contract no one else will take.",
    src: "/audio/worlds/silver-sword-wanderer.m4a",
    accent: "#cbd5e1",
  },
  {
    name: "Neon Coast \u201986",
    line: "Neon sunset, a speedboat cutting the bay, and synth brass that never takes its foot off the gas.",
    src: "/audio/worlds/neon-coast-86.m4a",
    accent: "#ff6ec7",
  },
  {
    name: "Pastel Grand Hotel",
    line: "A candy-pink lobby, a tiptoeing bellboy, and every detail arranged in perfect symmetry.",
    src: "/audio/worlds/pastel-grand-hotel.m4a",
    accent: "#fbbbd1",
  },
];

const pads = [
  { label: "Cinematic", color: "#ffb74d", src: "/audio/orpheus/style-cinematic.m4a" },
  { label: "Electronic", color: "#e040fb", src: "/audio/orpheus/style-electronic.m4a" },
  { label: "Acoustic", color: "#aed581", src: "/audio/orpheus/style-acoustic.m4a" },
  { label: "Jazz & Soul", color: "#ff8a65", src: "/audio/orpheus/style-jazz.m4a" },
  { label: "Focus", color: "#00e5ff", src: "/audio/orpheus/style-focus.m4a" },
  { label: "World", color: "#4db6ac", src: "/audio/orpheus/style-world.m4a" },
  { label: "Ambient", color: "#c59aff", src: "/audio/orpheus/style-ambient.m4a" },
  { label: "Sleep", color: "#4a90e2", src: "/audio/orpheus/style-sleep.m4a" },
];

const prompts = [
  {
    text: "Mellow lo-fi beat with soft Rhodes keys and faint vinyl warmth",
    src: "/audio/orpheus/focused-steady.m4a",
  },
  {
    text: "Slow strings swelling with gentle piano and spacious reverb",
    src: "/audio/orpheus/hopeful-cinematic.m4a",
  },
  {
    text: "Lively acoustic guitar with light percussion and a warm groove",
    src: "/audio/orpheus/bright-uplifting.m4a",
  },
];

const plans = [
  {
    what: "Tracks",
    free: "3 a day, up to 30 seconds each, and one longer track to try",
    pro: "Unlimited, up to 6 minutes each",
  },
  {
    what: "Photos and videos",
    free: "One photo and one video a day, up to 30 seconds, with a small Murmur mark",
    pro: "Full-length videos, no mark",
  },
  { what: "Presets", free: "A free selection", pro: "All 200+, with every Story World and Moment" },
  {
    what: "Live",
    free: "Three 90-second sessions",
    pro: "Until you stop or your phone gets too warm, usually a few minutes",
  },
  { what: "Royalty-free", free: "Yes, every track", pro: "Yes, every track" },
];
const scores = HERO_TRACKS;
const sources = scores.map((s) => HERO_SOUNDTRACK_FILES[s.id] + ".m4a");
const covers = ["cinematic", "electronic", "acoustic", "jazz", "lofi", "world", "ambient", "sleep"];
const categories = [
  ["styles", "Styles", pads.length],
  ["story-worlds", "Scenes", worlds.length],
  ["prompts", "Prompts", prompts.length],
] as const;
const screens = [
  [
    "score",
    "Score",
    "Murmur suggested Alpine folk, swing jazz and an orchestra for this lake. Scene suggestions need Apple Intelligence on iPhone 15 Pro or newer with iOS 27. You can always pick a preset or describe your own mood. Your photos and videos stay on your iPhone.",
    "score-ideas",
    "Score ideas for a lake video",
  ],
  [
    "compose",
    "Listen",
    "A recent iPhone can score this clip in seconds. Hear it against your video or try another take. The earlier ones stay in your Library.",
    "score-ready",
    "The player for Sunlit Fiddle Whispers",
  ],
  [
    "export",
    "Export",
    "Keep your voiceover, lower the original sound or leave just the music. Save to Photos, post to Instagram or export a WAV for Final Cut Pro, Premiere or Unity.",
    "score-export",
    "Video and music export controls",
  ],
  [
    "moments",
    "Photos",
    "Murmur matched this photo with Dog Park Zoomies. Pick from 31 Moments for birthdays, weddings, road trips and more. Choose a feeling like Epic, Chill or Playful to make a video.",
    "photo-match",
    "A dog photo matched to Dog Park Zoomies",
  ],
  [
    "live",
    "Live",
    "Tap Go Live, bring up the bass, fade the drums, add rain or turn up Wild. Tap End & keep to save the jam to your Library.",
    "live",
    "Murmur Live mixing desk",
  ],
].map(([id, name, body, file, alt]) => ({
  id,
  name,
  body,
  file: "/murmur/screens/" + file + "-880.webp",
  alt,
}));

export default function MurmurPage() {
  return (
    <Shell page="murmur">
      {[jsonLd, faqJsonLd].map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <section className="ma-shell ma-intro">
        <div className="ma-pitch">
          <Word app="murmur" />
          <h1>
            Your video.
            <br />
            <em>Your score.</em>
          </h1>
          <p>Choose a clip. Murmur makes royalty-free music to fit its length, right on your iPhone.</p>
          <div className="ma-get">
            <Install app="murmur" />
            <span>
              3 free tracks a day
              <br />
              iOS 26 or later
            </span>
          </div>
        </div>
        <div className="ma-cinema" data-cinema="">
          <div className="ma-frame">
            <video
              muted
              playsInline
              preload="none"
              poster={HERO_VIDEO.poster}
              width="1280"
              height="720"
              aria-label="A boat crossing an Alpine lake"
              data-perf="video"
            >
              <source src={HERO_VIDEO.mp4} type="video/mp4" />
              <source src={HERO_VIDEO.webm} type="video/webm" />
            </video>
            <button
              data-film=""
              data-track={lake}
              data-name={scores[0].name}
              aria-label="Play Italian Golden Hour"
            >
              <Play />
            </button>
          </div>
          <Timeline name={scores[0].name} src={lake} total="0:15" />
          <p className="ma-kicker">One clip, four scores</p>
          <div className="ma-cutlist">
            {scores.map((item, i) => (
              <button
                key={item.id}
                data-track={sources[i]}
                data-name={item.name}
                data-score=""
                aria-describedby={"score-info-" + item.id}
                data-peaks={peaks[sources[i]]}
                aria-pressed={i === 0}
                aria-label={"Play " + item.name}
              >
                <Play />
                <span>
                  {item.name}
                  <small id={"score-info-" + item.id}>
                    <span className="ma-hidden">{item.kind}. </span>
                    {item.detail}
                  </small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section id="presets" className="ma-shelf">
        <div className="ma-shell ma-section">
          <div className="ma-splitline">
            <h2 id="presets-title">Listen to Murmur.</h2>
            <p>
              Try eight of the 200+ presets, with sounds from over 30 countries. Or pick a{" "}
              <a href="#story-worlds">scene</a> or a <a href="#prompts">prompt</a>.
            </p>
          </div>
          <div className="ma-choices ma-filters" role="group" aria-label="Browse tracks">
            {categories.map(([id, label, count], i) => (
              <button
                id={id}
                key={id}
                data-category={id}
                aria-label={label + " (" + count + ")"}
                aria-controls={"music-" + id}
                aria-pressed={i === 0}
              >
                <span id={id === "story-worlds" ? "worlds-title" : undefined}>{label}</span>
                <small>{count}</small>
              </button>
            ))}
          </div>
          <div className="ma-albums" id="music-styles" data-shelf="styles">
            {pads.map((item, i) => (
              <button
                key={item.label}
                data-track={item.src}
                data-name={item.label}
                aria-label={"Play " + item.label}
              >
                <span className="ma-cover">
                  <Image
                    unoptimized
                    width="615"
                    height="615"
                    loading="lazy"
                    src={"/studio/art/" + covers[i] + ".webp"}
                    alt=""
                  />
                  <Play />
                </span>
                <b>{item.label}</b>
                <time>0:10</time>
              </button>
            ))}
          </div>
          <div className="ma-tracklist" id="music-story-worlds" data-shelf="story-worlds" hidden>
            <p className="ma-collection-note">
              Explore six of the 40+ film and game moods in Story Worlds. In the app, search by place, mood or
              scene.
            </p>
            {worlds.map((item) => (
              <div key={item.src}>
                <h3>{item.name}</h3>
                <p>{item.line}</p>
                <Timeline src={item.src} name={item.name} total="0:30" />
              </div>
            ))}
          </div>
          <div className="ma-tracklist ma-prompts" id="music-prompts" data-shelf="prompts" hidden>
            <p className="ma-collection-note">
              Name the instruments, tempo or mood in any of the app’s 11 languages. Your iPhone translates
              your prompt on the device.
            </p>
            {prompts.map((item, i) => (
              <div key={item.src}>
                <h3>“{item.text}”</h3>
                <Timeline
                  src={item.src}
                  name={["Soft Rhodes", "Slow strings", "Acoustic guitar"][i]}
                  total="0:10"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Tour
        app="murmur"
        frames={screens}
        heading={
          <>
            From clip to <em>final cut.</em>
          </>
        }
      />
      <section id="pro" className="ma-price">
        <div className="ma-shell ma-section">
          <div id="use-cases" className="ma-splitline">
            <h2 id="pro-title">Free or Pro?</h2>
            <p>
              Use your music in Reels, TikToks, YouTube videos, podcasts, games or paid client work. Pro is a
              one-time purchase. See your local price on the App Store.
            </p>
          </div>
          <table>
            <caption className="ma-hidden">Free and Pro with Orpheus</caption>
            <thead>
              <tr>
                <th>Orpheus</th>
                <th>Free</th>
                <th>Murmur Pro</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.what}>
                  <th scope="row">{p.what}</th>
                  <td>{p.free}</td>
                  <td>{p.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ma-credit">Orpheus · Powered by Stability AI</p>
        </div>
      </section>
      <Review />
      <Questions>
        {faqItems.map((it) => (
          <details key={it.question}>
            <summary>{it.question}</summary>
            <p>
              {it.answer} {it.link && <a href={it.link.href}>{it.link.label}</a>}
            </p>
          </details>
        ))}
      </Questions>
      <Close app="murmur" />
    </Shell>
  );
}
