import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Familjen_Grotesk, Fredoka, Nunito } from "next/font/google";
import { SloomoWordmark } from "@/components/sloomo/wordmark";
import { HomeAudioProvider, LalaPlay, MurmurClip, SloomoNight, Tracklist } from "@/components/home/home-audio";
import { SiteFooter } from "@/components/site-footer";
import { reviews, type Review } from "@/lib/reviews";
import { Cloud, Hill } from "@/components/sloomo/moonlit";
import { CONTACT_EMAIL, MURMUR, SERENADA, SITE_URL, SLOOMO, STUDIO_NAME, STUDIO_PREVIEW } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Murmur Apps: AI Music, Song and Sleep Apps for iPhone" },
  description:
    "Murmur makes royalty-free music for your videos, Lala sings a song about anything you type, and Sloomo plays rain and bedtime stories. Three private iPhone apps.",
  alternates: { canonical: `${SITE_URL}/` },
  // A page's openGraph replaces the layout's completely, so the shared image has to be repeated here.
  openGraph: {
    type: "website",
    siteName: STUDIO_NAME,
    locale: "en_US",
    images: [STUDIO_PREVIEW],
    title: "Murmur Apps: Murmur, Lala and Sloomo for iPhone",
    description:
      "Music for your videos, a song for a friend, rain for your night. Three iPhone apps by one developer in Germany.",
    url: `${SITE_URL}/`,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f2f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e12" },
  ],
  colorScheme: "light dark",
};

/** The studio's own voice. Each app band keeps its app's type (Inter for Murmur, serif for Lala, Fredoka/Nunito for Sloomo). */
const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-home", display: "swap" });
/** Sloomo's own type, as on the Sloomo page. */
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-sl-display", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-sl-body", display: "swap" });

/** Old links like murmurapps.com/#faq pointed at sections of the Murmur page, which now lives at /murmur/. */
const MURMUR_SECTION_IDS = ["how", "score", "moments", "story-worlds", "live", "presets", "use-cases", "export", "library", "pro", "faq"];
const legacyHashRedirect = `(function(){var h=location.hash.slice(1);if(${JSON.stringify(MURMUR_SECTION_IDS)}.indexOf(h)>-1)location.replace("/murmur/#"+h);})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // WebSite gives Google the site name it shows above the result.
    { "@type": "WebSite", name: STUDIO_NAME, url: `${SITE_URL}/` },
    {
      "@type": "Organization",
      name: STUDIO_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-192.png`,
      email: CONTACT_EMAIL,
      sameAs: ["https://www.tiktok.com/@murmur0827", SERENADA.tiktokUrl, "https://www.instagram.com/murmurmusicai"],
    },
  ],
};

/** Three real Murmur reviews, as written: one set large, two as notes beside it. The rest are on the Murmur page. */
const murmurReviews = reviews.filter((r) => r.app === "Murmur");
const pull = murmurReviews.find((r) => r.title === "It looked good, so I bought it") ?? murmurReviews[0];
const notes = murmurReviews.filter((r) => r !== pull).slice(0, 2);

function ReviewMeta({ r, stars = false }: { r: Review; stars?: boolean }) {
  return (
    <>
      {r.original && (
        <details className="group mt-4 text-sm text-st-muted">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 select-none [&::-webkit-details-marker]:hidden">
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 transition-transform group-open:rotate-90" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.5 4.5 13 10l-5.5 5.5" />
            </svg>
            Translated from {r.original.language} by us · show original
          </summary>
          <div lang={r.original.lang} className="mt-2 whitespace-pre-line leading-relaxed">
            <p className="font-semibold">{r.original.title}</p>
            <p className="mt-1">{r.original.body}</p>
          </div>
        </details>
      )}
      {r.note && <p className="mt-3 text-sm text-st-muted">{r.note}</p>}
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-st-muted">
        {stars && <Stars rating={r.rating} />}
        {r.author} · {r.country} · {r.date}
      </figcaption>
    </>
  );
}

function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-1 text-[#d99a00]" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i <= rating ? "" : "opacity-25"}`} aria-hidden="true">
          <path
            fill="currentColor"
            d="M10 1.8l2.47 5.3 5.8.68-4.29 3.95 1.15 5.73L10 14.6l-5.13 2.86 1.15-5.73L1.73 7.78l5.8-.68L10 1.8z"
          />
        </svg>
      ))}
    </span>
  );
}

export default function StudioHome() {
  return (
    <div
      className={`theme-studio home-frame ${familjen.variable} ${fredoka.variable} ${nunito.variable} flex min-h-screen flex-col bg-st-bg text-st-ink`}
    >
      <script dangerouslySetInnerHTML={{ __html: legacyHashRedirect }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header>
        <div className="page-shell flex items-center justify-between gap-4 py-5">
          <Link href="/" className="text-xl font-semibold tracking-[-0.02em]">
            Murmur Apps
          </Link>
          <nav className="flex items-center gap-5 text-[0.95rem] font-medium text-st-ink-2 sm:gap-8" aria-label="Main">
            <a href="#murmur" className="home-navlink">Murmur</a>
            <a href="#lala" className="home-navlink">Lala</a>
            <a href="#sloomo" className="home-navlink">Sloomo</a>
            <a href="#reviews" className="home-navlink hidden sm:inline">Reviews</a>
          </nav>
        </div>
      </header>

      <HomeAudioProvider>
        <main className="flex-1 [&_:is(h1,h2,h3)]:[text-wrap:balance] [&_:is(p,li,figcaption,blockquote)]:[text-wrap:pretty]">
          {/* THE SLEEVE: what the studio makes, and one real sound from each app */}
          <section className="page-shell grid grid-cols-1 gap-10 pb-16 pt-8 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 lg:pb-24 lg:pt-20">
            <div>
              <h1 className="text-[2.05rem] font-semibold leading-[1.06] tracking-[-0.035em] [&>span]:block sm:text-6xl lg:text-[4.35rem] lg:leading-[1.02]">
                <span>Music for your video.</span> <span>A song for a friend.</span> <span>Rain for tonight.</span>
              </h1>
              <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-st-ink-2 sm:text-xl">
                Three iPhone apps by {STUDIO_NAME}, one developer in Germany. They work on the phone itself, and none of
                them asks you to make an account.
              </p>
            </div>
            <div>
              <p className="mb-3 text-[0.95rem] text-st-muted">Press play: one real sound from each app.</p>
              <Tracklist />
            </div>
          </section>

          {/* MURMUR: deep space, the lake clip with the score Murmur wrote for it */}
          <section id="murmur" className="home-murmur scroll-mt-4" aria-labelledby="murmur-name">
            <div className="page-shell grid grid-cols-1 gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
              <div className="order-2 lg:order-1">
                <MurmurClip />
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-3.5">
                  <img src="/icon-192.png" alt="" width={56} height={56} className="h-14 w-14 rounded-[28%]" />
                  <h2 id="murmur-name" className="text-3xl font-black tracking-[0.18em] text-lilac sm:text-4xl">
                    MURMUR
                  </h2>
                </div>
                <p className="mt-6 text-2xl font-bold leading-snug text-white sm:text-[1.75rem]">
                  Soundtracks for your videos, written on your iPhone.
                </p>
                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-murmur-text-2 sm:text-lg">
                  Pick a clip or a photo and Murmur composes an instrumental that fits it, exactly as long as the video.
                  The music is royalty-free for Reels, YouTube and games. You can also steer a mix live, or export WAV.
                </p>
                <p className="mt-4 text-sm text-murmur-muted">On the App Store. Free to try; Pro is a one-time purchase.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
                  <a href={MURMUR.appStoreUrl} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-murmur">
                    Download on the App Store
                  </a>
                  <Link href={MURMUR.path} className="home-textlink text-lilac">
                    More about Murmur <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* LALA: the Songbook, a song sheet you can play */}
          <section id="lala" className="theme-serenada home-lala scroll-mt-4 bg-sr-paper text-sr-ink" aria-labelledby="lala-name">
            <div className="page-shell grid grid-cols-1 gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
              <div className="lg:order-2">
                <div className="flex items-center gap-3.5">
                  <img src="/lala/icon.webp" alt="" width={56} height={56} className="h-14 w-14 rounded-[28%]" />
                  <h2 id="lala-name" className="font-serif text-4xl font-extrabold tracking-tight">
                    Lala
                  </h2>
                </div>
                <p className="mt-6 font-serif text-[1.75rem] font-bold leading-snug sm:text-[2rem]">
                  Type anything and hear it sung.
                </p>
                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-sr-ink-soft sm:text-lg">
                  Your cat, your Monday, a friend&rsquo;s birthday. Lala writes the words and sings them, vocals and
                  all, in 23 languages, on the phone itself. You pay {SERENADA.price} once and the app is yours.
                </p>
                <p className="mt-4 text-sm font-semibold text-sr-ink">Needs an iPhone 15 Pro or newer.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
                  {SERENADA.IS_RELEASED ? (
                    <a href={SERENADA.appStoreUrl} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-lala">
                      Download on the App Store
                    </a>
                  ) : (
                    <a href={SERENADA.waitlistMailto} className="home-btn home-btn-lala">
                      Email us for a TestFlight invite
                    </a>
                  )}
                  <Link href={SERENADA.path} className="home-textlink text-sr-verm">
                    More about Lala <Arrow />
                  </Link>
                </div>
              </div>

              <figure className="home-songsheet lg:order-1">
                <div className="flex items-start gap-5 sm:gap-7">
                  <div className="home-cover" aria-hidden="true">
                    <span className="absolute left-[18%] top-[20%] h-[30%] w-[40%] rounded-lg bg-[#f2b632]" />
                    <span className="absolute left-[30%] top-[32%] h-[36%] w-[46%] rounded-lg bg-[#f6efe3]" />
                    <span className="absolute left-[26%] top-[28%] h-[42%] w-[30%] rounded-lg bg-[#e8452c]" />
                    <span className="absolute -bottom-[14%] -right-[10%] h-[46%] w-[46%] rounded-full bg-[#e8452c]" />
                  </div>
                  <figcaption className="min-w-0 flex-1 pt-1">
                    <span className="block font-serif text-2xl font-extrabold leading-tight sm:text-3xl">Luna, 5 AM</span>
                    <span className="mt-1 block text-sm text-sr-ink-soft sm:text-base">
                      A song about a cat who screams at five in the morning.
                    </span>
                  </figcaption>
                </div>
                <div className="mt-6">
                  <LalaPlay />
                </div>
                <blockquote className="mt-7 border-t border-sr-line pt-6 font-serif text-base leading-[1.6] min-[400px]:text-[1.1rem] sm:text-2xl">
                  Oh Luna, Luna, let me sleep
                  <br />
                  Five more minutes, not a peep
                  <br />
                  You rule this house, we both know why
                  <br />
                  My little alarm clock with green eyes
                </blockquote>
                <p className="mt-4 text-sm text-sr-ink-soft">The chorus, as Lala wrote it.</p>
              </figure>
            </div>
          </section>

          {/* SLOOMO: the Sloomo page’s moonlit sky, with Pip and a moon button */}
          <section id="sloomo" className="home-sloomo scroll-mt-4" aria-labelledby="sloomo-name">
            <div aria-hidden="true" className="home-stars pointer-events-none absolute inset-0" />
            <Cloud className="-right-6 top-10 w-28 sm:right-[4%] sm:top-16 sm:w-40" />
            <Cloud className="bottom-24 left-[44%] hidden w-28 lg:block" />
            <Hill shape="b" fill="#55509f" className="bottom-0 h-20 sm:h-32" />
            <Hill shape="c" fill="#2c2a66" className="-bottom-px h-12 sm:h-20" />
            <div className="page-shell relative grid grid-cols-1 gap-8 pb-28 pt-16 sm:pb-44 sm:pt-24 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
              <div>
                <div className="flex items-center gap-3.5">
                  <img src="/sloomo/icon.webp" alt="" width={56} height={56} className="h-14 w-14 rounded-[28%]" />
                  <SloomoWordmark as="h2" id="sloomo-name" className="text-[2.6rem]" />
                </div>
                <p className="home-sl-display mt-6 max-w-[16ch] text-[2.2rem] font-semibold leading-[1.08] sm:text-5xl">
                  Pip the sloth goes to bed with you.
                </p>
                <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-sl-soft">
                  Mix rain, ocean or a crackling fire, put on a slow bedtime story, and fall asleep next to a sloth who
                  dozes off too. Free to start, with Sloomo Pro at {SLOOMO.priceYear} a year if you want every sound
                  and story.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
                  {SLOOMO.IS_RELEASED ? (
                    <a href={SLOOMO.appStoreUrl} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-sloomo">
                      Download on the App Store
                    </a>
                  ) : (
                    <p className="home-sl-display text-2xl font-semibold">Coming soon to the App Store</p>
                  )}
                  <Link href={SLOOMO.path} className="home-textlink text-sl-moon">
                    More about Sloomo <Arrow />
                  </Link>
                </div>
                <p className="mt-4 text-sm text-sl-soft">
                  {SLOOMO.IS_RELEASED
                    ? "On the App Store · iPhone, iOS 26 or later"
                    : "iPhone, iOS 26 or later"}
                </p>
              </div>
              <div className="lg:pt-6">
                <SloomoNight />
              </div>
            </div>
          </section>

      {/* REVIEWS: three real ones, as written: one set as the quote, two as plain notes */}
      <section id="reviews" className="page-shell scroll-mt-4 pb-10 pt-20 sm:pt-28" aria-labelledby="reviews-title">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="reviews-title" className="text-xl font-semibold leading-snug tracking-[-0.015em] sm:text-2xl">
            What Murmur users wrote on the App Store
          </h2>
          <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
            <Link href={`${MURMUR.path}#reviews`} className="home-textlink text-st-ink">
              All reviews <Arrow />
            </Link>
            <a href={MURMUR.writeReviewUrl} target="_blank" rel="noopener noreferrer" className="home-textlink text-st-ink">
              Write one <Arrow />
            </a>
          </div>
        </div>
        <figure className="mt-10 sm:mt-14">
          <blockquote className="mb-8 text-[2rem] font-semibold leading-[1.16] tracking-[-0.03em] sm:text-[2.6rem] lg:text-[3.25rem] lg:leading-[1.1]">
            <p>{pull.title}</p>
            <p className="mt-[0.3em] max-w-[40ch] whitespace-pre-line font-medium text-st-muted">{pull.body}</p>
          </blockquote>
          <ReviewMeta r={pull} stars />
        </figure>
        <ul className="mt-16 grid grid-cols-1 gap-12 sm:mt-20 md:grid-cols-2 md:gap-16">
          {notes.map((r) => (
            <li key={r.author + r.date}>
              <figure>
                <blockquote className="max-w-[58ch] text-base leading-relaxed text-st-muted">
                  <p className="font-semibold text-st-ink-2">{r.title}</p>
                  <p className="mt-1 whitespace-pre-line">{r.body}</p>
                </blockquote>
                <ReviewMeta r={r} />
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* SIGN-OFF: a short note from the developer */}
      <section className="page-shell pb-20 pt-12 sm:pb-28" aria-labelledby="studio-title">
        <div className="grid grid-cols-1 gap-6 border-t border-st-line pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <h2 id="studio-title" className="max-w-[18ch] text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
            I make these apps on my own, in Germany.
          </h2>
          <p className="max-w-[46ch] text-base leading-relaxed text-st-ink-2 sm:text-lg">
            Murmur and Lala are a one-time purchase.{" "}
            {SLOOMO.IS_RELEASED
              ? "Sloomo is free, with an optional subscription."
              : "Sloomo is coming soon. It will be free, with an optional subscription."}{" "}
            Questions, bugs or ideas: write to me at{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=Hello`} className="home-inline-link">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
        </main>
      </HomeAudioProvider>

      <SiteFooter variant="studio" />
    </div>
  );
}
