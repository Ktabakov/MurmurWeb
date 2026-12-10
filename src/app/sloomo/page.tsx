import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { SloomoWordmark } from "@/components/sloomo/wordmark";
import { Fredoka, Nunito } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { Band, Cloud, Hill, Star, Tree } from "@/components/sloomo/moonlit";
import { NightAudioProvider } from "@/components/sloomo/night-audio";
import { NightHero, SoundsBand, StorySample } from "@/components/sloomo/night-parts";
import { Phone } from "@/components/sloomo/phone";
import { Pip } from "@/components/sloomo/pip";
import { ForestScene, SkyScene, StoryScene, VillageScene } from "@/components/sloomo/scenes";
import { SITE_URL, SLOOMO } from "@/lib/site";
import { LINK_PREVIEW } from "@/lib/sloomo-art";

const PAGE_URL = `${SITE_URL}/sloomo/`;

export const metadata: Metadata = {
  title: { absolute: "Sloomo: Sleep Sounds & Bedtime Stories for iPhone" },
  description:
    "Mix rain, ocean, fire and brown noise, hear calm bedtime stories, and fall asleep with Pip the sloth. A private sleep sounds app for iPhone, free to start.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    siteName: "Sloomo",
    title: "Sloomo: sleep like a sloth",
    description:
      "Cozy sounds, bedtime stories and Pip, who falls asleep with you. Nothing leaves your phone.",
    url: PAGE_URL,
    images: [{ url: `${SITE_URL}${LINK_PREVIEW}`, width: 1200, height: 630, alt: "Pip the sloth asleep on a cloud in front of the moon: Sleep like a sloth" }],
  },
  twitter: { card: "summary_large_image", images: [`${SITE_URL}${LINK_PREVIEW}`] },
  icons: { apple: "/sloomo/apple-icon.png" },
  // Smart App Banner only once the app is live.
  ...(SLOOMO.IS_RELEASED ? { itunes: { appId: SLOOMO.appId } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#f2a27e",
  colorScheme: "dark",
};

/** The app's own type: Fredoka for headings, Nunito for text (app/Sloomo/Resources/Fonts). */
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-sl-display", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-sl-body", display: "swap" });

/** The app's story list (app/Sloomo/Resources/Stories/stories.json), minutes in Grandpa's voice. */
const stories = [
  { title: "A Visit from St. Nicholas", author: "Clement Clarke Moore", min: 3, free: true },
  { title: "Down the Rabbit-Hole", author: "Lewis Carroll", min: 10, free: true },
  { title: "Two Warm Christmases", author: "Charles Dickens", min: 12, free: false },
  { title: "Briar Rose", author: "The Brothers Grimm", min: 9, free: false },
  { title: "The Road of Yellow Brick", author: "L. Frank Baum", min: 11, free: false },
  { title: "The Garden of the Future", author: "H. G. Wells", min: 10, free: false },
  { title: "The Raven & Annabel Lee", author: "Edgar Allan Poe", min: 10, free: false },
];

/** Pip through one night (the same Lottie moods the app plays at those moments). */
const night = [
  { mood: "sleepy" as const, time: "22:30", text: "A big yawn when it’s bedtime." },
  { mood: "sleeping" as const, time: "All night", text: "Asleep on the pillow while your sounds play." },
  { mood: "waving" as const, time: "07:00", text: "A little wave when you wake up." },
];

const faq: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is it really free?",
    a: (
      <>
        Yes. Free forever: 11 sounds, 2 dream worlds, 2 bedtime stories, 9 mixes, alarms, the snore check
        and your sloth. No ads and no account. Sloomo Pro adds every sound, every story in several voices, the
        whole music library and new dream worlds, added regularly.
      </>
    ),
  },
  {
    q: "Does it record me at night?",
    a: (
      <>
        Only if you turn on snore check, and it is off until you do. Then Sloomo uses the microphone to notice
        snores and sleep-talk with Apple&rsquo;s sound recognition, on your iPhone. The clips stay on the phone,
        are left out of backups, and are deleted after 7 days, or whenever you tap &ldquo;Delete all
        clips&rdquo;. Nothing leaves your phone. Details in the{" "}
        <Link href={SLOOMO.privacyPath} className="font-semibold text-sl-moon underline-offset-2 hover:underline">
          privacy policy
        </Link>
        .
      </>
    ),
  },
  {
    q: "Does it track my sleep or give me a score?",
    a: (
      <>
        No. Sloomo has no sensors and doesn&rsquo;t pretend to. It knows what you played and, if you turn
        snore check on, when it heard a snore. There are no sleep scores and no grades. Sloomo is for
        relaxing; it is not a medical device.
      </>
    ),
  },
  {
    q: "Which iPhones does it work on?",
    a: <>Any iPhone with iOS 26 or later.</>,
  },
  {
    q: "Does it work offline?",
    a: (
      <>
        Yes. The free sounds and stories are inside the app. Pro sounds and stories download once from
        Apple, then they play offline too.
      </>
    ),
  },
  {
    q: "Which languages?",
    a: (
      <>
        The app speaks English, German, French, Spanish, Italian, Portuguese (Brazil), Dutch, Japanese,
        Korean and Chinese (Simplified). The bedtime stories are read in English.
      </>
    ),
  },
  {
    q: "Are the story voices real people?",
    a: (
      <>
        No. Grandpa and Melisa are AI voices. The stories are classics in the public
        domain, shortened and adapted for bedtime.
      </>
    ),
  },
  {
    q: "How much is Pro, and how do I cancel?",
    a: (
      <>
        {SLOOMO.priceYear} a year with a 7-day free trial, or {SLOOMO.priceMonth}{" "}
        a month (or the local
        price in your country). Sloomo reminds you before the trial ends if notifications are on. Cancel any
        time in your iPhone&rsquo;s Settings → your name → Subscriptions, or from Sloomo&rsquo;s Settings.
      </>
    ),
  },
  {
    q: "When can I get it?",
    a: SLOOMO.IS_RELEASED ? (
      <>It&rsquo;s on the App Store now.</>
    ) : (
      <>
        Soon. Sloomo is coming to the App Store for iPhones with iOS 26 or later.
      </>
    ),
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: SLOOMO.storeName,
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS 26 or later",
  url: PAGE_URL,
  ...(SLOOMO.IS_RELEASED
    ? { downloadUrl: SLOOMO.appStoreUrl, sameAs: [SLOOMO.appStoreUrl], offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } }
    : {}),
  image: `${SITE_URL}${LINK_PREVIEW}`,
  description:
    "Cozy sleep sounds with a sloth who sleeps along: rain, ocean, fire and brown noise in a mixer, calm bedtime stories, and a morning card. Private by design.",
  inLanguage: ["en", "de", "fr", "es", "it", "pt-BR", "nl", "ja", "ko", "zh-Hans"],
  publisher: { "@type": "Organization", name: "Murmur Apps", url: `${SITE_URL}/` },
};

/** The four lines from the last App Store screenshot. */
const promises: { text: string; icon: React.ReactNode }[] = [
  {
    text: "No account, no ads",
    icon: <><circle cx="12" cy="8" r="3.6" /><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6M3.5 3.5l17 17" /></>,
  },
  {
    text: "Works offline",
    icon: <><path d="M4 12.5v5.8A1.7 1.7 0 0 0 5.7 20h12.6a1.7 1.7 0 0 0 1.7-1.7v-5.8" /><path d="M12 4v11M7.5 10.8 12 15.3l4.5-4.5" /></>,
  },
  {
    text: "A free sound every week",
    icon: <><rect x="3.5" y="9" width="17" height="11.5" rx="2" /><path d="M2.8 9h18.4M12 9v11.5M12 9c-1.6-4.6-6.2-5-6.2-2.2C5.8 8.6 9 9 12 9Zm0 0c1.6-4.6 6.2-5 6.2-2.2C18.2 8.6 15 9 12 9Z" /></>,
  },
  {
    text: "Private by design",
    icon: <><path d="M12 2.8l7.5 3v5.6c0 4.6-3.2 8.4-7.5 9.8-4.3-1.4-7.5-5.2-7.5-9.8V5.8z" /><path d="M8.6 12.2l2.4 2.4 4.5-4.8" /></>,
  },
];

function LineIcon({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

function PrimaryCta({ tone = "moon" }: { tone?: "moon" | "plum" | "hero" }) {
  const look = {
    moon: "bg-sl-moon text-sl-ink transition-opacity hover:opacity-90",
    plum: "bg-sl-plum text-sl-cream transition-opacity hover:opacity-90",
    hero: "sl-hero-cta",
  }[tone];
  const base = `inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-extrabold ${look}`;
  return SLOOMO.IS_RELEASED ? (
    <a href={SLOOMO.appStoreUrl} target="_blank" rel="noopener noreferrer" className={base}>
      Download on the App Store
    </a>
  ) : (
    <p className="font-display text-2xl font-bold leading-tight sm:text-3xl">Coming soon to the App Store</p>
  );
}

const h2 = "font-display text-[2.6rem] font-bold leading-[1.05] tracking-[-0.01em] sm:text-6xl";
const lede = "mt-5 max-w-[50ch] text-lg leading-relaxed text-sl-cream/90 sm:text-xl sm:leading-relaxed";

/** What Pip sees on the first tap: just the rain, like the phone in the hero. */
const tonight = { rain: 0.7, fireplace: 0, ocean: 0 };

export default function SloomoPage() {
  return (
    <div className={`theme-sloomo ${fredoka.variable} ${nunito.variable} sl-type flex min-h-screen flex-col overflow-x-clip bg-sl-night text-sl-text`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <NightAudioProvider startLevels={tonight}>
        <main className="flex-1 [&_:is(h1,h2,h3)]:[text-wrap:balance] [&_:is(p,dd,li)]:[text-wrap:pretty]">
          {/* DUSK: three real screens; play on the middle phone starts the rain and night falls */}
          <NightHero
            header={
              <header className="page-shell flex items-center justify-between gap-4 py-4 sm:py-5">
                <Link href={SLOOMO.path} className="flex items-center gap-2.5">
                  <img src="/sloomo/icon.webp" alt="" width={40} height={40} className="h-10 w-10 rounded-[28%]" />
                  <SloomoWordmark className="text-[1.7rem]" />
                </Link>
                <nav className="sl-hero-nav flex items-center gap-5 text-base font-bold sm:gap-7" aria-label="Sloomo">
                  <a href="#features" className="hidden underline-offset-4 hover:underline sm:inline">Features</a>
                  <a href="#private" className="hidden underline-offset-4 hover:underline sm:inline">Privacy</a>
                  <a href="#faq" className="underline-offset-4 hover:underline">FAQ</a>
                  <Link href="/" className="underline-offset-4 hover:underline">All apps</Link>
                </nav>
              </header>
            }
          >
            <h1 className="font-display text-[3.9rem] font-bold leading-[0.98] tracking-[-0.015em] sm:text-[5.4rem] lg:text-[5.2rem] xl:text-[6rem]">
              Sleep like a&nbsp;sloth
            </h1>
            <p className="mt-5 max-w-[30ch] text-xl font-semibold leading-snug sm:text-2xl sm:leading-snug">
              Cozy sounds, bedtime stories and Pip, who falls asleep with you.
            </p>
            <div className="mt-8">
              <PrimaryCta tone="hero" />
            </div>
          </NightHero>

          {/* SOUNDS: the band takes the colour of the mix */}
          <SoundsBand>
            <h2 id="sounds-title" className={h2}>Mix your own night</h2>
            <p className={lede}>
              Mix sleep sounds like rain, ocean, a crackling fire, forest, wind and brown noise. Set each one as loud as you like, and the
              sleep timer fades them out softly.
            </p>
            <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-sl-cream/90">
              Try it here with the app&rsquo;s own sounds. The loudest one picks Pip&rsquo;s room: the rainy
              window, the fireplace, or a raft at sea.
            </p>
          </SoundsBand>

          {/* STORIES */}
          <Band color="#3d3a88" shape="b" labelledBy="stories-title" scene={<StoryScene />} className="pb-64 pt-16 sm:pb-72 sm:pt-24 lg:pb-[29vw]">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <Phone screen="stories" sizes="330px" className="order-last mx-auto w-full max-w-[290px] -rotate-3 sm:max-w-[330px] lg:order-first" />
              <div>
                <h2 id="stories-title" className={h2}>Bedtime stories, read aloud</h2>
                <p className={lede}>
                  Classic tales cut for bedtime and read slowly, with your sounds playing underneath. Choose Grandpa or
                  Melisa.
                </p>
                <figure className="mt-10">
                  <blockquote className="font-display max-w-[24ch] text-[1.7rem] font-medium leading-snug text-sl-moon sm:text-[2.1rem] sm:leading-snug">
                    &rsquo;Twas the night before Christmas, when all through the house not a creature was stirring, not
                    even a mouse;
                  </blockquote>
                  <figcaption className="mt-4 text-base text-sl-cream/90">A Visit from St. Nicholas, free in the app. Read by an AI voice.</figcaption>
                  <div className="mt-5">
                    <StorySample />
                  </div>
                </figure>
              </div>
            </div>
            <ul className="mt-16 grid grid-cols-1 gap-x-8 sm:mt-24 sm:grid-cols-2 lg:grid-cols-4">
              {stories.map((st) => (
                <li key={st.title} className="flex items-baseline justify-between gap-4 border-t border-sl-cream/25 py-4">
                  <span>
                    <span className="font-bold">{st.title}</span>
                    <span className="block text-sm text-sl-cream/85">{st.author}, {st.min} min</span>
                  </span>
                  <span className={`shrink-0 text-sm font-bold ${st.free ? "text-sl-moon" : "text-sl-cream/85"}`}>
                    {st.free ? "Free" : "Pro"}
                  </span>
                </li>
              ))}
            </ul>
          </Band>

          {/* PIP: the room, the wardrobe, and one night */}
          <Band color="#1f5a43" shape="c" labelledBy="pip-title" scene={<ForestScene />} className="pb-64 pt-16 sm:pb-72 sm:pt-24 lg:pb-[27vw]">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <h2 id="pip-title" className={h2}>A sloth who sleeps along</h2>
                <p className={lede}>
                  Pip goes to bed when you do. Pick a cap and pyjamas, and fill the corner with little things you find
                  along the way.
                </p>
                <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-sl-cream/90">
                  Set a bedtime, a gentle reminder and a wake-up alarm. Miss a night and Pip just sleeps in.
                </p>
              </div>
              <div className="relative mx-auto w-full max-w-[540px]">
                <Phone screen="pip" sizes="(min-width: 640px) 310px, 54vw" className="w-[57%] -rotate-3" />
                <Phone screen="wardrobe" sizes="(min-width: 640px) 280px, 49vw" className="absolute right-0 top-[12%] w-[51%] rotate-[5deg]" />
              </div>
            </div>
            <ol className="mt-20 grid grid-cols-1 gap-10 sm:mt-28 sm:grid-cols-3 sm:gap-6">
              {night.map((n) => (
                <li key={n.time} className="flex items-center gap-5 sm:flex-col sm:gap-0 sm:text-center">
                  <Pip mood={n.mood} className="aspect-square w-32 shrink-0 sm:w-full sm:max-w-[220px]" />
                  <div>
                    <p className="font-display text-2xl font-semibold text-sl-moon sm:mt-2">{n.time}</p>
                    <p className="mt-1 max-w-[24ch] text-lg text-sl-cream/90">{n.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Band>

          {/* MORNING: snore check, and what stays on the phone */}
          <Band
            color="#262b6c"
            shape="a"
            id="private"
            labelledBy="private-title"
            scene={<VillageScene />}
            className="grid grid-cols-1 items-center gap-14 pb-64 pt-16 sm:pb-72 sm:pt-24 lg:pb-[25vw] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20"
          >
            <div>
              <h2 id="private-title" className={h2}>Did you snore last night?</h2>
              <p className={lede}>
                Turn on snore check and the morning card tells you, with clips you can play back. It runs on your iPhone
                with Apple&rsquo;s built-in sound recognition.
              </p>
              <p className="mt-7 inline-flex items-center gap-3 rounded-full bg-sl-cream py-3 pl-4 pr-6 text-lg font-extrabold text-sl-plum">
                <LineIcon className="h-6 w-6 shrink-0">
                  <rect x="4.5" y="10.5" width="15" height="10" rx="3" />
                  <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
                </LineIcon>
                Nothing leaves your phone
              </p>
              <ul className="mt-8 max-w-[54ch] space-y-3 text-lg leading-relaxed text-sl-cream/90">
                <li><strong className="font-bold text-sl-cream">Off until you turn it on.</strong> Switch it off any time, or just for tonight.</li>
                <li><strong className="font-bold text-sl-cream">Clips stay on the phone,</strong> are left out of backups and are gone after 7 days.</li>
                <li><strong className="font-bold text-sl-cream">A short night is never a bad grade.</strong> The card shows what you fell asleep to and asks how you feel.</li>
              </ul>
            </div>
            <Phone screen="morning" sizes="330px" className="mx-auto w-full max-w-[290px] rotate-3 sm:max-w-[330px]" />
          </Band>

          {/* PRICE + FAQ */}
          <Band color="#1d2145" shape="b" labelledBy="price-title" scene={<SkyScene />} className="pb-40 pt-16 sm:pb-56 sm:pt-24">
            <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 id="price-title" className={h2}>Free stays free</h2>
                <p className={lede}>
                  Use the free version every night, for as long as you like. Pro is there if you&rsquo;d like more, with
                  a reminder before the trial ends.
                </p>
              </div>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] bg-sl-cream p-6 text-sl-plum sm:p-7">
                  <dt className="font-display text-xl font-semibold">Free forever</dt>
                  <dd className="font-display mt-1 text-4xl font-bold">€0</dd>
                  <dd className="mt-4 text-lg leading-relaxed">
                    11 sounds, 2 dream worlds, 2 bedtime stories, 9 mixes, alarms, snore check and your sloth.
                  </dd>
                </div>
                <div className="rounded-[28px] bg-sl-moon p-6 text-sl-ink sm:p-7">
                  <dt className="font-display text-xl font-semibold">Sloomo Pro</dt>
                  <dd className="font-display mt-1 text-4xl font-bold">
                    {SLOOMO.priceYear} <span className="text-xl font-semibold">a year</span>
                  </dd>
                  <dd className="mt-4 text-lg leading-relaxed">
                    7 days free, or {SLOOMO.priceMonth} a month. Every sound and story, the music library, and new dream
                    worlds, added regularly.
                  </dd>
                  <dd className="mt-3 text-base font-semibold opacity-80">
                    Early-bird launch price: join now and you keep it, even when prices go up for new members.
                  </dd>
                </div>
              </dl>
            </div>

            <div id="faq" className="mt-24 scroll-mt-8 grid grid-cols-1 gap-x-16 gap-y-8 sm:mt-32 lg:grid-cols-[0.8fr_1.2fr]">
              <h2 className={h2}>Questions</h2>
              <div className="divide-y divide-sl-cream/20 border-y border-sl-cream/20">
                {faq.map((item, i) => (
                  <details key={item.q} className="group py-5" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <LineIcon className="h-6 w-6 shrink-0 text-sl-moon transition-transform group-open:rotate-45 motion-reduce:transition-none">
                        <path d="M12 4v16M4 12h16" />
                      </LineIcon>
                    </summary>
                    <div className="mt-3 max-w-[65ch] text-lg leading-relaxed text-sl-cream/90">{item.a}</div>
                  </details>
                ))}
              </div>
            </div>
          </Band>

          {/* DAWN: Pip waves from the hill */}
          <section className="sl-dawn relative overflow-hidden" aria-labelledby="dawn-title">
            <Cloud className="left-[6%] top-[9rem] w-28 sm:w-44" />
            <Cloud className="right-[8%] top-[15rem] w-24 sm:w-36" />
            <Star className="left-[42%] top-[5rem] w-6 rotate-12 sm:w-8" />
            <Star className="right-[30%] top-[10rem] w-5 -rotate-12 sm:w-7" />
            <div className="page-shell relative grid grid-cols-1 items-end gap-x-16 pt-[23rem] sm:pt-[25rem] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="text-sl-plum lg:pb-48">
                <h2 id="dawn-title" className="font-display text-[3.2rem] font-bold leading-none tracking-[-0.015em] sm:text-[5rem]">
                  Just sleep. Nothing&nbsp;else.
                </h2>
                <ul className="mt-9 grid max-w-[620px] grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {promises.map((p) => (
                    <li key={p.text} className="flex items-center gap-3.5 text-lg font-extrabold sm:text-xl">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sl-cream">
                        <LineIcon className="h-6 w-6">{p.icon}</LineIcon>
                      </span>
                      {p.text}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <PrimaryCta tone="plum" />
                </div>
              </div>
              <div className="relative z-10 mx-auto w-full max-w-[460px] pb-8 sm:pb-12">
                <Pip mood="waving" label="Pip waving good morning" className="aspect-square w-full" />
              </div>
            </div>
            <Tree className="bottom-[6.5rem] left-[46%] hidden w-20 lg:block" />
            <Hill shape="c" fill="#55509f" className="bottom-0 h-28 sm:h-44" />
            <Hill shape="a" fill="#0e1024" className="-bottom-px h-10 sm:h-16" />
          </section>
        </main>
      </NightAudioProvider>

      <SiteFooter variant="sloomo" />
    </div>
  );
}
