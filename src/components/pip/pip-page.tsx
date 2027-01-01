import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { clsx } from "clsx";
import { PIP_APP, SITE_URL } from "@/lib/site";
import { serif, slab } from "./fonts";
import { Bar, Foot } from "./parts";
import css from "./pip.module.css";
import { Phone, Sample, Sentence, Stamps, Voices } from "./sounds";
import { LANGUAGES, PIP_TEXTS, type PipLang, type PipTexts } from "./texts";
import { PipAside, Town } from "./town";

export const pipViewport: Viewport = { themeColor: "#edbe4c", colorScheme: "light", viewportFit: "cover" };

export function pipMetadata(lang: PipLang): Metadata {
  const t = PIP_TEXTS[lang];
  const url = `${SITE_URL}${t.path}`;
  const image = { url: `${SITE_URL}/pip/link-preview-${lang}.jpg?v=13`, width: 1200, height: 630, alt: t.headline.flat().join(" ") };
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LANGUAGES.map((l) => [l.lang, `${SITE_URL}${PIP_TEXTS[l.lang].path}`])), "x-default": `${SITE_URL}${PIP_APP.path}` },
    },
    openGraph: {
      type: "website",
      siteName: PIP_APP.name,
      title: t.headline.flat().join(" "),
      description: t.lead,
      url,
      locale: { en: "en_US", bg: "bg_BG", de: "de_DE" }[lang],
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image.url] },
    ...(PIP_APP.IS_RELEASED ? { itunes: { appId: PIP_APP.appId } } : {}),
  };
}

/** Before the release an email to Pip, afterwards the App Store. */
function Ask({ t, light }: { t: PipTexts; light?: boolean }) {
  const mail = `mailto:${PIP_APP.email}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(t.mailBody)}`;
  return (
    <a className={clsx(css.button, light && css.buttonLight)} href={PIP_APP.IS_RELEASED ? `https://apps.apple.com/app/id${PIP_APP.appId}` : mail}>
      {PIP_APP.IS_RELEASED ? t.store : t.soon}
    </a>
  );
}

function Picture({ src, alt, w, h, className }: { src: string; alt: string; w: number; h: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/pip/${src}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" className={className} />;
}

export function PipPage({ lang }: { lang: PipLang }) {
  const t = PIP_TEXTS[lang];
  return (
    <div lang={t.lang} className={clsx("theme-pip", slab.variable, serif.variable, css.page)}>
      <Voices course={t.course} lang={lang}>
        <header className={css.hero}>
          <Bar lang={lang} />
          <div className={css.opening} style={{ "--em": t.headlineEm } as CSSProperties}>
            <h1>
              {t.headline.map((line) => (
                <span key={line[0]} className={css.line}>
                  <span>{line[0]}</span> <span>{line[1]}</span>
                </span>
              ))}
            </h1>
            <div className={css.about}>
              <p>{t.lead}</p>
              <div className={css.introActions}><Ask t={t} /><Sample clip="hello" /></div>
              <p className={css.whom}>{t.forWhom}</p>
            </div>
          </div>
          <Town course={t.course} hint={t.pull} label={t.pullLabel} />
        </header>

        <main>
          <section className={clsx(css.band, css.cafe)}>
            <div className={css.pair}>
              <div className={css.say}>
                <h2>{t.cafe.head}</h2>
                <p>{t.cafe.text}</p>
                <Sample clip="cafe" />
              </div>
              <Phone clip="cafe" label={t.cafe.alt}>
                <Picture src={`phone-cafe-${lang}.webp?v=13`} alt={t.cafe.alt} w={792} h={1694} />
              </Phone>
            </div>
            <div className={css.table} aria-hidden style={{ backgroundImage: `url(/pip/cloth-${t.course === "de" ? "red" : "blue"}.webp)` }}>
              <Picture src="cup-red.webp" alt="" w={600} h={514} className={css.cup} />
            </div>
          </section>

          <section className={clsx(css.band, css.speak)}>
            <div className={clsx(css.pair, css.turned)}>
              <div className={css.phoneTalking}>
                <Phone clip="say" label={t.say.hear + ". " + t.say.sentence}>
                  <Picture src={`phone-speak-${lang}.webp?v=13`} alt={t.say.alt} w={792} h={1694} />
                </Phone>
                <Sentence course={t.course} hear={t.say.hear} sentence={t.say.sentence} meaning={t.say.meaning} />
              </div>
              <div className={css.say}>
                <h2>{t.say.head}</h2>
                <p>{t.say.text}</p>
              </div>
            </div>
          </section>

          <section className={clsx(css.band, css.words)}>
            <div className={css.wide}>
              <div className={css.top}>
                <h2>{t.words.head}</h2>
                <p>{t.words.text}</p>
              </div>
              <Stamps course={t.course} hear={t.words.hear} list={t.words.list} />
            </div>
          </section>

          <section className={clsx(css.band, css.night)}>
            <Picture src="moon.webp" alt="" w={240} h={240} className={css.moon} />
            <div className={css.wide}>
              <div className={css.say}>
                <h2>{t.night.head}</h2>
                <p>{t.night.text}</p>
              </div>
            </div>
            <div className={css.asleep}>
              <Picture src={`town-${t.course}-night.webp`} alt="" w={2400} h={960} className={css.dark} />
              <PipAside scene="sleep" lang={lang} course={t.course}>
                <Picture src="pip-sleep.webp?v=13" alt="" w={1056} h={1008} />
              </PipAside>
            </div>
          </section>

          <section className={clsx(css.band, css.cost)}>
            <div className={css.pair}>
              <div className={css.say}>
                <h2>{t.cost.head}</h2>
                <p>{t.cost.text}</p>
              </div>
              <div className={css.outline}>
                <div className={css.receipt}>
                  <p className={css.receiptTitle}>{t.cost.title}</p>
                  <dl>
                    {t.cost.rows.map(([what, price]) => (
                      <div key={what}>
                        <dt>{what}</dt>
                        <dd>{price}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className={css.thanks}>{t.cost.thanks}</p>
                </div>
              </div>
            </div>
          </section>

          <section className={clsx(css.band, css.small)}>
            <div className={css.wide}>
              <h2>{t.small.head}</h2>
              <ul>
                {t.small.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p>
                {t.small.mistake} <a href={`mailto:${PIP_APP.email}`}>{PIP_APP.email}</a>
              </p>
            </div>
          </section>

          <section className={clsx(css.band, css.end)} style={{ backgroundImage: `url(/pip/platform-${t.course}.webp)` }}>
            <Picture src={`board-${t.course}.webp`} alt="" w={844} h={264} className={css.board} />
            <div className={css.wide}>
              <div className={css.say}>
                <h2>{t.end.head}</h2>
                <p>{t.end.text}</p>
                <Ask t={t} />
              </div>
            </div>
            <PipAside scene="travel" lang={lang} course={t.course}>
              <Picture src="pip-suitcase.webp?v=13" alt="" w={880} h={1072} />
            </PipAside>
          </section>
        </main>

      </Voices>
      <Foot lang={lang} />
    </div>
  );
}
