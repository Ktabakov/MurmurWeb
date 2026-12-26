import Image from "next/image";
import type { Metadata, Viewport } from "next";
import { CONTACT_EMAIL, MURMUR, SERENADA, SITE_URL } from "@/lib/site";
import {
  Shell,
  Install,
  Record,
  Play,
  Timeline,
  Word,
  Questions,
  Close,
  Tour,
  Cross,
  cat,
} from "@/components/studio/shell";

const PAGE_URL = `${SITE_URL}/lala/`;

const LINK_PREVIEW = `${SITE_URL}/studio/art/lala-share.png`;

export const metadata: Metadata = {
  title: { absolute: "Lala: Offline AI Song Maker for iPhone, with Real Vocals" },
  description:
    "Type anything and hear it sung, with real vocals, made on your iPhone in 23 languages, even offline. 3 free songs a day, pay once for more. iPhone 15 Pro and newer.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    siteName: "Lala",
    title: "Lala: Type anything. Hear it sung.",
    description:
      "Songs with real vocals about anyone or anything, written and sung on your iPhone. No credits, no account, your words stay on the phone.",
    url: PAGE_URL,
    images: [
      {
        url: LINK_PREVIEW,
        width: 1200,
        height: 630,
        alt: "Lala: type anything, hear it sung. A record cover for Luna, a cat who sings at five in the morning",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: [LINK_PREVIEW] },
  icons: { apple: "/lala/apple-icon.png" },
  // Smart App Banner only once the app is live.
  ...(SERENADA.IS_RELEASED ? { itunes: { appId: SERENADA.appId } } : {}),
};
export const viewport: Viewport = { themeColor: "#fcf4e5", colorScheme: "light" };

/** Example songs made with the app's own engine and settings (1 minute, best of 3 takes by words actually sung;
 * long intros trimmed for the web). Sources: VocalSongApp/work/examples-v3/listen. */
const examples = [
  {
    id: "cat-en",
    title: "Luna, 5 AM",
    forName: "",
    style: "Pop",
    voice: "Female",
    language: "en",
    languageName: "English",
    about: "My cat Luna, who screams at 5 am. Upbeat pop, sung like a love song to a tiny alarm clock.",
    lyrics:
      "[verse]\nLuna screams at five a.m.\nEvery morning, here we go again\nShe wants her breakfast, wants it now\nA tiny tiger shouting meow\n\n[chorus]\nOh Luna, Luna, let me sleep\nFive more minutes, not a peep\nYou rule this house, we both know why\nMy little alarm clock with green eyes\n\n[verse]\nShe knocks the cup right off the shelf\nAnd looks so proud of her own self\nI give up, I'm out of bed\nThe queen is purring, she's been fed\n\n[chorus]\nOh Luna, Luna, let me sleep\nFive more minutes, not a peep",
    palette: ["#1F6F6B", "#F2B632", "#E8452C", "#F6EFE3"],
    src: "/lala/examples/cat-en.m4a",
  },
  {
    id: "pizza-en",
    title: "The Last Slice",
    forName: "",
    style: "Ballad",
    voice: "Female",
    language: "en",
    languageName: "English",
    about: "The last slice of pizza, as a heartbreak piano ballad.",
    lyrics:
      "[verse]\nThere it lies in the open box\nOne last slice, and the kitchen clock\nYou looked at me, I looked at you\nWe both knew what we had to do\n\n[chorus]\nOh, last slice of pizza\nYou were never meant to stay\nI said take it, I'm not hungry\nThen I cried and looked away\n\n[verse]\nPepperoni, cheese and gold\nSome love stories don't get old",
    palette: ["#E58FA0", "#E8452C", "#F2B632", "#1B1712"],
    src: "/lala/examples/pizza-en.m4a",
  },
  {
    id: "montag-de",
    title: "Montag",
    forName: "",
    style: "Rock",
    voice: "Male",
    language: "de",
    languageName: "German",
    about: "Monday. Again. A German rock song about a cold coffee, a missed bus and ten urgent emails.",
    lyrics:
      "[verse]\nMontag früh, der Wecker schreit\nIch bin noch lange nicht bereit\nDer Kaffee kalt, der Bus ist weg\nMein Hemd hat einen großen Fleck\n\n[chorus]\nMontag, Montag, lass mich in Ruh\nIch mach die Augen wieder zu\nMorgen wird es besser sein\nHeute bleib ich lieber klein\n\n[verse]\nIm Büro brennt schon das Licht\nDer Chef will heute ein Gesicht\nZehn Mails, die alle dringend sind\nUnd draußen pfeift ein kalter Wind\n\n[chorus]\nMontag, Montag, lass mich in Ruh\nIch mach die Augen wieder zu\nMorgen wird es besser sein",
    palette: ["#1B1712", "#E8452C", "#F2B632", "#F6EFE3"],
    src: "/lala/examples/montag-de.m4a",
  },
  {
    id: "pablo-es",
    title: "Ay, Pablo",
    forName: "",
    style: "Reggaeton",
    voice: "Male",
    language: "es",
    languageName: "Spanish",
    about: "My friend Pablo, who is always late. A Spanish reggaeton roast.",
    lyrics:
      "[verse]\nPablo siempre llega tarde\nDice que el tráfico arde\nSu reloj no sabe andar\nY el café se va a enfriar\n\n[chorus]\nAy Pablo, Pablo, dónde estás\nTe esperamos una hora más\nTe queremos, es verdad\nPero llega ya, por favor\n\n[verse]\nPierde llaves, pierde el tren\nPierde el móvil también\nSi la boda fuera hoy\nLlegaría mañana, yo me voy",
    palette: ["#F2B632", "#E8452C", "#1F6F6B", "#1B1712"],
    src: "/lala/examples/pablo-es.m4a",
  },
  {
    id: "legday-en",
    title: "Leg Day",
    forName: "",
    style: "Hip-hop",
    voice: "Male",
    language: "en",
    languageName: "English",
    about: "Leg day, no excuses. A hip-hop gym anthem for anyone who will take the lift tomorrow.",
    lyrics:
      "[verse]\nAlarm at six and I'm already up\nProtein shake in a plastic cup\nEverybody's skipping, I don't care\nSquat rack waiting, see me there\n\n[chorus]\nLeg day, no excuses\nHeavy on the bar and I don't lose this\nTomorrow every stair's a mountain\nToday I'm a legend, keep counting\n\n[verse]\nTen more reps and my legs are shaking\nCoach is yelling and the floor is quaking\nChicken legs are history",
    palette: ["#1B1712", "#F2B632", "#E8452C", "#F6EFE3"],
    src: "/lala/examples/legday-en.m4a",
  },
  {
    id: "anime-ja",
    title: "チャイムが鳴る前に",
    forName: "",
    style: "Anime",
    voice: "Female",
    language: "ja",
    languageName: "Japanese",
    about: "“Before the bell rings”: late for school with toast in your mouth, as an anime opening.",
    lyrics:
      "[verse]\n目覚ましが鳴らない朝\nパンをくわえて走り出す\n信号は全部赤なのに\n心はずっと青信号\n\n[chorus]\n遅刻ギリギリ 全力で\n風を切って 飛んでいけ\n今日の私は 止まらない\nチャイムが鳴る前に\n\n[verse]\n曲がり角で ぶつかって\n運命なんて 信じない\n宿題は家に忘れたけど\n夢だけは 持ってきた\n\n[chorus]\n遅刻ギリギリ 全力で\n風を切って 飛んでいけ\n今日の私は 止まらない\nチャイムが鳴る前に",
    palette: ["#E8452C", "#F6EFE3", "#1F6F6B", "#F2B632"],
    src: "/lala/examples/anime-ja.m4a",
  },
];
const languages = [
  "English",
  "German",
  "Bulgarian",
  "Spanish",
  "French",
  "Italian",
  "Portuguese",
  "Dutch",
  "Polish",
  "Romanian",
  "Greek",
  "Turkish",
  "Ukrainian",
  "Russian",
  "Swedish",
  "Japanese",
  "Korean",
  "Chinese",
  "Hindi",
  "Indonesian",
  "Vietnamese",
  "Thai",
  "Arabic",
];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: SERENADA.storeName,
  applicationCategory: "MusicApplication",
  operatingSystem: "iOS 26 or later",
  url: PAGE_URL,
  ...(SERENADA.IS_RELEASED
    ? {
        downloadUrl: SERENADA.appStoreUrl,
        sameAs: [SERENADA.appStoreUrl, SERENADA.tiktokUrl],
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      }
    : {}),
  image: LINK_PREVIEW,
  description:
    "Type anything and hear it sung. Songs with real vocals, made fully on your iPhone. 23 languages, no account, no credits, one-time purchase.",
  publisher: { "@type": "Organization", name: "Murmur Apps", url: `${SITE_URL}/` },
};

const lengths = ["0:53", "0:52", "0:55", "0:53", "0:52", "0:52"];
const faq: { q: string; a: React.ReactNode }[] = [
  {
    q: "Can I use my own lyrics?",
    a: "Yes. Paste your words, or give Lala an idea and edit the draft before it sings. Automatic drafting depends on Apple Intelligence and language support. In some languages you write the lyrics yourself.",
  },
  {
    q: "Does it really run on my iPhone?",
    a: (
      <>
        Yes. The singing model runs on your iPhone&rsquo;s chip; no server makes your song. On first launch
        Lala downloads its music studio once (about 2.6 GB, Wi-Fi recommended; the app tells you the size
        before it starts). After that it works offline. On an iPhone 17 Pro a 1-minute song takes about 20
        seconds.
      </>
    ),
  },
  {
    q: "Which iPhones does it work on?",
    a: (
      <>
        iPhone 15 Pro and newer, with iOS 26 or later. Singing a song needs the memory and chip of these
        iPhones, so the App Store won&rsquo;t offer Lala on older models.
      </>
    ),
  },
  {
    q: "Is it private?",
    a: (
      <>
        Yes. There is no account. Names, the things you write about someone, lyrics and songs are made and
        kept on your iPhone and are never uploaded. The app can send anonymous usage statistics (a new random
        ID each launch, never your words or songs), and you can switch that off in Settings. Details in the{" "}
        <a href={SERENADA.privacyPath}>privacy policy</a>.
      </>
    ),
  },
  {
    q: "How long can a song be?",
    a: (
      <>
        Free songs are up to 1 minute. With the one-time unlock you can make songs of 2, 3, 5 or 10 minutes.
        Long songs take a few minutes to make, and Lala needs to stay open while it sings.
      </>
    ),
  },
  {
    q: "Does it sing my lyrics word for word?",
    a: (
      <>
        Mostly, but not always. Like every AI singer, it sometimes skips or changes a few words, and every
        take is a little different. If a line matters, make another take or keep the lyrics short.
      </>
    ),
  },
  {
    q: "Are my chats uploaded?",
    a: (
      <>
        No. Text you type or paste is turned into a song on your iPhone. No server reads it. You can check:
        switch on airplane mode and make a song.
      </>
    ),
  },
  {
    q: "Which languages can it sing?",
    a: (
      <>
        Lala sings in 23 languages: {languages.join(", ")}. You can also write your own lyrics in any of them.
      </>
    ),
  },
  {
    q: "How much does it cost?",
    a: (
      <>
        Free: 3 new songs a day, up to 1 minute each, forever. New takes and redos of a song don&rsquo;t
        count. One purchase of {SERENADA.price} (or the local price in your country) unlocks unlimited songs
        up to 10 minutes and lyric videos without the Lala end card. It is not a subscription.
      </>
    ),
  },
  {
    q: "Can I use the songs anywhere?",
    a: (
      <>
        The songs are yours to share and use. They are marked as AI-generated in the audio file and in the
        lyric videos. Please don&rsquo;t use them to imitate real artists or pass them off as human
        recordings; Lala won&rsquo;t sing &ldquo;in the voice of&rdquo; a real singer.
      </>
    ),
  },
  {
    q: "I need music for a video. Is Lala right for that?",
    a: (
      <>
        Lala is for songs with singing. For background music for videos, photos and games, try{" "}
        <a href={MURMUR.path}>Murmur</a>, our app for royalty-free instrumentals. It also runs on your iPhone.
      </>
    ),
  },
  {
    q: "Which AI model sings?",
    a: (
      <>
        ACE-Step 1.5, an open-source music model. Its makers say it was trained on licensed, royalty-free and
        synthetic music. Lala runs it on your iPhone, adapted for Apple silicon.
      </>
    ),
  },
  {
    q: "When can I get it?",
    a: SERENADA.IS_RELEASED ? (
      <>It&rsquo;s on the App Store now.</>
    ) : (
      <>
        Lala is in testing now. Want to try it early on TestFlight? Email{" "}
        <a href={SERENADA.waitlistMailto}>{CONTACT_EMAIL}</a> with your iPhone model and you&rsquo;ll get an
        invite when testing opens up.
      </>
    ),
  },
];

const steps = [
  {
    id: "idea",
    name: "Start",
    body: "Pick Birthday and add Mia’s name for the chorus. Type an inside joke, a memory or a few lines of your own.",
    file: "/lala/screens/03-create.webp",
    alt: "Occasions and song starters in Lala",
  },
  {
    id: "lyrics",
    name: "Lyrics",
    body: "Edit the draft and pick a style. Choose a female voice, a male voice or a duet. Follow along as Lala sings Mia’s name.",
    file: "/lala/screens/10-lyrics.webp",
    alt: "The words highlighted as Happy Birthday, Mia plays",
  },
  {
    id: "send",
    name: "Share",
    body: "Send Mia the audio or a lyric video with cover art for WhatsApp, Stories or Reels. Every song is saved in My Songs.",
    file: "/lala/screens/06-player-example.webp",
    alt: "Happy Birthday, Mia on the Lala player",
  },
];

const singles = examples.map((song, i) => ({
  ...song,
  length: lengths[i],
  chorus: song.lyrics.split("[chorus]\n")[1]?.split("\n\n")[0] ?? song.lyrics,
  label: ["Luna, 5 AM", "The Last Slice", "Montag", "Ay, Pablo", "Leg Day", "Before the Bell"][i],
}));

export default function LalaPage() {
  return (
    <Shell page="lala">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ma-shell ma-intro">
        <div className="ma-pitch">
          <Word app="lala" />
          <h1>
            Type anything.
            <br />
            <em>Hear it sung.</em>
          </h1>
          <p>
            Turn an idea or your own lyrics into a song with vocals in 23 languages. Made on your iPhone, even
            offline.
          </p>
          <div className="ma-get">
            <Install app="lala" />
            <span>
              {SERENADA.IS_RELEASED ? "3 free songs a day" : "Email for TestFlight"}
              <br />
              iPhone 15 Pro or newer
            </span>
          </div>
        </div>
        <div className="ma-single">
          <Record
            source={cat}
            name="Luna, 5 AM"
            art="cat-en"
            alt="A cat sings at five in the morning beside a ringing alarm clock"
          />
          <div>
            <h2>Luna, 5 AM</h2>
            <p>“My cat Luna screams for breakfast at five.”</p>
          </div>
          <Timeline name="Luna, 5 AM" src={cat} total={lengths[0]} />
        </div>
      </section>
      <section id="examples" className="ma-songs">
        <div className="ma-shell ma-section">
          <div className="ma-splitline">
            <h2>The songbook.</h2>
            <p>Tap a cover to hear the song, read the lyrics and see the original idea.</p>
          </div>
          <div className="ma-singles" role="group" aria-label="Songs">
            {singles.map((song, i) => (
              <button
                key={song.id}
                data-track={song.src}
                data-name={song.title}
                data-song={song.id}
                aria-pressed={i === 1}
                aria-label={"Play " + song.title}
              >
                <span className="ma-cover">
                  <Image
                    unoptimized
                    src={"/studio/art/" + song.id + ".webp"}
                    alt=""
                    width="448"
                    height="448"
                    loading="lazy"
                  />
                  <Play />
                </span>
                <b>{song.label}</b>
                <small>{song.style}</small>
              </button>
            ))}
          </div>
          <div id="song-lyrics" className="ma-story">
            {singles.map((song, i) => (
              <article key={song.id} data-words={song.id} hidden={i !== 1}>
                <div className="ma-notes">
                  <p className="ma-kicker">The idea</p>
                  <p>{song.about}</p>
                  <h3 lang={song.language}>{song.title}</h3>
                  <p>
                    {song.style} · {song.languageName} · {song.voice.toLowerCase()} voice
                  </p>
                  <Timeline name={song.title} src={song.src} total={song.length} />
                </div>
                <div className="ma-insert">
                  <div>
                    <p className="ma-kicker">Chorus</p>
                    <Word app="lala" />
                  </div>
                  <blockquote lang={song.language}>{song.chorus}</blockquote>
                  <button data-open={"words-" + song.id} aria-haspopup="dialog">
                    Full lyrics
                  </button>
                </div>
                <dialog
                  className="ma-fullsong"
                  id={"words-" + song.id}
                  aria-label={"Lyrics for " + song.title}
                >
                  <div className="ma-songtop">
                    <div>
                      <h3 lang={song.language}>{song.title}</h3>
                      <button data-close="" aria-label="Close lyrics">
                        <Cross />
                      </button>
                    </div>
                    <Timeline name={song.title} src={song.src} total={song.length} />
                  </div>
                  <div className="ma-fulltext" lang={song.language}>
                    {song.lyrics.split("\n\n").map((verse, n) => (
                      <div key={n}>
                        <p className="ma-kicker">{verse.split("\n")[0].slice(1, -1)}</p>
                        <p>{verse.slice(verse.indexOf("\n") + 1)}</p>
                      </div>
                    ))}
                  </div>
                </dialog>
              </article>
            ))}
          </div>
          <p className="ma-credit">
            These six demos were made on a Mac with Lala’s engine and settings. In the app, your iPhone does
            the work.
          </p>
        </div>
      </section>
      <Tour
        app="lala"
        frames={steps}
        heading={
          <>
            A birthday song
            <br />
            <em>for Mia.</em>
          </>
        }
      />
      <section className="ma-shell ma-columns ma-chat">
        <div>
          <p className="ma-kicker">Text to song</p>
          <h2>
            Paste a chat.
            <br />
            <em>Hear it sung.</em>
          </h2>
          <p>Try a conversation, a poem or a note. Your words stay on your iPhone, even in airplane mode.</p>
        </div>
        <dl>
          <div>
            <dt>Sam</dt>
            <dd>did you take my charger again</dd>
          </div>
          <div>
            <dt>Alex</dt>
            <dd>borrowed. big difference</dd>
          </div>
          <div>
            <dt>Sam</dt>
            <dd>that’s the third one this month</dd>
          </div>
        </dl>
      </section>
      <section id="pricing" className="ma-price">
        <div className="ma-shell ma-section ma-columns">
          <h2>
            Three free songs
            <br />
            <em>every day.</em>
          </h2>
          <div className="ma-prose">
            <h3>Free</h3>
            <p>Up to a minute per song. Try as many takes of the same song as you like.</p>
            <hr />
            <h3>{SERENADA.price} once</h3>
            <p>
              Make unlimited songs up to ten minutes long and remove the Lala end card from lyric videos.
              Prices vary by country.
            </p>
          </div>
        </div>
      </section>
      <Questions>
        {faq.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </Questions>
      <Close app="lala" />
    </Shell>
  );
}
