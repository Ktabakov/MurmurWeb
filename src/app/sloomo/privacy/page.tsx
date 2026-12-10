import type { Metadata, Viewport } from "next";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import { SloomoWordmark } from "@/components/sloomo/wordmark";
import { SiteFooter } from "@/components/site-footer";
import { CONTACT_EMAIL, SITE_URL, SLOOMO } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Sloomo" },
  description:
    "How Sloomo handles your data. No account. Night listening runs on your iPhone and clips never leave it. Optional anonymous usage statistics only.",
  alternates: { canonical: `${SITE_URL}/sloomo/privacy/` },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#15182f",
  colorScheme: "dark",
};

/**
 * Written from the app's code (2026-11-28): Model/Analytics.swift, Model/Purchases.swift, Model/DownloadSources.swift,
 * Listening/NightListener.swift, Listening/ClipStore.swift, Listening/MorningNote.swift, Model/BedtimeReminder.swift,
 * Model/TrialReminder.swift, Model/FeedbackAsk.swift, App/WidgetSync.swift.
 * Update it whenever the app starts sending or storing anything new.
 */
const LAST_UPDATED = "November 29, 2026";

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section className="mt-10 scroll-mt-20" id={id}>
      <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-sl-soft sm:text-base [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:font-extrabold [&_strong]:text-sl-text [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="font-bold text-sl-moon underline-offset-2 hover:underline"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

const fredoka = Fredoka({ subsets: ["latin"], weight: ["700"], variable: "--font-sl-display", display: "swap" });

export default function SloomoPrivacyPage() {
  return (
    <div className={`theme-sloomo ${fredoka.variable} flex min-h-screen flex-col bg-sl-night font-rounded text-sl-text`}>
      <header className="border-b border-sl-line">
        <div className="page-shell flex items-center justify-between gap-4 py-3">
          <Link href={SLOOMO.path} className="flex items-center gap-2.5">
            <img src="/sloomo/icon.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-[28%]" />
            <SloomoWordmark className="text-2xl" />
          </Link>
          <Link href={SLOOMO.path} className="text-sm font-bold text-sl-soft transition-colors hover:text-sl-moon">
            ← Back to Sloomo
          </Link>
        </div>
      </header>

      <main className="page-shell max-w-3xl flex-1 py-14 sm:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-sl-soft">
          Sloomo for iPhone · Last updated: {LAST_UPDATED}
        </p>

        <p className="mt-8 text-base leading-relaxed text-sl-soft">
          Sloomo (&ldquo;the app&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) plays sleep sounds and bedtime
          stories and keeps you company with a sloth called Pip. This policy explains what the app handles and
          what, if anything, leaves your device. The website murmurapps.com is covered in the{" "}
          <A href="/privacy/#website">Murmur privacy policy</A>, section &ldquo;This website&rdquo;.
        </p>

        <Section title="Who is responsible">
          <p>
            The controller under the EU General Data Protection Regulation (GDPR) is Konstantin Tabakov, the
            independent developer of Sloomo, Murmur and Lala. Contact details: see the{" "}
            <A href="/impressum/">Impressum</A>. Email: <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>.
          </p>
        </Section>

        <Section title="The short version">
          <ul>
            <li>There is no account. We never ask for your name, email address or phone number.</li>
            <li>
              Night listening is off until you turn it on. When it is on, the microphone audio is analysed on
              your iPhone, and the short clips it keeps never leave the phone.
            </li>
            <li>
              Your sloth&rsquo;s name, your bedtime, your mixes and your nights are stored on your iPhone only.
            </li>
            <li>
              The app can send anonymous usage statistics so a one-person studio can see what breaks. You can
              switch that off in Settings at any time.
            </li>
            <li>No ads, no ad tracking, no data sold. Subscriptions go through Apple and are recorded anonymously with RevenueCat.</li>
          </ul>
        </Section>

        <Section title="Night listening (optional)" id="listening">
          <p>
            If you turn on night listening, Sloomo uses the microphone from bedtime until you wake up to notice
            snores and sleep-talk for your morning card. iOS asks for your permission first and shows an orange
            dot while the microphone is in use. You can switch it off in Settings at any time, or stop it for one
            night from the Home screen.
          </p>
          <ul>
            <li>
              <strong>On the device.</strong> The audio is analysed by Apple&rsquo;s built-in sound recognition
              (SoundAnalysis) on your iPhone. It is not sent to us or anyone else, and it is not turned into text.
              Only if usage statistics are on, the app sends rough counts of what it heard, without audio or times
              (see below).
            </li>
            <li>
              <strong>Short clips.</strong> Sloomo keeps a few short clips of what it heard so you can play them
              back. They are stored in the app on your iPhone, excluded from iCloud and device backups, deleted
              automatically after 7 days, and deleted at once when you tap &ldquo;Delete all clips&rdquo; or
              delete the app.
            </li>
            <li>
              <strong>Sharing</strong> happens only if you tap Share yourself; then iOS shows its share sheet and
              you choose where it goes.
            </li>
          </ul>
          <p>
            Sloomo is for relaxing. It is not a medical device and does not diagnose snoring or any sleep
            problem.
          </p>
        </Section>

        <Section title="What stays on your iPhone">
          <p>
            Your sloth&rsquo;s name and look, your bedtime, your saved mixes, the nights you played sounds, how
            you felt in the morning, the items in Pip&rsquo;s corner and your settings. They are stored in the
            app on your iPhone (and shared with Sloomo&rsquo;s own widget). Deleting the app deletes them.
          </p>
          <p>
            <strong>Morning note.</strong> Pip&rsquo;s short morning note is written on the device, with built-in
            templates or, where your iPhone supports it, Apple&rsquo;s on-device language model. Nothing is sent
            to us.
          </p>
          <p>
            <strong>Notifications.</strong> The bedtime reminder (if you ask for it) and the reminder before a
            free trial ends are local notifications scheduled on your iPhone. There is no push server.
          </p>
          <p>
            <strong>Wake-up alarm.</strong> If you turn it on, the alarm is scheduled by iOS on your iPhone
            (AlarmKit). iOS asks for your permission first. Its time and sound stay on the device; there is no
            server.
          </p>
          <p>
            <strong>Widget and Lock Screen.</strong> The home-screen widget and the Lock Screen card are updated
            on the device; no server is involved.
          </p>
          <p>
            <strong>Feedback.</strong> If you choose to send feedback, Sloomo opens an email to us in your mail
            app with the app version and iOS version filled in. You see and send it yourself.
          </p>
        </Section>

        <Section title="Anonymous usage statistics (optional)" id="analytics">
          <p>
            To find failed downloads and confusing screens, Sloomo sends usage events to PostHog, hosted in the
            EU (Frankfurt). This is on by default and you can switch it off at any time under{" "}
            <strong>Settings → &ldquo;Share anonymous usage data&rdquo;</strong>. When you switch it off, the app
            sends one last anonymous event saying so, and then nothing more.
          </p>
          <p>Each event carries:</p>
          <ul>
            <li>
              <strong>A random ID for this app launch.</strong> It exists only in memory and is new every time the
              app starts, so events from different days can&rsquo;t be linked to each other or to you. No user
              profile is created.
            </li>
            <li>
              <strong>Device and app facts:</strong> iPhone model, iOS version, app version and build, region and
              language settings, the install channel (App Store or TestFlight), whether you have Pro, the number of
              days since install (capped at 30) and a rough count of nights used (for example &ldquo;4–7&rdquo;).
            </li>
            <li>
              <strong>The event itself,</strong> for example &ldquo;sound played&rdquo; (with the names of the
              built-in sounds), &ldquo;story started&rdquo;, &ldquo;download failed&rdquo;, &ldquo;paywall
              shown&rdquo; or &ldquo;listening turned on&rdquo;, with simple details such as counts and buckets. Two
              of them describe your night in rough terms: the morning answer you tap (Rested, Okay or Sleepy), and,
              if night listening is on, rough counts of what was heard (for example &ldquo;1–3 snores&rdquo;) and
              roughly how long sound played. If you use the wake-up alarm, the alarm events carry the sound
              you picked and the rough hour it is set for (for example &ldquo;7–8&rdquo;), never the exact time.
            </li>
          </ul>
          <p>
            <strong>Events never carry</strong> audio, clips, your sloth&rsquo;s name, your bedtime, anything you
            type, your contacts or your location. PostHog discards IP addresses and does not store them with the
            events. Statistics are not used for advertising or profiling, and not sold.
          </p>
        </Section>

        <Section title="Crash reports">
          <p>
            Sloomo contains no third-party crash-reporting software. If you have chosen to share analytics with
            app developers in your iPhone&rsquo;s settings, Apple may give us anonymous crash reports, under
            Apple&rsquo;s privacy policy.
          </p>
        </Section>

        <Section title="Downloads">
          <p>
            Pro sounds and stories are downloaded from Apple&rsquo;s servers as asset packs that belong to the app
            (Apple-hosted Background Assets). Like any server, Apple&rsquo;s sees your IP address while
            delivering them; nothing about you is sent by us.
          </p>
        </Section>

        <Section title="Subscriptions">
          <p>
            Sloomo Pro is sold through Apple&rsquo;s App Store. Apple handles payment and your Apple Account; we
            never see your name, email or payment details. Apple sends us anonymous sales reports.
          </p>
          <p>
            We also use <strong>RevenueCat</strong> to keep track of subscriptions. When you subscribe, start a
            trial or restore, the app sends RevenueCat the App Store purchase record (product, price, currency,
            dates, store country) together with a random ID that RevenueCat creates for this installation. That ID
            is not linked to your name, email or Apple Account, and it is not used for advertising or tracking.
          </p>
        </Section>

        <Section title="AI voices">
          <p>
            The bedtime stories are read by AI voices (Grandpa and Melisa), made in advance by us from public-domain
            texts. The app says so on every story. Nothing you do is sent to the voice service.
          </p>
        </Section>

        <Section title="What Sloomo doesn&rsquo;t do">
          <ul>
            <li>It doesn&rsquo;t upload audio, clips, or anything about your nights.</li>
            <li>It doesn&rsquo;t ask for your contacts, photos, location, health data or calendar.</li>
            <li>It contains no advertising SDKs and shows no ads.</li>
            <li>
              It doesn&rsquo;t track you across other companies&rsquo; apps or websites; there is no App Tracking
              Transparency prompt because there is nothing to ask.
            </li>
            <li>It doesn&rsquo;t sell or rent your data.</li>
          </ul>
        </Section>

        <Section title="Service providers">
          <ul>
            <li>Apple: App Store, subscriptions, downloads, notifications, sound recognition and the on-device language model.</li>
            <li>
              RevenueCat: records of subscriptions. <A href="https://www.revenuecat.com/privacy">Their privacy policy</A>.
            </li>
            <li>
              PostHog: anonymous usage statistics, hosted in the EU.{" "}
              <A href="https://posthog.com/privacy">Their privacy policy</A>.
            </li>
          </ul>
        </Section>

        <Section title="Legal bases (GDPR Art. 6)">
          <ul>
            <li>
              <strong>Downloads, subscriptions and their records:</strong> providing the app you asked for (Art.
              6(1)(b)); keeping sales records: legal obligations under tax law (Art. 6(1)(c)).
            </li>
            <li>
              <strong>Usage statistics:</strong> our legitimate interest in finding and fixing problems (Art.
              6(1)(f)). No identifier is stored on your device for this, and you can switch it off at any time (Art.
              21).
            </li>
          </ul>
        </Section>

        <Section title="Transfers outside the EU">
          <p>
            RevenueCat and Apple are based in the United States, so data may be processed there. These transfers
            rely on the EU–U.S. Data Privacy Framework where the provider is certified, and otherwise on the
            European Commission&rsquo;s Standard Contractual Clauses (Art. 46 GDPR). PostHog data is hosted in the EU.
          </p>
        </Section>

        <Section title="Data retention">
          <p>
            Listening clips are deleted after 7 days. Everything else on your iPhone stays until you delete it or
            the app. Usage events are kept only as long as needed to improve the app. Purchase records are kept as
            long as tax law requires.
          </p>
        </Section>

        <Section title="Children">
          <p>
            Sloomo isn&rsquo;t directed to children under 13 and doesn&rsquo;t knowingly collect personal
            information from children.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Under the GDPR you have the right to access your data (Art. 15), to have it corrected (Art. 16) or
            deleted (Art. 17), to restrict its processing (Art. 18), to data portability (Art. 20), to object to
            processing based on legitimate interests (Art. 21), and to withdraw consent at any time (Art. 7(3)).
            Email us to use any of them. Because there is no account and usage events carry no lasting ID, we
            usually can&rsquo;t tell which data is yours; we will still answer every request.
          </p>
          <p>
            You can also lodge a complaint with a data protection supervisory authority (Art. 77), in particular in
            the EU country where you live or work.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            If the app starts handling data differently, we will update this page and the date at the top before
            that version is released.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions? Email <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>.
          </p>
        </Section>
      </main>

      <SiteFooter variant="sloomo" />
    </div>
  );
}
