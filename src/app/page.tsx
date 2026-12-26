import Image from "next/image";
import type { Metadata, Viewport } from "next";
import { CONTACT_EMAIL, SERENADA, SITE_URL, SLOOMO, STUDIO_NAME, STUDIO_PREVIEW } from "@/lib/site";
import { Shell, Install, Record, Play, Word, Review, lake, cat } from "@/components/studio/shell";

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
export const viewport: Viewport = { themeColor: "#f8f6f0", colorScheme: "light" };
/** Old links like murmurapps.com/#faq pointed at sections of the Murmur page, which now lives at /murmur/. */
const MURMUR_SECTION_IDS = [
  "how",
  "score",
  "moments",
  "story-worlds",
  "live",
  "presets",
  "use-cases",
  "export",
  "library",
  "pro",
  "faq",
];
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
      sameAs: [
        "https://www.tiktok.com/@murmur0827",
        SERENADA.tiktokUrl,
        "https://www.instagram.com/murmurmusicai",
      ],
    },
  ],
};

const releases = [
  {
    app: "murmur",
    description: "Make music for your video.",
    src: lake,
    track: "Italian Golden Hour",
    art: "lofi",
    alt: "Black sound waves below an orange sun on lavender paper",
  },
  {
    app: "lala",
    description: "Turn your words into a song.",
    src: cat,
    track: "Luna, 5 AM",
    art: "cat-en",
    alt: "A singing cat beside a five o’clock alarm",
  },
] as const;

export default function StudioHome() {
  return (
    <Shell page="home">
      <script dangerouslySetInnerHTML={{ __html: legacyHashRedirect }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="ma-hidden">Murmur Apps. Music, songs and sleep sounds for iPhone.</h1>
      <div className="ma-releases">
        {releases.map(({ app, description, track, src, art, alt }) => (
          <section key={app} className={"ma-release ma-" + app} id={app}>
            <div className="ma-release-inner">
              <Record source={src} name={track} art={art} alt={alt} />
              <div className="ma-copy">
                <h2 id={app + "-name"}>
                  <a href={"/" + app + "/"}>
                    <Word app={app} />
                  </a>
                </h2>
                <p>{description}</p>
                <div className="ma-actions">
                  <a className="ma-btn" href={"/" + app + "/"}>
                    Explore {app === "murmur" ? "Murmur" : "Lala"}
                  </a>
                  <Install app={app} short />
                </div>
                <a className="ma-catalog" href={app === "murmur" ? "/murmur/#presets" : "/lala/#examples"}>
                  {app === "murmur" ? "Browse 17 instrumentals" : "Hear all 6 songs"}
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>
      <section className="ma-night" id="sloomo">
        <div className="ma-shell">
          <div>
            <p className="ma-kicker">{SLOOMO.IS_RELEASED ? "On the App Store" : "Coming soon to iPhone"}</p>
            <h2 id="sloomo-name">Sloomo</h2>
            <p>
              Fall asleep with Pip the sloth, a bedtime story and your own mix of rain, waves and a crackling
              fire.
            </p>
            <p className="ma-night-cost">
              Free on iOS 26 or later. Optional Sloomo Pro unlocks every sound and story for{" "}
              {SLOOMO.priceYear} a year.
            </p>
            <div className="ma-actions">
              <a className="ma-btn" href={SLOOMO.path}>
                Explore Sloomo
              </a>
              {SLOOMO.IS_RELEASED && <a href={SLOOMO.appStoreUrl}>App Store</a>}
              <button
                data-name="Rain and fireplace"
                data-track="/sloomo/audio/rain.m4a"
                data-layer="/sloomo/audio/fireplace.m4a"
                aria-label="Play rain and fireplace"
              >
                <Play />
                Rain &amp; fire
              </button>
            </div>
          </div>
          <div className="ma-night-phone" aria-hidden="true">
            <Image
              unoptimized
              width="480"
              height="1044"
              loading="lazy"
              src="/sloomo/art/tonight-idle-480.webp"
              alt=""
            />
            <Image
              unoptimized
              width="480"
              height="1044"
              loading="lazy"
              src="/sloomo/art/tonight-rain-480.webp"
              alt=""
            />
          </div>
        </div>
      </section>
      <Review home />
      <section id="studio" className="ma-shell ma-section ma-columns">
        <h2 id="studio-title">
          One developer
          <br />
          in Germany.
        </h2>
        <div className="ma-prose">
          <p>
            I’m Konstantin. I build these apps in Germany. They work on your iPhone, even in airplane mode,
            without an account.
          </p>
          <p>
            <a href="#murmur">Murmur</a> scores videos and photos, plays live and exports royalty-free WAV
            files. Try it free and unlock Pro with one purchase.
          </p>
          <p>
            <a href="#lala">Lala</a> writes and sings in 23 languages on iPhone 15 Pro and newer. It’s free to
            try with a one-time {SERENADA.price} unlock.{" "}
            {SLOOMO.IS_RELEASED
              ? "Sloomo is free with an optional subscription."
              : "Sloomo is coming soon with an optional subscription."}
          </p>
          <details className="ma-preview-info">
            <summary>About the recordings</summary>
            <p>
              Murmur wrote <a href="/murmur/">Italian Golden Hour</a> for a 15-second lake video.
              Watch the clip to hear the clarinet and nylon guitar against the water.
            </p>
            <p>
              <a href="/lala/#examples">Luna, 5 AM</a> is a 53-second pop song in English, sung by a female
              voice. Lala wrote this chorus for a hungry cat.
            </p>
            <blockquote>
              Oh Luna, Luna, let me sleep
              <br />
              Five more minutes, not a peep
              <br />
              You rule this house, we both know why
              <br />
              My little alarm clock with green eyes
            </blockquote>
            <p>
              <a href="#sloomo">Rain and fireplace</a> is Sloomo’s free night mix. It loops until you stop it.
            </p>
          </details>
          <p>
            Have an idea or found a bug? Write to me at{" "}
            <a href={"mailto:" + CONTACT_EMAIL + "?subject=Hello"}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </section>
    </Shell>
  );
}
