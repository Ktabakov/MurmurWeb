import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { PlayLink, PresetPads, PromptList, SampleProvider, ScreenPlay, WorldsBand, type Pad, type Prompt, type World } from "@/components/murmur/samples";
import { ScoreHero } from "@/components/score-hero";
import { SiteFooter } from "@/components/site-footer";
import { Phone } from "@/components/sloomo/phone";
import { reviews, type Review } from "@/lib/reviews";
import { MURMUR, SERENADA } from "@/lib/site";

// Murmur's own page (was the site's home page until the studio home went live at /).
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
      "Generate copyright-free soundtracks on iPhone — or go Live and DJ instrumental music in real time. Export WAV for YouTube, TikTok, games, and podcasts. On-device, no subscription.",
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
      "Original, copyright-free soundtracks on iPhone — plus Live mode for real-time instrumental music. For YouTube, TikTok, games, and podcasts. On-device, WAV export, no subscription.",
    images: ["https://murmurapps.com/og-image.png"],
  },
  // Smart App Banner — Safari on iOS shows a native "open in App Store" banner.
  itunes: {
    appId: "6776807467",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0712",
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
    "Compose your scene on iPhone — or go Live and stream instrumental music in real time with the knob deck. Royalty-free, copyright-free soundtracks for YouTube, TikTok, indie games, and podcasts. Export-ready WAV, fully on-device, no subscription.",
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
    answer:
      `Yes, with Score mode. Pick a photo or video and Murmur composes a soundtrack for it on your iPhone, exactly as long as your video. On iPhones with Apple Intelligence (iPhone 15 Pro or newer, iOS 27), Apple's on-device model looks at the scene and suggests three musical ideas that fit it. On other iPhones, Score still works: start from presets, Moments, Story Worlds, or your own words. You can keep or mix in the original sound, then save the finished video to Photos, share it, or post it to Instagram. Free scores cover photos and videos up to 30 seconds and carry a small "Made with Murmur" mark; Pro scores full-length videos without it. Your photos and videos never leave your iPhone. Score uses the Orpheus engine (iOS 26 or later).`,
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
const worlds: World[] = [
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

const pads: Pad[] = [
  { label: "Cinematic", color: "#ffb74d", src: "/audio/orpheus/style-cinematic.m4a" },
  { label: "Electronic", color: "#e040fb", src: "/audio/orpheus/style-electronic.m4a" },
  { label: "Acoustic", color: "#aed581", src: "/audio/orpheus/style-acoustic.m4a" },
  { label: "Jazz & Soul", color: "#ff8a65", src: "/audio/orpheus/style-jazz.m4a" },
  { label: "Focus", color: "#00e5ff", src: "/audio/orpheus/style-focus.m4a" },
  { label: "World", color: "#4db6ac", src: "/audio/orpheus/style-world.m4a" },
  { label: "Ambient", color: "#c59aff", src: "/audio/orpheus/style-ambient.m4a" },
  { label: "Sleep", color: "#4a90e2", src: "/audio/orpheus/style-sleep.m4a" },
];

const prompts: Prompt[] = [
  { text: "Mellow lo-fi beat with soft Rhodes keys and faint vinyl warmth", src: "/audio/orpheus/focused-steady.m4a" },
  { text: "Slow strings swelling with gentle piano and spacious reverb", src: "/audio/orpheus/hopeful-cinematic.m4a" },
  { text: "Lively acoustic guitar with light percussion and a warm groove", src: "/audio/orpheus/bright-uplifting.m4a" },
];

const plans = [
  { what: "Tracks", free: "3 a day, up to 30 seconds each, and one longer track to try", pro: "Unlimited, up to 6 minutes each" },
  { what: "Photos and videos", free: "One photo and one video a day, up to 30 seconds, with a small Murmur mark", pro: "Full-length videos, no mark" },
  { what: "Presets", free: "A free selection", pro: "All 200+, with every Story World and Moment" },
  { what: "Live", free: "Three sessions of 90 seconds", pro: "Play until you stop, usually a few minutes" },
  { what: "Royalty-free", free: "Yes, every track", pro: "Yes, every track" },
];

const murmurReviews = reviews.filter((r) => r.app === "Murmur");
const pull = murmurReviews.find((r) => r.author === "LaCantatricerebelle") ?? murmurReviews[0];
const otherReviews = murmurReviews.filter((r) => r !== pull);

/** Real iPhone captures of the app (public/murmur/screens). */
function Screen({ name, alt, sizes = "(min-width: 1024px) 320px, 70vw" }: { name: string; alt: string; sizes?: string }) {
  return (
    <img
      src={`/murmur/screens/${name}-880.webp`}
      srcSet={`/murmur/screens/${name}-480.webp 480w, /murmur/screens/${name}-880.webp 880w`}
      sizes={sizes}
      alt={alt}
      width={880}
      height={1913}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full"
    />
  );
}

function Download({ className = "" }: { className?: string }) {
  return (
    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={`home-btn home-btn-murmur ${className}`}>
      Download on the App Store
    </a>
  );
}

function ReviewMeta({ r }: { r: Review }) {
  return (
    <>
      {r.original && (
        <details className="mt-3 text-sm text-murmur-text-2">
          <summary className="w-fit cursor-pointer py-1 underline decoration-white/30 underline-offset-4 hover:decoration-current">
            Translated from {r.original.language} by us. Show original
          </summary>
          <div lang={r.original.lang} className="mt-2 max-w-[65ch] whitespace-pre-line leading-relaxed">
            <p className="font-semibold">{r.original.title}</p>
            <p className="mt-1">{r.original.body}</p>
          </div>
        </details>
      )}
      {r.note && <p className="mt-3 text-sm text-murmur-text-2">{r.note}</p>}
      <figcaption className="mt-3 text-sm text-murmur-text-2">
        {r.author}, {r.country}, {r.date}
      </figcaption>
    </>
  );
}

function ReviewNote({ r }: { r: Review }) {
  return (
    <figure>
      <blockquote className="max-w-[60ch] whitespace-pre-line text-[1.05rem] leading-relaxed text-murmur-text [text-wrap:pretty]">
        {r.body}
      </blockquote>
      <ReviewMeta r={r} />
    </figure>
  );
}

export default function MurmurPage() {
  return (
    <div className="theme-murmur min-h-screen overflow-x-clip bg-murmur-base text-murmur-text">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="relative z-30 lg:absolute lg:inset-x-0 lg:top-0">
        <div className="page-shell flex items-center justify-between gap-4 py-3.5 lg:py-6">
          <Link href={MURMUR.path} className="flex items-center gap-3">
            <img src="/icon-192.png" alt="" width={36} height={36} className="h-9 w-9 rounded-[24%]" />
            <span className="text-lg font-black tracking-[0.18em] text-lilac sm:text-xl">MURMUR</span>
          </Link>
          <nav aria-label="Page" className="flex items-center gap-5 text-[0.95rem] font-medium text-murmur-text sm:gap-8">
            <a href="#how" className="mm-navlink hidden sm:block">How it works</a>
            <a href="#story-worlds" className="mm-navlink hidden sm:block">Listen</a>
            <a href="#pro" className="mm-navlink hidden sm:block">Free and Pro</a>
            <a href="#faq" className="mm-navlink">FAQ</a>
            <Link href="/" className="mm-navlink">All apps</Link>
          </nav>
        </div>
      </header>

      <main>
        <SampleProvider>
          <ScoreHero>
            <h1 className="text-[2.6rem] font-black leading-[0.98] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-6xl xl:text-[4.6rem]">
              Royalty-free AI music for your videos
            </h1>
            <p className="mt-4 max-w-[34rem] text-lg leading-relaxed lg:max-xl:max-w-[26rem] text-murmur-text [text-wrap:pretty] lg:mt-6 xl:text-xl xl:leading-relaxed">
              Pick a clip and Murmur writes an instrumental for it, right on your iPhone. The music is exactly as long as
              your video, and it is yours to use anywhere.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
              <Download className="w-full sm:w-auto" />
              <p className="text-[0.95rem] leading-snug text-murmur-text">
                For iPhone with iOS 26 or later.
                <br />
                Free to start: 3 tracks a day.
              </p>
            </div>
          </ScoreHero>

          {/* HOW: the same clip, through the real app */}
          <section id="how" aria-labelledby="how-title" className="scroll-mt-4">
            <div id="score" className="page-shell scroll-mt-4 py-16 sm:py-28">
              <h2 id="how-title" className="mm-h2 max-w-[16ch]">That clip, start to finish</h2>
              <ol className="mt-12 grid grid-cols-1 gap-x-12 gap-y-14 sm:mt-16 md:grid-cols-3 lg:gap-x-20">
                <li className="mm-step">
                  <div className="mm-crop mm-crop-1">
                  <Phone className="mm-step-phone">
                    <Screen
                      name="score-ideas"
                      alt="Murmur's Score screen with the lake video and three ideas for it: Alpine Bavarian folk, Swing jazz and Orchestral"
                    />
                  </Phone>
                  </div>
                  <div>
                    <h3 className="mm-h3">Pick a photo or video</h3>
                    <p className="mm-body mt-3">
                      Murmur looks at the scene and suggests music that fits. For the lake it offered Alpine folk, swing jazz
                      and an orchestra.
                    </p>
                  </div>
                </li>
                <li className="mm-step md:mt-16 lg:mt-24">
                  <div className="mm-crop mm-crop-2">
                  <Phone className="mm-step-phone">
                    <Screen
                      name="score-ready"
                      alt="The finished score on the lake video: Sunlit Fiddle Whispers, 16 seconds, with the original sound set to Low"
                    />
                    <ScreenPlay src="/murmur/sunlit-fiddle-whispers.m4a" label="Sunlit Fiddle Whispers" className="left-[13.9%] top-[49.8%] w-[11.8%]" />
                  </Phone>
                  </div>
                  <div>
                    <h3 className="mm-h3">Let it compose</h3>
                    <p className="mm-body mt-3">
                      A few seconds on a recent iPhone. Not quite right? Try again or pick another idea; the earlier takes
                      stay.
                    </p>
                    <PlayLink src="/murmur/sunlit-fiddle-whispers.m4a">Play this score</PlayLink>
                  </div>
                </li>
                <li id="export" className="mm-step scroll-mt-4 md:mt-32 lg:mt-48">
                  <div className="mm-crop mm-crop-3">
                  <Phone className="mm-step-phone">
                    <Screen
                      name="score-export"
                      alt="Murmur's Export screen: save or share the video, post it to Instagram, or save only the track"
                    />
                  </Phone>
                  </div>
                  <div id="library" className="scroll-mt-4">
                    <h3 className="mm-h3">Save the video</h3>
                    <p className="mm-body mt-3">
                      Keep the original sound, mix it in, or replace it. Share the video, or export only the track as a WAV
                      for Final Cut Pro, Premiere or Unity. Every track stays in your Library.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="mt-16 max-w-[60ch] text-[0.95rem] leading-relaxed text-murmur-text-2 [text-wrap:pretty]">
                Your photos and videos never leave your iPhone. Scene ideas need Apple Intelligence (iPhone 15 Pro or newer,
                iOS 27). On other iPhones you start from a preset, a Moment, a Story World or your own words. Murmur&rsquo;s
                Orpheus engine is Powered by Stability AI.
              </p>
            </div>
          </section>

          <WorldsBand
            worlds={worlds}
            intro={
              <div className="grid grid-cols-1 gap-x-16 gap-y-5 lg:grid-cols-[1fr_26rem] lg:items-end">
                <h2 id="worlds-title" className="mm-h2 max-w-[14ch] !text-[#1d0f2b]">Or pick a world to score</h2>
                <p className="text-lg leading-relaxed [text-wrap:pretty]">
                  Story Worlds are more than 40 moods from films and games. Search them by place or feeling. Murmur made
                  these six. Tap one to hear it.
                </p>
              </div>
            }
            outro={null}
          />

          {/* MOMENTS */}
          <section id="moments" aria-labelledby="moments-title" className="scroll-mt-0 overflow-x-clip">
            <div className="page-shell grid grid-cols-1 items-center gap-x-20 gap-y-14 py-16 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h2 id="moments-title" className="mm-h2 max-w-[12ch]">A photo is enough</h2>
                <p className="mm-body mt-6 max-w-[34rem] text-lg">
                  We gave it a white dog in the grass. Murmur&rsquo;s best match was Dog Park Zoomies, one of 31 Moments:
                  ready-made soundtracks for birthdays, weddings, road trips, holidays and the other things people film.
                </p>
                <p className="mm-body mt-4 max-w-[34rem] text-lg">
                  Pick a Moment, choose a feeling such as Epic, Chill or Playful, and you have a video with music to post.
                </p>
              </div>
              <div className="mm-pair">
                <Phone className="mm-pair-back">
                  <Screen name="moments" alt="The Moments list in Murmur, with Birthday Confetti, Graduation Day and more" sizes="(min-width: 1024px) 300px, 48vw" />
                </Phone>
                <Phone className="mm-pair-front">
                  <Screen name="photo-match" alt="A photo of a small white dog in Murmur, with Dog Park Zoomies as the best match" sizes="(min-width: 1024px) 340px, 56vw" />
                </Phone>
              </div>
            </div>
          </section>

          {/* PRESETS + OWN WORDS */}
          <section id="presets" aria-labelledby="presets-title" className="scroll-mt-0 bg-murmur-top">
            <div className="page-shell grid grid-cols-1 gap-x-20 gap-y-14 py-16 sm:py-28 lg:grid-cols-2">
              <div>
                <h2 id="presets-title" className="mm-h2 max-w-[12ch]">200+ presets to start from</h2>
                <p className="mm-body mb-8 mt-5 max-w-[34rem] text-lg">
                  From lo-fi to film scores, with sounds from more than 30 countries. Tap a pad for ten seconds of each.
                </p>
                <PresetPads pads={pads} />
              </div>
              <div>
                <h2 className="mm-h2 max-w-[12ch]">Or say it in your own words</h2>
                <p className="mm-body mb-8 mt-5 max-w-[34rem] text-lg">
                  Name the instruments, the tempo or the mood. Write in any of the app&rsquo;s 11 languages; your iPhone
                  translates it. Here is what three prompts became.
                </p>
                <PromptList prompts={prompts} />
              </div>
            </div>
          </section>

          {/* LIVE */}
          <section id="live" aria-labelledby="live-title" className="scroll-mt-0">
            <div className="page-shell grid grid-cols-1 items-center gap-x-24 gap-y-12 py-16 sm:py-28 lg:grid-cols-[minmax(0,22rem)_1fr]">
              <div className="mm-crop mm-crop-3 mm-crop-live">
                <Phone className="mm-step-phone">
                  <Screen name="live" alt="Murmur's Live screen: knobs for beat, drums, bass, keys, pads, guitar, synth and more while the music plays" />
                </Phone>
              </div>
              <div className="max-lg:order-first">
                <h2 id="live-title" className="mm-h2 max-w-[14ch]">Play it live, like a DJ</h2>
                <p className="mm-body mt-6 max-w-[38rem] text-lg">
                  Tap Go Live and the music starts within seconds and keeps going. Turn the knobs to bring in the bass, drop
                  the drums or add rain. Turn up Wild when it gets too safe.
                </p>
                <p className="mm-body mt-4 max-w-[38rem] text-lg">
                  If you like what you played, tap End &amp; keep and it is saved as a track. A session lasts a few minutes,
                  because making music in real time warms up the phone.
                </p>
              </div>
            </div>
          </section>
        </SampleProvider>

        {/* FREE AND PRO */}
        <section id="pro" aria-labelledby="pro-title" className="scroll-mt-0 bg-murmur-top">
          <div className="page-shell py-16 sm:py-28">
            <div className="grid grid-cols-1 gap-x-20 gap-y-12 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <h2 id="pro-title" className="mm-h2">
                  <span className="block">Free every day.</span> <span className="block">Pro is one payment.</span>
                </h2>
                <p id="use-cases" className="mm-body mt-6 max-w-[34rem] scroll-mt-8 text-lg">
                  Use your tracks in YouTube videos, TikToks, Reels, podcasts, games and paid client work. Nothing to license,
                  and no subscription.
                </p>
                <Download className="mt-8 w-full sm:w-auto" />
                <p className="mt-3 text-[0.95rem] text-murmur-text-2">For iPhone with iOS 26 or later.</p>
              </div>
              <div role="table" aria-label="Murmur Free and Murmur Pro" className="mm-plans">
                <div role="row" className="mm-plan-row mm-plan-head">
                  <span role="columnheader" className="max-sm:sr-only">What you get</span>
                  <span role="columnheader">Free</span>
                  <span role="columnheader" className="text-lilac">Pro</span>
                </div>
                {plans.map((p) => (
                  <div role="row" key={p.what} className="mm-plan-row">
                    <span role="rowheader" className="mm-plan-what">{p.what}</span>
                    <span role="cell" className="text-murmur-text-2">{p.free}</span>
                    <span role="cell" className="font-medium text-white">{p.pro}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS (real App Store reviews, src/lib/reviews.ts) */}
        <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-0">
          <div className="page-shell py-16 sm:py-28">
            <h2 id="reviews-title" className="text-xl font-bold text-white">From the App Store</h2>
            <figure className="mt-6 max-w-[60rem]">
              <blockquote className="text-[1.35rem] font-medium leading-snug tracking-[-0.015em] text-white [text-wrap:pretty] sm:text-[2.1rem] sm:leading-[1.25]">
                {pull.body}
              </blockquote>
              <ReviewMeta r={pull} />
            </figure>
            <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
              {otherReviews.slice(0, 2).map((r) => (
                <ReviewNote key={r.author} r={r} />
              ))}
            </div>
            <details className="mt-10">
              <summary className="mm-link w-fit cursor-pointer py-1">{otherReviews.length - 2} more reviews</summary>
              <div className="mt-6 grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-3">
                {otherReviews.slice(2).map((r) => (
                  <ReviewNote key={r.author} r={r} />
                ))}
              </div>
            </details>
            <p className="mt-6 text-murmur-text-2">
              Real reviews, as written. Translations are ours.{" "}
              <a href={MURMUR.writeReviewUrl} target="_blank" rel="noopener noreferrer" className="mm-link">
                Write your own
              </a>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-0 bg-murmur-top">
          <div className="page-shell grid grid-cols-1 gap-x-20 gap-y-8 py-16 sm:py-28 lg:grid-cols-[0.75fr_1.25fr]">
            <h2 id="faq-title" className="mm-h2">Questions</h2>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {faqItems.map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-4 text-lg font-semibold leading-snug text-white hover:text-lilac [&::-webkit-details-marker]:hidden">
                    <h3 className="[text-wrap:balance]">{item.question}</h3>
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mt-0.5 h-5 w-5 shrink-0 text-lilac transition-transform group-open:rotate-45 motion-reduce:transition-none">
                      <path d="M12 4v16M4 12h16" />
                    </svg>
                  </summary>
                  <div className="max-w-[60ch] pb-6 leading-relaxed text-murmur-text-2 [text-wrap:pretty]">
                    <p>{item.answer}</p>
                    {item.link && (
                      <Link href={item.link.href} className="mm-link mt-3 inline-block">
                        {item.link.label}
                      </Link>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSE: the same lake */}
        <section aria-labelledby="close-title" className="mm-close">
          <div className="page-shell py-24 sm:py-36">
            <h2 id="close-title" className="mm-h2 max-w-[12ch]">Try it on your next clip</h2>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Download className="w-full sm:w-auto" />
              <p className="w-full text-[0.95rem] text-white">Free to start. For iPhone with iOS 26 or later.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter variant="murmur" />
    </div>
  );
}
