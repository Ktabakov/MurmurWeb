import { PIP_APP } from "@/lib/site";

export type PipLang = "en" | "bg" | "de";
/** Which course a page shows: people who read Bulgarian learn German, people who read German learn Bulgarian. */
export type Course = "de" | "bg";

export type PipTexts = {
  lang: PipLang;
  course: Course;
  path: string;
  title: string;
  description: string;
  /** Two halves per line, so that a narrow screen can put each half on its own line. */
  headline: [[string, string], [string, string]];
  /** Width of the longer line in em (measured, with a little air), so that the headline is as large as the page allows. */
  headlineEm: number;
  lead: string;
  forWhom: string;
  soon: string;
  store: string;
  mailSubject: string;
  mailBody: string;
  pull: string;
  pullLabel: string;
  cafe: { head: string; text: string; alt: string };
  say: { head: string; text: string; sentence: string; meaning: string; hear: string; alt: string };
  words: { head: string; text: string; hear: string; list: [stamp: string, word: string, meaning: string][] };
  night: { head: string; text: string };
  cost: { head: string; text: string; title: string; rows: [what: string, price: string][]; thanks: string };
  small: { head: string; items: string[]; mistake: string };
  end: { head: string; text: string };
  footer: { privacy: string; imprint: string; more: string; languages: string };
};

const GERMAN_STAMPS = ["key", "apple", "coffee", "train", "bread", "bridge", "suitcase", "torte", "flower", "candle", "gift", "sea"];
const GERMAN_WORDS = [
  "der Schlüssel", "der Apfel", "der Kaffee", "der Zug", "das Brot", "die Brücke",
  "der Koffer", "die Torte", "die Blume", "die Kerze", "das Geschenk", "das Meer",
];
const stamps = (names: string[], words: string[], meanings: string[]) =>
  names.map((n, i): [string, string, string] => [n, words[i], meanings[i]]);

export const PIP_TEXTS: Record<PipLang, PipTexts> = {
  en: {
    lang: "en",
    course: "de",
    path: PIP_APP.path,
    title: `${PIP_APP.name}: learn German or Bulgarian with Pip the sloth`,
    description:
      "An iPhone app with Pip the sloth: learn German or Bulgarian, explained in plain English. Every lesson prints one more piece of Pip’s town in color.",
    headline: [["Learn", "German."], ["Color", "the town."]],
    headlineEm: 9.75,
    lead: "An iPhone app with Pip the sloth. Every lesson you finish prints one more piece of Pip’s town in color.",
    forWhom: "Learn German or Bulgarian with English explanations. Bulgarian speakers can learn German or English, and German speakers can learn Bulgarian.",
    soon: "Tell me when it’s out",
    store: "Get it on the App Store",
    mailSubject: "Tell me when it’s out",
    mailBody: "Hello Pip, write to me when the app is out.",
    pull: "Pull Pip along the street",
    pullLabel: "How much of the town is in color",
    cafe: {
      head: "Order a coffee in German.",
      text: "Every lesson happens somewhere: at the café, at the doctor’s, on a platform where the train is late. Mila, Jonas and the waiter are there too. You hear how they say it, and then it’s your turn.",
      alt: "The app: Mila orders a coffee with milk in German while Pip and Jonas sit at the table",
    },
    say: {
      head: "Say it out loud.",
      text: "Pip listens and shows you which words came across. On the bus? Tap “I can’t speak right now” and the lesson goes on quietly.",
      sentence: "Ich stehe um sieben Uhr auf.",
      meaning: "I get up at seven o’clock.",
      hear: "Hear the sentence",
      alt: "The app: a sentence to say out loud, and Pip cheering because it went well",
    },
    words: {
      head: "Every word is a stamp.",
      text: "Tap one and listen. The German course has 951 words and 1,220 sentences. Each one comes back shortly before you would forget it.",
      hear: "Hear",
      list: stamps(GERMAN_STAMPS, GERMAN_WORDS, [
        "the key", "the apple", "the coffee", "the train", "the bread", "the bridge",
        "the suitcase", "the cake", "the flower", "the candle", "the present", "the sea",
      ]),
    },
    night: {
      head: "Five minutes before bed.",
      text: "Choose a reminder time and Pip will skip days when you’ve already practised. There is no streak to lose. The town stays the way it was yesterday.",
    },
    cost: {
      head: "Pay once.",
      text: "Try ten lessons first. If the town grows on you, you buy all of it, one time.",
      title: "Receipt",
      rows: [
        ["The first 10 lessons", "free"],
        ["Then one new lesson a week", "free"],
        ["Reviewing", "always free"],
        ["All lessons in every course", "once"],
        ["Subscription", "none"],
        ["Ads", "none"],
        ["Account", "none"],
        ["Core lessons", "offline"],
      ],
      thanks: "Thank you. Pip",
    },
    small: {
      head: "The small print, printed large.",
      items: [
        "The voices in the course are computer voices. We chose them by ear.",
        "When you speak German, your iPhone turns it into text. If it can’t do that by itself, Apple does it. We keep no recordings.",
        "We count how the lessons go only if you say yes. We never know who you are.",
        "German has 36 topics, 284 lessons and 36 short stories to listen to. Bulgarian has 36 topics, 284 lessons and 33 stories. You need an iPhone with iOS\u00a026.",
      ],
      mistake: "Found a mistake in a lesson? Write to",
    },
    end: { head: "Train’s late? Wonderful.", text: "Twenty minutes are enough for three lessons." },
    footer: { privacy: "Privacy", imprint: "Impressum", more: "More apps by Murmur Apps", languages: "Languages" },
  },

  bg: {
    lang: "bg",
    course: "de",
    path: `${PIP_APP.path}bg/`,
    title: `${PIP_APP.name}: научи немски с Пип`,
    description:
      "Немски за хора, които говорят български. Приложение за iPhone с ленивеца Пип: с всеки урок още една част от града на Пип става цветна.",
    headline: [["Научи", "немски."], ["Оцвети", "града."]],
    headlineEm: 9.2,
    lead: "Приложение за iPhone с ленивеца Пип. С всеки урок още една част от града на Пип става цветна.",
    forWhom: "Избери немски или английски. От първия поздрав до разговор в кафенето, всичко е обяснено на български.",
    soon: "Пиши ми, когато излезе",
    store: "Изтегли от App Store",
    mailSubject: "Пиши ми, когато излезе",
    mailBody: "Здравей, Пип! Пиши ми, когато приложението излезе.",
    pull: "Дръпни Пип по улицата",
    pullLabel: "Колко от града е цветно",
    cafe: {
      head: "Поръчай кафе на немски.",
      text: "Всеки урок се случва някъде: в кафенето, при лекаря, на перона, когато влакът закъснява. Там са Мила, Йонас и келнерът. Чуваш как го казват те, а после е твой ред.",
      alt: "Приложението: Мила поръчва на немски кафе с мляко, а Пип и Йонас са на масата",
    },
    say: {
      head: "Кажи го на глас.",
      text: "Пип слуша и показва кои думи се разбират. Пътуваш с автобуса? Натисни „Сега не мога да говоря“ и урокът продължава тихо.",
      sentence: "Ich stehe um sieben Uhr auf.",
      meaning: "Ставам в седем часа.",
      hear: "Чуй изречението",
      alt: "Приложението: изречение за казване на глас, а Пип се радва, че се е получило",
    },
    words: {
      head: "Всяка дума е пощенска марка.",
      text: "Натисни някоя и чуй думата. В курса има 951 думи и 1220 изречения. Всяка дума се връща малко преди да я забравиш.",
      hear: "Чуй",
      list: stamps(GERMAN_STAMPS, GERMAN_WORDS, [
        "ключът", "ябълката", "кафето", "влакът", "хлябът", "мостът",
        "куфарът", "тортата", "цветето", "свещта", "подаръкът", "морето",
      ]),
    },
    night: {
      head: "Пет минути преди сън.",
      text: "Ако искаш, Пип ти напомня в избран от теб час. Ако вече си учил днес, Пип мълчи. Няма поредица от дни, която да прекъснеш. Градът си стои такъв, какъвто беше вчера.",
    },
    cost: {
      head: "Плащаш веднъж.",
      text: "Първо опитай десет урока. Ако градът ти хареса, го купуваш целия, само веднъж.",
      title: "Касова бележка",
      rows: [
        ["Първите 10 урока", "безплатно"],
        ["После един нов урок всяка седмица", "безплатно"],
        ["Преговорът", "винаги безплатно"],
        ["Всички уроци във всички курсове", "веднъж"],
        ["Абонамент", "няма"],
        ["Реклами", "няма"],
        ["Акаунт", "няма"],
        ["Уроци", "офлайн"],
      ],
      thanks: "Благодаря. Пип",
    },
    small: {
      head: "Дребният шрифт, но едър.",
      items: [
        "Гласовете в курса са компютърни. Избрахме ги на слух.",
        "Когато говориш немски или английски, твоят iPhone превръща речта в текст. Ако не може сам, го прави Apple. Записи не пазим.",
        "Броим как вървят уроците само ако кажеш „да“. Кой си, не знаем.",
        "Курсовете по немски и английски имат по 36 теми, 284 урока и 36 кратки истории за слушане. Нужен е iPhone с iOS\u00a026.",
      ],
      mistake: "Има грешка в урок? Пиши на",
    },
    end: { head: "Влакът закъснява? Чудесно.", text: "Двадесет минути стигат за три урока." },
    footer: { privacy: "Поверителност", imprint: "Impressum", more: "Още приложения от Murmur Apps", languages: "Езици" },
  },

  de: {
    lang: "de",
    course: "bg",
    path: `${PIP_APP.path}de/`,
    title: `${PIP_APP.name}: Bulgarisch lernen mit Pip`,
    description:
      "Bulgarisch für alle, die Deutsch sprechen. Eine iPhone-App mit dem Faultier Pip: Mit jeder Lektion bekommt ein Stück von Pips Stadt seine Farben.",
    headline: [["Lern", "Bulgarisch."], ["Mal die", "Stadt aus."]],
    headlineEm: 10.5,
    lead: "Eine iPhone-App mit dem Faultier Pip. Mit jeder Lektion bekommt ein Stück von Pips Stadt seine Farben.",
    forWhom: "Vom ersten kyrillischen Buchstaben bis zum Einkauf auf dem Markt. Alles ist auf Deutsch erklärt.",
    soon: "Schreib mir, wenn es losgeht",
    store: "Im App Store laden",
    mailSubject: "Schreib mir, wenn es losgeht",
    mailBody: "Hallo Pip, schreib mir, wenn die App da ist.",
    pull: "Zieh Pip die Straße entlang",
    pullLabel: "Wie viel von der Stadt schon Farbe hat",
    cafe: {
      head: "Bestell Kaffee auf Bulgarisch.",
      text: "Jede Lektion spielt irgendwo: im Café, auf dem Markt, am Bahnhof von Plovdiv. Mila, Jonas und die Kellnerin sind auch da. Du hörst, wie sie es sagen, und dann bist du dran.",
      alt: "Die App: Mila bestellt auf Bulgarisch einen Kaffee mit Milch, Pip und Jonas sitzen mit am Tisch",
    },
    say: {
      head: "Sprich es laut aus.",
      text: "Nimm dich auf und hör dich direkt neben der Stimme aus dem Kurs. Du sitzt im Bus? Tipp auf „Ich kann gerade nicht sprechen“, dann geht die Lektion leise weiter.",
      sentence: "Ставам в осем часа.",
      meaning: "Ich stehe um acht Uhr auf.",
      hear: "Satz anhören",
      alt: "Die App: ein Satz zum lauten Nachsprechen, und Pip jubelt, weil es geklappt hat",
    },
    words: {
      head: "Jedes Wort ist eine Briefmarke.",
      text: "Tipp eine an und hör zu. Im Kurs stecken 942 Wörter, 1.134 Sätze und das ganze Alphabet. Jedes Wort kommt wieder, kurz bevor du es vergisst.",
      hear: "Anhören",
      list: stamps(
        ["key", "apple", "coffee", "bread", "bus", "dog", "mountain", "feta", "torte", "tomato", "chocolate", "tea"],
        ["ключ", "ябълка", "кафе", "хляб", "автобус", "куче", "планина", "сирене", "торта", "домат", "шоколад", "чай"],
        [
          "der Schlüssel", "der Apfel", "der Kaffee", "das Brot", "der Bus", "der Hund",
          "das Gebirge", "der Schafskäse", "die Torte", "die Tomate", "die Schokolade", "der Tee",
        ],
      ),
    },
    night: {
      head: "Fünf Minuten vor dem Einschlafen.",
      text: "Wenn du möchtest, erinnert dich Pip zu deiner Wunschzeit. Hast du heute schon gelernt, bleibt Pip still. Es gibt keine Serie, die reißen kann. Die Stadt bleibt, wie sie gestern war.",
    },
    cost: {
      head: "Einmal zahlen.",
      text: "Probier erst zehn Lektionen. Wenn dir die Stadt gefällt, kaufst du sie ganz, ein einziges Mal.",
      title: "Kassenbon",
      rows: [
        ["Die ersten 10 Lektionen", "kostenlos"],
        ["Danach jede Woche eine neue", "kostenlos"],
        ["Wiederholen", "immer kostenlos"],
        ["Alle Kurse und Lektionen", "einmal"],
        ["Abo", "keins"],
        ["Werbung", "keine"],
        ["Konto", "keins"],
        ["Lektionen", "offline"],
      ],
      thanks: "Danke. Pip",
    },
    small: {
      head: "Das Kleingedruckte, groß gedruckt.",
      items: [
        "Die Stimmen im Kurs sind Computerstimmen. Wir haben sie nach Gehör ausgesucht.",
        "Deine Aufnahme bleibt auf dem iPhone und wird nach der Übung gelöscht.",
        "Wie die Lektionen laufen, zählen wir nur, wenn du Ja sagst. Wer du bist, wissen wir nicht.",
        "Der Bulgarischkurs hat 36 Themen, 284 Lektionen und 33 Hörgeschichten. Du brauchst ein iPhone mit iOS\u00a026.",
      ],
      mistake: "Fehler in einer Lektion? Schreib an",
    },
    end: { head: "Zug hat Verspätung? Wunderbar.", text: "Zwanzig Minuten reichen für drei Lektionen." },
    footer: { privacy: "Datenschutz", imprint: "Impressum", more: "Mehr Apps von Murmur Apps", languages: "Sprachen" },
  },
};

export const LANGUAGES: { lang: PipLang; label: string }[] = [
  { lang: "en", label: "English" },
  { lang: "bg", label: "Български" },
  { lang: "de", label: "Deutsch" },
];

export const privacyPath = (lang: PipLang) => `${PIP_TEXTS[lang].path}privacy/`;
