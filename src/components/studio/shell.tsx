import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, MURMUR, PIP_APP, SERENADA, SLOOMO } from "@/lib/site";
import { HERO_DEFAULT_TRACK, HERO_SOUNDTRACK_FILES } from "@/components/score-hero-config";
import { reviews, type Review as StoreReview } from "@/lib/reviews";
import { peaks } from "@/components/studio/peaks";
import Controls from "./controls";
import "./studio.css";

type Product = "murmur" | "lala";
type Page = Product | "home";
export const store = { murmur: MURMUR.appStoreUrl, lala: SERENADA.appStoreUrl };
export const lake = HERO_SOUNDTRACK_FILES[HERO_DEFAULT_TRACK] + ".m4a";
export const cat = "/lala/examples/cat-en.m4a";

export function Play() {
  return (
    <span aria-hidden="true" className="ma-play">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path className="ma-triangle" d="M6 4.7Q6 2.45 8 3.5L21 10.8Q23 12 21 13.2L8 20.5Q6 21.55 6 19.3Z" />
        <path className="ma-pause" d="M5 4H10V20H5ZM14 4H19V20H14Z" />
      </svg>
    </span>
  );
}

export function Word({ app }: { app: Product }) {
  return app === "murmur" ? (
    <span className="ma-mword">
      murmur<span>.</span>
    </span>
  ) : (
    <span className="ma-lword">
      Lala
      <svg
        aria-hidden="true"
        viewBox="0 0 24 26"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3.9"
      >
        <path d="M3 10L7 2M10 15L21 11M10 21L17 24" />
      </svg>
    </span>
  );
}

function StudioMark() {
  return (
    <Link className="ma-logo" prefetch={false} href="/" aria-label="Murmur Apps home">
      <svg
        aria-hidden="true"
        viewBox="0 0 38 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
      >
        <circle cx="19" cy="19" r="17" fill="currentColor" stroke="none" />
        <path className="ma-cut" d="M9 17V21M14 12V26M19 15V23M24 10V28M29 16V22" />
      </svg>
      Murmur Apps
    </Link>
  );
}

export function Shell({ page, children }: { page: Page; children: ReactNode }) {
  const links = [
    [MURMUR.path, "Murmur"],
    [SERENADA.path, "Lala"],
    [SLOOMO.path, "Sloomo"],
    [PIP_APP.path, PIP_APP.name],
  ];
  return (
    <div className={"ma-site ma-" + page} data-studio={page}>
      <a className="ma-skip" href="#content">
        Skip to content
      </a>
      <header className="ma-header">
        <div className="ma-shell ma-headrow">
          <StudioMark />
          <nav id="app-navigation" aria-label="Apps">
            {links.map(([href, name]) => (
              <a key={href} href={href} aria-current={page === name.toLowerCase() ? "page" : undefined}>
                {name}
              </a>
            ))}
            {page === "home" ? (
              <a href="#reviews">Reviews</a>
            ) : (
              <a href={page === "lala" ? "#examples" : "#presets"}>Listen</a>
            )}
            {page !== "home" && (
              <>
                <a href="#how">How it works</a>
                <a href={page === "lala" ? "#pricing" : "#pro"}>Pricing</a>
              </>
            )}
            <a className="ma-contact" href={page === "home" ? "#studio" : "#faq"}>
              {page === "home" ? "About" : "FAQ"}
            </a>
          </nav>
          <button className="ma-menu" aria-label="Menu" aria-expanded="false" aria-controls="app-navigation">
            <span />
            <span />
          </button>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className="ma-footer">
        <div className="ma-shell">
          <div className="ma-footgrid">
            <div>
              <StudioMark />
              <p className="ma-foot-note">On your iPhone. No account needed.</p>
              <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
            </div>
            <div>
              <h3>Apps</h3>
              {links.map(([href, name], i) => (
                <a key={href} href={href} className="ma-footapp">
                  <Image
                    unoptimized
                    width="23"
                    height="23"
                    loading="lazy"
                    alt=""
                    src={["/icon-192.png", "/lala/icon.webp", "/sloomo/icon.webp", "/pip/pip-wave.webp?v=13"][i]}
                  />
                  {name}
                  {(name === PIP_APP.name && !PIP_APP.IS_RELEASED) ||
                  (name === "Sloomo" && !SLOOMO.IS_RELEASED) || (name === "Lala" && !SERENADA.IS_RELEASED)
                    ? " (coming soon)"
                    : ""}
                </a>
              ))}
              <Link href="/" prefetch={false}>
                All apps
              </Link>
            </div>
            <div>
              <h3>Follow</h3>
              <a href="https://www.instagram.com/murmurmusicai">Instagram</a>
              <a href="https://www.tiktok.com/@murmur0827">Murmur on TikTok</a>
              <a href={SERENADA.tiktokUrl}>Lala on TikTok</a>
            </div>
            <div>
              <h3>Privacy</h3>
              <a href={MURMUR.privacyPath}>Murmur privacy</a>
              <a href={SERENADA.privacyPath}>Lala privacy</a>
              <a href={SLOOMO.privacyPath}>Sloomo privacy</a>
              <a href={PIP_APP.path + "privacy/"}>Piplomat privacy</a>
            </div>
          </div>
          <div className="ma-end">
            <span>© 2026 Murmur Apps. App Store is a service mark of Apple Inc.</span>
            <a href="/terms/">Murmur terms</a>
            <a href="/impressum/">Impressum</a>
          </div>
        </div>
      </footer>
      <aside className="ma-player" aria-label="Now playing" hidden>
        <button data-mini="" aria-label="Pause">
          <Play />
        </button>
        <span data-now="" />
        <span className="ma-mini-line">
          <span />
        </span>
        <button className="ma-dismiss" aria-label="Close player" data-dismiss="">
          <Cross />
        </button>
      </aside>
      <div className="ma-feedback" role="status" aria-live="polite"></div>
      <Controls />
    </div>
  );
}

export function Record({
  source,
  art,
  name,
  alt,
}: {
  source: string;
  art: string;
  name: string;
  alt: string;
}) {
  return (
    <button className="ma-record" data-track={source} data-name={name} aria-label={"Play " + name}>
      <span className="ma-disc">
        <span />
        <Play />
      </span>
      <span className="ma-sleeve">
        <Image
          unoptimized
          loading="eager"
          width="720"
          height="720"
          alt={alt}
          src={"/studio/art/" + art + ".webp"}
        />
      </span>
    </button>
  );
}

export function Apple() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
      <path d="M17.08 12.62c-.03-2.85 2.33-4.23 2.44-4.3-1.34-1.95-3.41-2.22-4.15-2.25-1.74-.18-3.44 1.06-4.33 1.06-.91 0-2.29-1.03-3.77-1-1.91.03-3.73 1.14-4.71 2.86-2.02 3.49-.51 8.63 1.42 11.46.97 1.39 2.09 2.94 3.57 2.89 1.46-.06 2.01-.92 3.77-.92 1.74 0 2.26.92 3.78.88 1.57-.02 2.56-1.4 3.49-2.8 1.12-1.59 1.57-3.17 1.59-3.25-.04-.01-3.07-1.17-3.1-4.63ZM14.23 4.23C15.01 3.25 15.55 1.92 15.41.58c-1.14.05-2.57.78-3.39 1.72-.72.83-1.38 2.21-1.21 3.49 1.28.1 2.61-.64 3.42-1.56Z" />
    </svg>
  );
}
export function Install({ app, short = false }: { app: Product; short?: boolean }) {
  if (app === "lala" && !SERENADA.IS_RELEASED)
    return (
      <a className="ma-btn" href={SERENADA.waitlistMailto}>
        Join TestFlight
      </a>
    );
  return (
    <a
      className={short ? "ma-shortstore" : "ma-install"}
      href={store[app]}
      aria-label={"Download " + (app === "murmur" ? "Murmur" : "Lala") + " on the App Store"}
    >
      <Apple />
      {short ? (
        "App Store"
      ) : (
        <span>
          Download on the<b>App Store</b>
        </span>
      )}
    </a>
  );
}

export function Timeline({ src, name, total }: { src: string; name: string; total: string }) {
  return (
    <div className="ma-transport" data-time={src}>
      <button data-name={name} data-track={src} aria-label={"Play " + name}>
        <Play />
      </button>
      <time>0:00</time>
      <div className="ma-groove">
        <svg viewBox="0 0 320 40" preserveAspectRatio="none" aria-hidden="true">
          <path
            stroke="currentColor"
            strokeWidth="2.45"
            strokeLinecap="round"
            fill="none"
            d={peaks[src]
              ?.split(",")
              .map((h, i) => "M" + (i * 4 + 2) + " " + (20 - Number(h) / 2) + "v" + h)
              .join("")}
          />
        </svg>
        <input type="range" min="0" max="1000" step="1" defaultValue="0" aria-label={"Seek in " + name} />
      </div>
      <time>{total}</time>
    </div>
  );
}

export function Questions({ children }: { children: ReactNode }) {
  return (
    <section id="faq" className="ma-shell ma-section ma-columns">
      <h2 id="faq-title">Questions</h2>
      <div className="ma-faq">{children}</div>
    </section>
  );
}
function Attribution({ entry: r }: { entry: StoreReview }) {
  return (
    <>
      <p className="ma-byline">
        <span aria-label={r.rating + " out of 5 stars"} role="img">
          {"★".repeat(r.rating)}
        </span>{" "}
        {r.author} · {r.country} · {r.date}
      </p>
      {r.original && (
        <details>
          <summary>Translated from {r.original.language} by us · Show original</summary>
          <div lang={r.original.lang}>
            <strong>{r.original.title}</strong>
            <p>{r.original.body}</p>
          </div>
        </details>
      )}
      {r.note && <p className="ma-byline">{r.note}</p>}
    </>
  );
}

export function Review({ home = false }: { home?: boolean }) {
  const entries = reviews.filter((r) => r.app === "Murmur");
  const lead =
    (home
      ? entries.find((r) => r.title === "It looked good, so I bought it")
      : entries.find((r) => r.author === "LaCantatricerebelle")) ?? entries[0];
  if (!lead) return null;
  const more = entries.filter((r) => r !== lead);
  return (
    <section className="ma-reviews" id="reviews">
      <div className="ma-shell ma-section">
        <h2 className="ma-kicker" id="reviews-title">
          Murmur on the App Store
        </h2>
        <p className="ma-review-title">{lead.title}</p>
        <blockquote>“{lead.body}”</blockquote>
        <Attribution entry={lead} />
        <div className="ma-allreviews">
          <details>
            <summary>Read more reviews</summary>
            {(home ? more.slice(0, 2) : more).map((r) => (
              <article key={r.author}>
                <strong>{r.title}</strong>
                <p>{r.body}</p>
                <Attribution entry={r} />
              </article>
            ))}
          </details>
          {home && <a href="/murmur/#reviews">All reviews</a>}
          <a href={MURMUR.writeReviewUrl}>Review Murmur</a>
        </div>
      </div>
    </section>
  );
}

export function Close({ app }: { app: Product }) {
  return (
    <section className="ma-close">
      <div className="ma-shell">
        <Word app={app} />
        <p id="close-title">
          {app === "murmur" ? "Three free tracks a day with Orpheus." : "Three free songs a day."}
        </p>
        <Install app={app} />
      </div>
    </section>
  );
}

export function Cross() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

// The close-ups use the actual shipping screens. A full-size view is optional.
type Frame = { id: string; name: string; body: string; file: string; alt: string };
function ScreenImage({ file, alt }: { file: string; alt: string }) {
  const lala = file.startsWith("/lala/");
  return (
    <Image
      unoptimized
      loading="lazy"
      src={file}
      alt={alt}
      width={lala ? 603 : 880}
      height={lala ? 1311 : 1913}
    />
  );
}

export function Tour({ app, frames, heading }: { app: Product; frames: Frame[]; heading: ReactNode }) {
  return (
    <section id="how" className="ma-shell ma-section ma-tour">
      <div className="ma-tour-type">
        <p className="ma-kicker">{app === "lala" ? "Inside Lala" : "Inside Murmur"}</p>
        <h2 id="how-title">{heading}</h2>
        <div className="ma-choices" role="group" aria-label="App screens">
          {frames.map(({ name, id }, i) => (
            <button key={id} id={id} data-show={id} aria-controls={"info-" + id} aria-pressed={i === 0}>
              <span id={id + "-title"}>{name}</span>
            </button>
          ))}
        </div>
        {frames.map(({ id, body }, i) => (
          <div id={"info-" + id} key={id} data-caption={id} hidden={i !== 0}>
            <p>{body}</p>
            {id === "idea" && (
              <ExtraScreen
                id="welcome"
                label="See the welcome screen"
                file="/lala/screens/01-welcome.webp"
                alt="Lala’s welcome screen and first song examples"
              />
            )}
            {id === "moments" && (
              <ExtraScreen
                id="all-moments"
                label="See the Moments list"
                file="/murmur/screens/moments-880.webp"
                alt="Birthday Confetti, Graduation Day and other Moments"
              />
            )}
            {id === "compose" && (
              <button
                className="ma-take"
                data-track="/murmur/sunlit-fiddle-whispers.m4a"
                data-name="Sunlit Fiddle Whispers"
              >
                <Play />
                Sunlit Fiddle Whispers
              </button>
            )}
          </div>
        ))}
      </div>
      <div id={app === "murmur" ? "library" : undefined} className="ma-stills">
        {frames.map(({ id, file, alt }, i) => (
          <div data-screen={id} key={id} hidden={i !== 0}>
            <button
              data-open={"large-" + id}
              aria-haspopup="dialog"
              aria-label={"View full screenshot. " + alt}
            >
              <span className="ma-crop">
                <ScreenImage file={file} alt={alt} />
              </span>
              <span className="ma-zoom">
                <svg
                  aria-hidden="true"
                  width="17"
                  height="17"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M7 2H2v5M13 2h5v5M2 13v5h5m6 0h5v-5" />
                </svg>
                Full screen
              </span>
            </button>
            <dialog className="ma-image-view" id={"large-" + id} aria-label={alt}>
              <button data-close="" aria-label="Close screenshot">
                <Cross />
              </button>
              <ScreenImage file={file} alt={alt} />
            </dialog>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExtraScreen({ id, label, file, alt }: { id: string; label: string; file: string; alt: string }) {
  return (
    <>
      <button className="ma-extra" data-open={id} aria-haspopup="dialog">
        {label}
      </button>
      <dialog className="ma-image-view" id={id} aria-label={alt}>
        <button data-close="" aria-label="Close screenshot">
          <Cross />
        </button>
        <ScreenImage file={file} alt={alt} />
      </dialog>
    </>
  );
}
