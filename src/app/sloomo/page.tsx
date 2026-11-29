import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { PhoneShot } from "@/components/phone-shot";
import { SiteFooter } from "@/components/site-footer";
import { SloomoHeroPlayer } from "@/components/sloomo-hero-player";
import { CONTACT_EMAIL, SITE_URL, SLOOMO } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/sloomo/`;

export const metadata: Metadata = {
  title: { absolute: "Sloomo: Sleep Sounds & Stories for iPhone. Rain, white noise and a sleepy sloth" },
  description:
    "Cozy sleep sounds with a sloth who sleeps along. Mix rain, ocean, fire and brown noise, listen to calm bedtime stories, and get a little morning card. Private by design. Free to start.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    siteName: "Sloomo",
    title: "Sloomo — Pip the sloth goes to bed with you",
    description:
      "Rain, ocean, fire and brown noise in a pretty mixer, calm bedtime stories, and a sloth who sleeps along. Nothing you do at night leaves your iPhone.",
    url: PAGE_URL,
    images: [{ url: `${SITE_URL}/sloomo/icon-512.png`, width: 512, height: 512, alt: "Sloomo app icon" }],
  },
  twitter: { card: "summary", images: [`${SITE_URL}/sloomo/icon-512.png`] },
  icons: { apple: "/sloomo/apple-icon.png" },
  // Smart App Banner only once the app is live.
  ...(SLOOMO.IS_RELEASED ? { itunes: { appId: SLOOMO.appId } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#15182f",
  colorScheme: "dark",
};

/** Screens: muted Simulator captures (iPhone 17, English, 2026-11-28), 603×1311 webp. Re-take after big UI changes. */
const features = [
  {
    kicker: "Sounds",
    title: "Mix your own night",
    text: "Rain, ocean, a crackling fire, forest, wind and brown noise. Layer them in the mixer, set each volume, and let the sleep timer fade everything out softly.",
    shot: "/sloomo/screens/mixer.webp",
    alt: "Sloomo mixer: tonight's mix of rain at 70%, fireplace at 45% and brown noise at 30%, with Save as my mix and ready-made mixes",
  },
  {
    kicker: "Stories",
    title: "Bedtime stories, read slowly",
    text: "Classic tales read by two calm voices, Grandpa and Melisa, with your sounds playing underneath. “A Visit from St. Nicholas” and Alice’s “Down the Rabbit-Hole” are free.",
    shot: "/sloomo/screens/stories.webp",
    alt: "Sloomo bedtime stories: Christmas and fairy-tale sections with A Visit from St. Nicholas and Down the Rabbit-Hole marked Free",
  },
  {
    kicker: "Pip",
    title: "A sloth who sleeps along",
    text: "Pip yawns at bedtime, sleeps while you sleep and waves in the morning. Pick a cap and pyjamas, and fill Pip’s corner with little things you find along the way.",
    shot: "/sloomo/screens/sloth.webp",
    alt: "Sloomo sloth tab: Pip asleep in a cosy corner with a moon window, cap colours and pyjamas to choose",
  },
  {
    kicker: "Mornings",
    title: "A little card about your night",
    text: "In the morning Pip waves and shows what you fell asleep to. Tap how you feel, share the card if you like. A short night is never a bad grade.",
    shot: "/sloomo/screens/morning.webp",
    alt: "Sloomo morning card 'My rainy Friday': Pip waving above a blanket striped in the night's sounds, with Rested, Okay and Sleepy buttons",
  },
];

const faq: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is it really free?",
    a: (
      <>
        Yes. Free forever: 6 sounds, 2 long lullabies, 2 bedtime stories, 3 mixes, the bedtime routine and
        your sloth. No ads and no account. Sloomo Pro adds every sound, every story in both voices, the
        whole 20-minute music library and a new dream world every few weeks.
      </>
    ),
  },
  {
    q: "Does it record me at night?",
    a: (
      <>
        Only if you turn on night listening, and it is off until you do. Then Pip listens for snores and
        sleep-talk with Apple&rsquo;s sound recognition, on your iPhone. Short clips are kept on the phone,
        left out of backups, and deleted after 7 days, or whenever you tap &ldquo;Delete all clips&rdquo;.
        Nothing is uploaded. Details in the{" "}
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
        listening on, when it heard a snore. There are no sleep scores and no grades. Sloomo is for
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
        No. Grandpa and Melisa are AI voices, and the app says so. The stories are classics in the public
        domain, shortened and adapted for bedtime.
      </>
    ),
  },
  {
    q: "How much is Pro, and how do I cancel?",
    a: (
      <>
        {SLOOMO.priceYear} a year with a 7-day free trial, or {SLOOMO.priceMonth} a month (or the local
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
        Sloomo comes to the App Store in December 2026. Want to try it early on TestFlight? Email{" "}
        <a href={SLOOMO.waitlistMailto} className="font-semibold text-sl-moon underline-offset-2 hover:underline">
          {CONTACT_EMAIL}
        </a>{" "}
        with your iPhone model.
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
  description:
    "Cozy sleep sounds with a sloth who sleeps along: rain, ocean, fire and brown noise in a mixer, calm bedtime stories, and a morning card. Private by design.",
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Murmur Apps", url: `${SITE_URL}/` },
};

function PrimaryCta({ className = "" }: { className?: string }) {
  const base =
    "inline-flex items-center justify-center rounded-full bg-sl-moon px-7 py-4 text-base font-extrabold text-sl-ink transition-opacity hover:opacity-90";
  return SLOOMO.IS_RELEASED ? (
    <a href={SLOOMO.appStoreUrl} target="_blank" rel="noopener noreferrer" className={`${base} ${className}`}>
      Download on the App Store
    </a>
  ) : (
    <a href={SLOOMO.waitlistMailto} className={`${base} ${className}`}>
      Try it early on TestFlight
    </a>
  );
}

export default function SloomoPage() {
  return (
    <div className="theme-sloomo flex min-h-screen flex-col bg-sl-night font-rounded text-sl-text">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sticky top-0 z-40 border-b border-sl-line bg-sl-night/90 backdrop-blur-md">
        <div className="page-shell flex items-center justify-between gap-4 py-3">
          <Link href={SLOOMO.path} className="flex items-center gap-2.5">
            <img src="/sloomo/icon.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-[28%]" />
            <span className="text-xl font-extrabold tracking-tight">Sloomo</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm font-bold text-sl-soft sm:gap-6" aria-label="Sloomo">
            <Link href="/" className="hidden transition-colors hover:text-sl-moon md:inline">
              ← All apps
            </Link>
            <a href="#features" className="hidden transition-colors hover:text-sl-moon sm:inline">
              Features
            </a>
            <a href="#private" className="hidden transition-colors hover:text-sl-moon sm:inline">
              Privacy
            </a>
            <a href="#faq" className="hidden transition-colors hover:text-sl-moon sm:inline">
              FAQ
            </a>
            <a
              href={SLOOMO.IS_RELEASED ? SLOOMO.appStoreUrl : SLOOMO.waitlistMailto}
              className="rounded-full bg-sl-moon px-4 py-2 text-sm font-extrabold text-sl-ink transition-opacity hover:opacity-90"
            >
              {SLOOMO.IS_RELEASED ? "Get the app" : "TestFlight"}
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO */}
        <section className="bg-gradient-to-b from-sl-sky/50 to-sl-night">
          <div className="page-shell grid grid-cols-1 items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-20">
            <div>
              <p className="inline-flex rounded-full bg-sl-moon/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-sl-moon">
                Sleep sounds · bedtime stories · a sloth
              </p>
              <h1 className="mt-6 text-[2.8rem] font-extrabold leading-[1.04] tracking-tight sm:text-7xl">
                Pip the sloth goes to bed with you.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-sl-soft sm:text-xl">
                Mix rain, ocean, a crackling fire or brown noise, put on a calm bedtime story, and let Pip doze
                off while the sound slowly fades. Cozy, not clinical. Nothing you do at night leaves your iPhone.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PrimaryCta />
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-full border-2 border-sl-line px-7 py-3.5 text-base font-bold transition-colors hover:bg-white/5"
                >
                  See what&rsquo;s inside
                </a>
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-sl-soft">
                {SLOOMO.IS_RELEASED ? "On the App Store" : "Coming to the App Store in December"} · iPhone, iOS 26 or later
              </p>
              {!SLOOMO.IS_RELEASED && (
                <p className="mt-1.5 text-xs text-sl-soft">The TestFlight button opens an email. Tell us your iPhone model.</p>
              )}
            </div>
            <div className="mx-auto w-full max-w-[300px] lg:max-w-[340px]">
              <SloomoHeroPlayer
                src="/sloomo/screens/home.webp"
                alt="Sloomo home screen: Pip asleep on a pillow under a rainy window, tonight's mix of rain and fireplace, a play button and a sleep timer"
                frameClassName="border-[#0b0d1d] bg-[#0b0d1d] shadow-[0_30px_80px_-20px_rgba(244,213,141,0.35)]"
              />
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="page-shell scroll-mt-20 py-16 sm:py-24">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">A small bedtime ritual</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sl-soft">
            Sloomo isn&rsquo;t a dashboard. It&rsquo;s a few nice things to do before sleep, and a friend who
            doesn&rsquo;t mind when you stay up late.
          </p>
          <ul className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-10 xl:grid-cols-4">
            {features.map((f) => (
              <li key={f.title} className="flex flex-col">
                <p className="text-xs font-extrabold uppercase tracking-wider text-sl-moon">{f.kicker}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-sl-soft sm:text-base">{f.text}</p>
                <PhoneShot
                  src={f.shot}
                  alt={f.alt}
                  className="mx-auto mt-8 w-full max-w-[260px]"
                  frameClassName="border-[#0b0d1d] bg-[#0b0d1d]"
                />
              </li>
            ))}
          </ul>
        </section>

        {/* PRIVATE */}
        <section id="private" className="scroll-mt-20 border-y border-sl-line bg-sl-deep">
          <div className="page-shell grid grid-cols-1 gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-sl-moon">Private by design</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Your nights stay on your phone.</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-sl-soft">
                Want to know if you snore or talk in your sleep? Turn on night listening and Pip tells you in the
                morning. The listening happens on your iPhone, with Apple&rsquo;s built-in sound recognition.
                No account, no cloud, no recordings sent anywhere.
              </p>
            </div>
            <ul className="space-y-3 text-[15px] leading-relaxed text-sl-soft">
              <li className="rounded-2xl border border-sl-line bg-sl-card p-4">
                <span className="font-extrabold text-sl-text">Off until you turn it on.</span> Switch it off any time, or stop it for one night.
              </li>
              <li className="rounded-2xl border border-sl-line bg-sl-card p-4">
                <span className="font-extrabold text-sl-text">Short clips only,</span> kept on the phone, left out of backups, gone after 7 days.
              </li>
              <li className="rounded-2xl border border-sl-line bg-sl-card p-4">
                <span className="font-extrabold text-sl-text">No account, no ads.</span> Anonymous usage statistics can be switched off in Settings.
              </li>
            </ul>
          </div>
        </section>

        {/* PRICE */}
        <section className="page-shell py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-sl-line bg-sl-card p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-sl-moon">Honest pricing</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Free stays free.</h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-sl-soft">
                The free version is a whole sleep app, not a demo. Pro is there if you&rsquo;d like more, with a
                reminder before the trial ends and no tricks when you cancel.
              </p>
            </div>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-sl-line bg-sl-night p-5">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-sl-soft">Free forever</dt>
                <dd className="mt-2 text-2xl font-extrabold">€0</dd>
                <dd className="mt-2 text-sm leading-relaxed text-sl-soft">
                  6 sounds, 2 long lullabies, 2 bedtime stories, 3 mixes, your routine and your sloth.
                </dd>
              </div>
              <div className="rounded-2xl border-2 border-sl-moon bg-sl-night p-5">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-sl-moon">Sloomo Pro</dt>
                <dd className="mt-2 text-2xl font-extrabold">{SLOOMO.priceYear} / year</dd>
                <dd className="mt-2 text-sm leading-relaxed text-sl-soft">
                  7 days free, or {SLOOMO.priceMonth} a month. Every sound and story, the music library, a new dream
                  world every few weeks.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-sl-line bg-sl-deep">
          <div className="page-shell max-w-4xl py-16 sm:py-24">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Questions</h2>
            <div className="mt-10 divide-y divide-sl-line border-y border-sl-line">
              {faq.map((item, i) => (
                <details key={item.q} className="group py-5" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-extrabold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-sl-line text-lg leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="mt-3 max-w-3xl text-base leading-relaxed text-sl-soft">{item.a}</div>
                </details>
              ))}
            </div>

            <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-2xl font-extrabold">Goodnight from Pip.</p>
              <PrimaryCta />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="sloomo" />
    </div>
  );
}
