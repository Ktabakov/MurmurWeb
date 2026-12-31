import type { Metadata, Viewport } from "next";
import { clsx } from "clsx";
import { PIP_APP, SITE_URL } from "@/lib/site";
import { serif, slab } from "./fonts";
import { Bar, Foot } from "./parts";
import css from "./pip.module.css";
import { PRIVACY } from "./privacy-texts";
import { LANGUAGES, privacyPath, type PipLang } from "./texts";

export const privacyViewport: Viewport = { themeColor: "#f2f1ec", colorScheme: "light" };

export function privacyMetadata(lang: PipLang): Metadata {
  const t = PRIVACY[lang];
  return {
    title: { absolute: `${t.title} | ${PIP_APP.name}` },
    description: t.description,
    alternates: {
      canonical: `${SITE_URL}${privacyPath(lang)}`,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.lang, `${SITE_URL}${privacyPath(l.lang)}`])),
    },
  };
}

export function PrivacyPage({ lang }: { lang: PipLang }) {
  const t = PRIVACY[lang];
  return (
    <div lang={lang} className={clsx("theme-pip", slab.variable, serif.variable, css.page, css.letter)}>
      <header>
        <Bar lang={lang} privacy />
      </header>
      <main>
        <h1>{t.title}</h1>
        <p className={css.date}>{t.updated}</p>
        <ul className={css.brief}>
          {t.short.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {t.sections.map((s) => (
          <section key={s.head}>
            <h2>{s.head}</h2>
            {s.body}
          </section>
        ))}
      </main>
      <Foot lang={lang} />
    </div>
  );
}
