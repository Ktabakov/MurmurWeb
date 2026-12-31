import Link from "next/link";
import { clsx } from "clsx";
import { PIP_APP, STUDIO_NAME } from "@/lib/site";
import css from "./pip.module.css";
import { LANGUAGES, PIP_TEXTS, privacyPath, type PipLang } from "./texts";

/** The name on the left, the three languages on the right. */
export function Bar({ lang, privacy }: { lang: PipLang; privacy?: boolean }) {
  const t = PIP_TEXTS[lang];
  return (
    <nav className={css.bar} aria-label={t.footer.languages}>
      {privacy ? (
        <Link href={t.path} className={css.name}>
          {PIP_APP.name}
        </Link>
      ) : (
        <span className={css.name}>{PIP_APP.name}</span>
      )}
      <ul>
        {LANGUAGES.map((l) => (
          <li key={l.lang}>
            <Link
              href={privacy ? privacyPath(l.lang) : PIP_TEXTS[l.lang].path}
              lang={l.lang}
              hrefLang={l.lang}
              aria-current={l.lang === lang ? "page" : undefined}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Foot({ lang }: { lang: PipLang }) {
  const t = PIP_TEXTS[lang].footer;
  return (
    <footer className={css.footer}>
      <div className={clsx(css.wide)}>
        <p>© 2026 {STUDIO_NAME}</p>
        <ul>
          <li>
            <Link href={privacyPath(lang)}>{t.privacy}</Link>
          </li>
          <li>
            <Link href="/impressum/">{t.imprint}</Link>
          </li>
          <li>
            <a href={`mailto:${PIP_APP.email}`}>{PIP_APP.email}</a>
          </li>
          <li>
            <Link href="/">{t.more}</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
