import Image from "next/image";
import type { Metadata, Viewport } from "next";
import { CONTACT_EMAIL, PIP_APP, SERENADA, SITE_URL, SLOOMO, STUDIO_NAME, STUDIO_PREVIEW } from "@/lib/site";
import { Shell, Install, Record, Play, Word, Review, lake, cat } from "@/components/studio/shell";

export const metadata: Metadata = {
  title: { absolute: "Murmur Apps: Music, Sleep and Language Learning for iPhone" },
  description:
    "Make music for videos with Murmur, write songs with Lala, fall asleep with Sloomo and learn languages with Piplomat. Four iPhone apps. No account needed.",
  alternates: { canonical: `${SITE_URL}/` },
  // A page's openGraph replaces the layout's completely, so the shared image has to be repeated here.
  openGraph: {
    type: "website",
    siteName: STUDIO_NAME,
    locale: "en_US",
    images: [STUDIO_PREVIEW],
    title: "Murmur Apps: Murmur, Lala, Sloomo and Piplomat",
    description:
      "Music for your videos, a song for a friend, rain for your night and a town where you can practise a new language.",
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
      <h1 className="ma-hidden">Murmur Apps. Music, songs, sleep sounds and language learning for iPhone.</h1>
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
      <section className="ma-piplomat" id="piplomat" aria-labelledby="piplomat-name">
        <div className="ma-shell">
          <a className="ma-postcard" href={PIP_APP.path} aria-label="Visit Pip’s town in Piplomat">
            <Image unoptimized src="/pip/town-de-color.webp" width={2400} height={960} alt="" />
            <Image unoptimized src="/pip/pip-suitcase.webp?v=13" width={880} height={1072} alt="" />
          </a>
          <div>
            <p className="ma-kicker">{PIP_APP.IS_RELEASED ? "On the App Store" : "Coming soon to iPhone"}</p>
            <h2 id="piplomat-name">
              <a href={PIP_APP.path}>{PIP_APP.name}</a>
            </h2>
            <p>
              Learn German, Bulgarian or English with Pip. Order a coffee, catch a train and collect
              passport stamps as the town fills with colour.
            </p>
            <div className="ma-actions">
              <a className="ma-btn" href={PIP_APP.path}>Explore Piplomat</a>
              <button data-name="Pip introduces himself in German" data-track="/pip/audio/de-from-bg-hello.mp3" aria-label="Hear Pip in German">
                <Play />
                Hear Pip
              </button>
            </div>
            <div className="ma-pip-languages">
              <a href={PIP_APP.path + "de/"} lang="de" hrefLang="de">Deutsch</a>
              <a href={PIP_APP.path + "bg/"} lang="bg" hrefLang="bg">Български</a>
            </div>
          </div>
        </div>
      </section>
      <Review home />
      <section id="studio" className="ma-shell ma-section ma-columns">
        <h2 id="studio-title">About the developer</h2>
        <div className="ma-prose">
          <p>
            I’m Konstantin, an independent developer based in Germany. I make iPhone apps you can use
            without creating an account.
          </p>
          <p>
            <a href="#murmur">Murmur</a> scores videos and photos, plays live and exports royalty-free WAV
            files. Try it free and unlock Pro with one purchase.
          </p>
          <p>
            <a href="#lala">Lala</a> writes and sings in 23 languages on iPhone 15 Pro and newer. It’s free to
            try with a one-time {SERENADA.price} unlock.
          </p>
          <p>
            <a href="#sloomo">Sloomo</a> lets you mix your own bedtime sounds and listen to a story
            with Pip the sloth.
          </p>
          <p>
            <a href="#piplomat">Piplomat</a> takes Pip out of bed and into town. Try a conversation
            at the station or brush up on words you’ve learned.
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
