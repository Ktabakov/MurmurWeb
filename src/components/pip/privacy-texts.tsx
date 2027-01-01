import Link from "next/link";
import type { ReactNode } from "react";
import { PIP_APP } from "@/lib/site";
import type { PipLang } from "./texts";

/**
 * Written from the app's code (23 December 2026): App/Events.swift, Sound/Ear.swift, Sound/Echo.swift, App/Reminder.swift,
 * App/Shop.swift, App/Store.swift. The lists of what is counted are the ones the app itself shows under "What exactly we send".
 * Change this page before a version that stores or sends anything new.
 */
export type PrivacyTexts = {
  title: string;
  description: string;
  updated: string;
  short: string[];
  sections: { head: string; body: ReactNode }[];
};

const mail = <a href={`mailto:${PIP_APP.email}`}>{PIP_APP.email}</a>;
const imprint = <Link href="/impressum/">Impressum</Link>;
const out = (href: string, text: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);
const APPLE = "https://www.apple.com/legal/privacy/";
const POSTHOG = "https://posthog.com/privacy";
const REVENUECAT = "https://www.revenuecat.com/privacy";

export const PRIVACY: Record<PipLang, PrivacyTexts> = {
  en: {
    title: "Privacy",
    description: `What ${PIP_APP.name} keeps on your iPhone, what it counts if you say yes, and what it never sends.`,
    updated: "For the iPhone app. Updated on 1\u00a0January 2027.",
    short: [
      "There is no account. We never ask for your name, email address or phone number.",
      "What you learn stays on your iPhone. We have no server of our own.",
      "We count how lessons go only if you say yes. You can take that back at any time.",
      "There are no ads, and we don’t sell data.",
    ],
    sections: [
      {
        head: "Who is responsible",
        body: (
          <p>
            The controller under the EU General Data Protection Regulation (GDPR) is Konstantin Tabakov (Murmur Apps), Germany. Contact
            details are in the {imprint}. Email: {mail}.
          </p>
        ),
      },
      {
        head: "What stays on your iPhone",
        body: (
          <>
            <p>
              Your progress, your answers, your settings and the time of your reminder are kept in the app’s own storage. They are not sent
              to us. If you back up your iPhone, they are in the backup too. You can delete your progress in the app’s settings, and
              deleting the app deletes everything.
            </p>
            <p>
              When you tap “My answer was right too”, the app notes that answer on your iPhone. You decide in the settings whether to send us the
              list or to empty it.
            </p>
          </>
        ),
      },
      {
        head: "When you speak",
        body: (
          <>
            <p>
              In German and English lessons you can say sentences out loud. The app asks for the microphone first. Apple’s speech recognition turns your
              voice into text. If your iPhone can do that by itself, nothing leaves it. If it can’t, iOS sends the sound to Apple, and{" "}
              {out(APPLE, "Apple’s privacy policy")} applies. The app compares the text with the sentence and keeps neither text nor sound.
            </p>
            <p>
              In the Bulgarian course the app records you, so that you can hear yourself next to the voice from the course. That one
              recording is a temporary file on your iPhone and is deleted after the exercise. You can skip every speaking exercise.
            </p>
          </>
        ),
      },
      {
        head: "Counting, only with your yes",
        body: (
          <>
            <p>
              You can turn on usage statistics when you choose where to start. Older versions ask after the second lesson. Statistics are off by default. You can change this at any time in
              the settings, under “Anonymous statistics”. When you switch it off, whatever is still waiting on your iPhone is deleted.
            </p>
            <p>With your yes, the app sends:</p>
            <ul>
              <li>
                which lessons start, end or stop halfway, how much is right, and which words and sentences from the course are difficult
              </li>
              <li>where you start, whether you finish Pip’s greeting, open the passport, a stamp or widget instructions, and whether you come back through a reminder or widget</li>
              <li>where you see the price and how checkout and purchase restoration go</li>
              <li>whether you use the app on the first day we count and 1, 7 and 30 days later. The phone keeps the start date and a list of days counted until you turn statistics off</li>
              <li>the result of the placement test, the reviewing, and whether speaking works</li>
              <li>
                whether there is a reminder and when (morning, midday, evening), whether the page with the price was open, whether the
                course is bought, and whether we asked for a rating
              </li>
              <li>which course it is, how many lessons are done, the time of all this, and whether something in the app doesn’t work</li>
              <li>
                the iPhone model, the versions of the app and iOS, whether the app is from the App Store or TestFlight, the country from your
                settings, and how many days ago the app was installed (30 at most)
              </li>
            </ul>
            <p>It never sends what you write or say, recordings of your voice, your name, your email address or your location.</p>
            <p>
              Each launch gets a fresh random number. We don’t create a profile or use a permanent identifier for these statistics. The data goes to {out(POSTHOG, "PostHog")}, to servers in the EU. Like any server, PostHog sees
              your internet address when the data arrives; it is not stored with the data. Without internet, up to 200 entries wait on your
              iPhone until there is a connection.
            </p>
          </>
        ),
      },
      {
        head: "The reminder",
        body: (
          <p>
            If you like, Pip calls you once a day at the time you choose. Your iPhone plans these notifications itself. No server is
            involved.
          </p>
        ),
      },
      {
        head: "Buying the course",
        body: (
          <>
          <p>
            You buy the whole course once, through Apple’s App Store. Apple takes care of the payment and of your Apple Account. We don’t see
            your name, email address or payment details. The app asks Apple on your iPhone whether the course is bought. Apple sends us sales
            reports without names.
          </p>
          <p>
            In versions with sales reporting enabled, when you buy or restore the course, the app also tells {out(REVENUECAT, "RevenueCat")} in the United States, so that we see our sales
            in one place: the App Store record of the purchase (product, price, currency, date, country of the store) with a random number that
            belongs to this installation. Like any server, it sees your internet address when the data arrives. If you never buy, nothing goes
            there. (Art.&nbsp;6(1)(f) GDPR: our interest in keeping track of sales.)
          </p>
          </>
        ),
      },
      {
        head: "Crash reports",
        body: (
          <p>
            The app contains no crash-reporting software from other companies. If your iPhone’s settings allow Apple to share analytics with
            app developers, Apple may give us reports without names.
          </p>
        ),
      },
      {
        head: "When you write to us",
        body: (
          <p>
            If you write to us, we read your address and your message to answer you and to fix the mistake. The app only prepares such an
            email: you see all of it, including the version and the exercise, before you send it. Our mailbox is with Google (Gmail). If you
            ask us on this website to tell you when the app is out, we write once and then delete your address.
          </p>
        ),
      },
      {
        head: "This website",
        body: (
          <p>
            murmurapps.com sets no cookies and doesn’t count visitors. The pages are on GitHub Pages; GitHub sees your internet address and
            which page you open. Letters, pictures and sounds come from the same address.
          </p>
        ),
      },
      {
        head: "Legal bases",
        body: (
          <ul>
            <li>Counting: your consent (Art.&nbsp;6(1)(a) GDPR).</li>
            <li>
              Learning, speaking, the reminder and buying: so that the app does what you want it to do (Art.&nbsp;6(1)(b)). Sales records: duties
              under tax law (Art.&nbsp;6(1)(c)).
            </li>
            <li>Emails and running the website: our legitimate interest in answering you and showing a secure page (Art.&nbsp;6(1)(f)).</li>
          </ul>
        ),
      },
      {
        head: "Outside the EU",
        body: (
          <p>
            Apple, Google, GitHub and RevenueCat are in the United States. If data gets there, the EU–U.S. Data Privacy Framework applies, or the European
            Commission’s Standard Contractual Clauses (Art.&nbsp;46 GDPR). The data we count is with PostHog in the EU.
          </p>
        ),
      },
      {
        head: "How long",
        body: (
          <p>
            What is on your iPhone: until you delete it. The data we count: as long as it helps us make the course better. Emails: as long as
            we need them to answer. Sales records: as long as tax law requires.
          </p>
        ),
      },
      {
        head: "Children",
        body: <p>If you are under 16, please ask your parents before you say yes to counting.</p>,
      },
      {
        head: "Your rights",
        body: (
          <p>
            You can ask which data we have about you (Art.&nbsp;15 GDPR), have it corrected (Art.&nbsp;16) or deleted (Art.&nbsp;17), limit its use (Art.&nbsp;18), take it with you (Art.&nbsp;20), object (Art.&nbsp;21) and take back a yes at any time (Art.&nbsp;7(3)). An email is enough. There is no
            account, and the data we count doesn’t lead to you, so we usually can’t tell which of it is yours. You always get an answer. You
            can also complain to a data protection authority, for example where you live.
          </p>
        ),
      },
      {
        head: "Changes",
        body: <p>If the app ever handles data differently, we change this page and its date first.</p>,
      },
    ],
  },

  bg: {
    title: "Поверителност",
    description: `Какво пази ${PIP_APP.name} на твоя iPhone, какво брои, ако кажеш „да“, и какво никога не изпраща.`,
    updated: "За приложението за iPhone. Обновено на 1\u00a0януари 2027\u00a0г.",
    short: [
      "Няма акаунт. Никога не питаме за име, имейл или телефон.",
      "Това, което учиш, остава на твоя iPhone. Собствен сървър нямаме.",
      "Броим как вървят уроците само ако кажеш „да“. Можеш да размислиш по всяко време.",
      "Няма реклами и не продаваме данни.",
    ],
    sections: [
      {
        head: "Кой отговаря",
        body: (
          <p>
            Администратор на личните данни по Общия регламент за защита на данните (GDPR) е Konstantin Tabakov (Murmur Apps), Германия.
            Данните за контакт са в {imprint}. Имейл: {mail}.
          </p>
        ),
      },
      {
        head: "Какво остава на твоя iPhone",
        body: (
          <>
            <p>
              Напредъкът, отговорите, настройките и часът на напомнянето се пазят в паметта на приложението. Не стигат до нас. Ако правиш
              резервно копие на телефона, те са и в него. От настройките на приложението можеш да изтриеш напредъка, а с приложението се
              изтрива всичко.
            </p>
            <p>
              Когато натиснеш „Моят отговор също е верен“, приложението записва този отговор на твоя iPhone. От настройките решаваш дали да ни
              изпратиш списъка, или да го изчистиш.
            </p>
          </>
        ),
      },
      {
        head: "Когато говориш",
        body: (
          <>
            <p>
              В уроците по немски и английски можеш да казваш изречения на глас. Преди това приложението иска достъп до микрофона. Разпознаването на реч на Apple
              превръща гласа ти в текст. Ако твоят iPhone може сам, нищо не излиза от него. Ако не може, iOS изпраща звука на Apple и важи{" "}
              {out(APPLE, "политиката за поверителност на Apple")}. Приложението сравнява текста с изречението и не пази нито текста, нито
              звука.
            </p>
            <p>
              В курса по български приложението те записва, за да чуеш себе си до гласа от курса. Този единствен запис е временен файл на
              твоя iPhone и се изтрива след упражнението. Всяко упражнение с говорене може да се пропусне.
            </p>
          </>
        ),
      },
      {
        head: "Броенето, само с твоето „да“",
        body: (
          <>
            <p>
              Когато избираш откъде да започнеш, можеш да включиш статистиката. В по-старите версии приложението пита след втория урок. По подразбиране статистиката е изключена. От настройките можеш да го промениш по
              всяко време: „Анонимна статистика“. Когато я изключиш, се изтрива и това, което още чака на телефона.
            </p>
            <p>С твоето „да“ приложението изпраща:</p>
            <ul>
              <li>кои уроци започват, свършват или спират по средата, колко е вярно и кои думи и изречения от курса са трудни</li>
              <li>откъде започваш, дали завършваш поздрава с Пип, отваряш ли паспорта, печатите и указанията за уиджета и дали се връщаш чрез напомняне или уиджет</li>
              <li>къде виждаш цената и как протича покупката или възстановяването ѝ</li>
              <li>дали използваш приложението в първия ден на броенето и 1, 7 и 30 дни по-късно. Телефонът пази началната дата и отчетените дни, докато не изключиш статистиката</li>
              <li>резултата от теста, преговора и дали говоренето работи</li>
              <li>
                дали има напомняне и кога (сутрин, обяд, вечер), дали страницата с цената е отворена, дали курсът е купен и дали сме помолили за оценка
              </li>
              <li>кой е курсът, колко урока са минати, часа на всичко това и дали нещо в приложението не работи</li>
              <li>
                модела на телефона, версиите на приложението и на iOS, дали приложението е от App Store или от TestFlight, държавата от
                настройките и преди колко дни е инсталирано (най-много 30)
              </li>
            </ul>
            <p>Никога не изпраща какво пишеш и какво казваш, записи на гласа ти, име, имейл или място.</p>
            <p>
              При всяко пускане приложението използва ново случайно число. За тази статистика не създаваме профил и не използваме постоянен идентификатор. Данните отиват в {out(POSTHOG, "PostHog")}, на сървъри в ЕС. Като всеки сървър, PostHog вижда интернет адреса
              ти, когато данните пристигат; с тях той не се пази. Без интернет до 200 записа чакат на телефона, докато има връзка.
            </p>
          </>
        ),
      },
      {
        head: "Напомнянето",
        body: (
          <p>
            Ако искаш, Пип те вика веднъж на ден, в час по твой избор. Тези известия ги планира самият iPhone. В това не участва никакъв
            сървър.
          </p>
        ),
      },
      {
        head: "Покупката",
        body: (
          <>
          <p>
            Целия курс купуваш веднъж, през App Store. Apple се грижи за плащането и за твоя Apple акаунт. Име, имейл и данни за плащане не
            виждаме. Дали курсът е купен, приложението пита Apple направо от телефона. От Apple получаваме отчети за продажбите без имена.
          </p>
          <p>
            Във версиите с включено отчитане на продажбите при покупка или възстановяване приложението съобщава това и на {out(REVENUECAT, "RevenueCat")} в САЩ, за да виждаме продажбите
            си на едно място: записа на App Store за покупката (продукт, цена, валута, дата, държава на магазина) с едно случайно число за тази
            инсталация. Като всеки сървър, той вижда интернет адреса ти, когато данните пристигнат. Ако не купиш, там не отива нищо.
            (чл.&nbsp;6, ал.&nbsp;1, б.&nbsp;„е“ от GDPR: интересът ни да следим продажбите.)
          </p>
          </>
        ),
      },
      {
        head: "Отчети за сривове",
        body: (
          <p>
            В приложението няма софтуер на други фирми за отчети за сривове. Ако в настройките на твоя iPhone е разрешено Apple да споделя
            данни за анализ с разработчиците, може да получим от Apple отчети без имена.
          </p>
        ),
      },
      {
        head: "Когато ни пишеш",
        body: (
          <p>
            Ако ни пишеш, четем адреса и съобщението ти, за да отговорим и да поправим грешката. Приложението само подготвя писмото: виждаш
            всичко, и версията, и упражнението, преди да го изпратиш. Пощата ни е в Google (Gmail). Ако от този сайт ни помолиш да ти пишем,
            когато приложението излезе, пишем веднъж и после изтриваме адреса ти.
          </p>
        ),
      },
      {
        head: "Този сайт",
        body: (
          <p>
            murmurapps.com не използва бисквитки и не брои посетители. Страниците са в GitHub Pages; GitHub вижда интернет адреса ти и коя
            страница отваряш. Шрифтовете, картинките и звуците идват от същия адрес.
          </p>
        ),
      },
      {
        head: "Правни основания",
        body: (
          <ul>
            <li>Броенето: твоето съгласие (чл.&nbsp;6, пар.&nbsp;1, буква&nbsp;„а“ от GDPR).</li>
            <li>
              Ученето, говоренето, напомнянето и покупката: за да прави приложението това, което искаш от него (буква&nbsp;„б“). Документите за
              продажбите: данъчни задължения (буква&nbsp;„в“).
            </li>
            <li>Писмата и работата на сайта: легитимният ни интерес да ти отговорим и да показваме сигурна страница (буква&nbsp;„е“).</li>
          </ul>
        ),
      },
      {
        head: "Извън ЕС",
        body: (
          <p>
            Apple, Google, GitHub и RevenueCat са в САЩ. Ако данни стигнат дотам, важи Рамката за защита на личните данни между ЕС и САЩ или
            стандартните договорни клаузи на Европейската комисия (чл.&nbsp;46 от GDPR). Данните, които броим, са в PostHog в ЕС.
          </p>
        ),
      },
      {
        head: "Колко дълго",
        body: (
          <p>
            Това, което е на твоя iPhone: докато го изтриеш. Данните, които броим: докато ни помагат да направим курса по-добър. Писмата:
            докато ни трябват, за да отговорим. Документите за продажбите: колкото изисква данъчният закон.
          </p>
        ),
      },
      {
        head: "Деца",
        body: <p>Ако си под 16 години, попитай родителите си, преди да кажеш „да“ на броенето.</p>,
      },
      {
        head: "Твоите права",
        body: (
          <p>
            Можеш да поискаш да видиш какви данни имаме за теб (чл.&nbsp;15 от GDPR), да ги поправим (чл.&nbsp;16) или изтрием (чл.&nbsp;17), да
            ограничим използването им (чл.&nbsp;18), да ги вземеш със себе си (чл.&nbsp;20), да възразиш (чл.&nbsp;21) и да оттеглиш своето „да“ по всяко
            време (чл.&nbsp;7, пар.&nbsp;3). Един имейл е достатъчен. Тъй като няма акаунт и данните, които броим, не водят към теб, обикновено не
            можем да познаем кои от тях са твои. Отговор има винаги. Можеш да подадеш жалба и до орган за защита на данните, например там,
            където живееш.
          </p>
        ),
      },
      {
        head: "Промени",
        body: <p>Ако приложението започне да работи с данните по друг начин, първо променяме тази страница и датата горе.</p>,
      },
    ],
  },

  de: {
    title: "Datenschutz",
    description: `Was ${PIP_APP.name} auf deinem iPhone behält, was die App mit deinem Ja zählt und was sie nie sendet.`,
    updated: "Für die iPhone-App. Stand: 1.\u00a0Januar 2027.",
    short: [
      "Es gibt kein Konto. Wir fragen nie nach Name, E-Mail oder Telefonnummer.",
      "Was du lernst, bleibt auf deinem iPhone. Einen eigenen Server haben wir nicht.",
      "Wie die Lektionen laufen, zählen wir nur, wenn du Ja sagst. Das kannst du jederzeit zurücknehmen.",
      "Es gibt keine Werbung, und wir verkaufen keine Daten.",
    ],
    sections: [
      {
        head: "Wer verantwortlich ist",
        body: (
          <p>
            Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist Konstantin Tabakov (Murmur Apps), Deutschland. Die
            Kontaktdaten stehen im {imprint}. E-Mail: {mail}.
          </p>
        ),
      },
      {
        head: "Was auf deinem iPhone bleibt",
        body: (
          <>
            <p>
              Dein Fortschritt, deine Antworten, deine Einstellungen und die Uhrzeit der Erinnerung liegen im Speicher der App. Sie werden
              nicht an uns geschickt. Wenn du dein iPhone sicherst, sind sie auch in der Sicherung. In den Einstellungen der App kannst du
              den Fortschritt löschen, und mit der App wird alles gelöscht.
            </p>
            <p>
              Wenn du auf „Meine Antwort war auch richtig“ tippst, merkt sich die App diese Antwort auf deinem iPhone. In den Einstellungen
              entscheidest du, ob du uns die Liste schickst oder sie leerst.
            </p>
          </>
        ),
      },
      {
        head: "Wenn du sprichst",
        body: (
          <>
            <p>
              Im Deutsch- und Englischkurs kannst du Sätze laut aussprechen. Vorher fragt die App nach dem Mikrofon. Die Spracherkennung von Apple macht aus
              deiner Stimme Text. Kann dein iPhone das allein, bleibt alles auf dem Gerät. Kann es das nicht, schickt iOS den Ton an Apple,
              und es gilt die {out(APPLE, "Datenschutzerklärung von Apple")}. Die App vergleicht den Text mit dem Satz und behält weder Text
              noch Ton.
            </p>
            <p>
              Im Bulgarischkurs nimmt die App dich auf, damit du dich neben der Stimme aus dem Kurs hörst. Diese eine Aufnahme ist eine
              Zwischendatei auf deinem iPhone und wird nach der Übung gelöscht. Jede Sprechübung kannst du überspringen.
            </p>
          </>
        ),
      },
      {
        head: "Mitzählen, nur mit deinem Ja",
        body: (
          <>
            <p>
              Wenn du deinen Einstieg wählst, kannst du die Statistik einschalten. Ältere Versionen fragen nach der zweiten Lektion. Die Statistik ist standardmäßig ausgeschaltet. In den Einstellungen kannst du
              das jederzeit ändern, unter „Anonyme Statistik“. Schaltest du sie aus, wird auch gelöscht, was noch auf dem iPhone wartet.
            </p>
            <p>Mit deinem Ja sendet die App:</p>
            <ul>
              <li>
                welche Lektionen anfangen, enden oder mittendrin aufhören, wie viel richtig ist und welche Wörter und Sätze aus dem Kurs
                schwer sind
              </li>
              <li>wo du einsteigst, ob du die Begrüßung mit Pip abschließt, den Pass, die Stempel oder die Widget-Anleitung öffnest und ob du über eine Erinnerung oder ein Widget zurückkommst</li>
              <li>wo du den Preis siehst und wie der Kauf oder die Wiederherstellung verläuft</li>
              <li>ob du die App am ersten Zähltag und 1, 7 und 30 Tage später nutzt. Dein iPhone speichert das Startdatum und die gezählten Tage, bis du die Statistik ausschaltest</li>
              <li>das Ergebnis des Tests, das Wiederholen und ob das Sprechen klappt</li>
              <li>
                ob es eine Erinnerung gibt und wann (morgens, mittags, abends), ob die Seite mit dem Preis offen war, ob der Kurs gekauft ist und ob wir um eine Bewertung gebeten haben
              </li>
              <li>
                welcher Kurs es ist, wie viele Lektionen geschafft sind, die Uhrzeit dazu und ob etwas in der App nicht geht
              </li>
              <li>
                das iPhone-Modell, die Versionen von App und iOS, ob die App aus dem App Store oder aus TestFlight kommt, das Land aus den
                Einstellungen und vor wie vielen Tagen die App installiert wurde (höchstens 30)
              </li>
            </ul>
            <p>Sie sendet nie, was du schreibst und was du sagst, Aufnahmen deiner Stimme, Name, E-Mail oder Standort.</p>
            <p>
              Bei jedem Start verwendet die App eine neue Zufallszahl. Für diese Statistik erstellen wir kein Profil und verwenden keine dauerhafte Kennung. Die Daten gehen an {out(POSTHOG, "PostHog")}, auf Server in der EU. Wie jeder Server
              sieht PostHog deine Internetadresse, wenn die Daten ankommen; mit ihnen gespeichert wird sie nicht. Ohne Internet warten bis zu
              200 Einträge auf dem iPhone, bis es wieder eine Verbindung gibt.
            </p>
          </>
        ),
      },
      {
        head: "Die Erinnerung",
        body: (
          <p>
            Wenn du möchtest, ruft Pip dich einmal am Tag, zu der Zeit, die du aussuchst. Diese Mitteilungen plant dein iPhone selbst. Ein
            Server ist nicht beteiligt.
          </p>
        ),
      },
      {
        head: "Der Kauf",
        body: (
          <>
          <p>
            Den ganzen Kurs kaufst du einmal, über den App Store. Apple kümmert sich um die Zahlung und um dein Apple-Konto. Name, E-Mail und
            Zahlungsdaten sehen wir nicht. Ob der Kurs gekauft ist, fragt die App auf deinem iPhone bei Apple nach. Von Apple bekommen wir
            Verkaufsberichte ohne Namen.
          </p>
          <p>
            In Versionen mit aktivierten Verkaufsberichten meldet die App Käufe und Wiederherstellungen auch an {out(REVENUECAT, "RevenueCat")} in den USA, damit wir unsere
            Verkäufe an einem Ort sehen: den Kaufbeleg des App Stores (Produkt, Preis, Währung, Datum, Land des Stores) mit einer Zufallszahl für
            diese Installation. Wie jeder Server sieht er deine Internetadresse, wenn die Daten ankommen. Kaufst du nichts, geht nichts dorthin.
            (Art.&nbsp;6 Abs.&nbsp;1 Buchst.&nbsp;f DSGVO: unser Interesse, die Verkäufe im Blick zu haben.)
          </p>
          </>
        ),
      },
      {
        head: "Absturzberichte",
        body: (
          <p>
            In der App steckt keine Software anderer Firmen für Absturzberichte. Wenn die Einstellungen deines iPhones erlauben, dass Apple
            Analysedaten mit App-Entwicklern teilt, kann Apple uns Berichte ohne Namen geben.
          </p>
        ),
      },
      {
        head: "Wenn du uns schreibst",
        body: (
          <p>
            Schreibst du uns, lesen wir deine Adresse und deine Nachricht, um dir zu antworten und den Fehler zu beheben. Die App bereitet so
            eine E-Mail nur vor: Du siehst alles, auch die Version und die Übung, bevor du sie abschickst. Unser Postfach liegt bei Google
            (Gmail). Bittest du uns auf dieser Website um eine Nachricht zum Start, schreiben wir dir einmal und löschen deine Adresse danach.
          </p>
        ),
      },
      {
        head: "Diese Website",
        body: (
          <p>
            murmurapps.com setzt keine Cookies und zählt keine Besuche. Die Seiten liegen bei GitHub Pages; GitHub sieht deine Internetadresse
            und welche Seite du öffnest. Schriften, Bilder und Töne kommen von derselben Adresse.
          </p>
        ),
      },
      {
        head: "Rechtsgrundlagen",
        body: (
          <ul>
            <li>Mitzählen: deine Einwilligung (Art.&nbsp;6 Abs.&nbsp;1 Buchst.&nbsp;a DSGVO).</li>
            <li>
              Lernen, Sprechen, Erinnerung und Kauf: damit die App tut, was du von ihr möchtest (Buchst.&nbsp;b). Kaufbelege: steuerliche Pflichten
              (Buchst.&nbsp;c).
            </li>
            <li>
              E-Mails und Betrieb der Website: unser berechtigtes Interesse, dir zu antworten und eine sichere Seite zu zeigen (Buchst.&nbsp;f).
            </li>
          </ul>
        ),
      },
      {
        head: "Außerhalb der EU",
        body: (
          <p>
            Apple, Google, GitHub und RevenueCat sitzen in den USA. Kommen Daten dorthin, gilt das EU-U.S. Data Privacy Framework, oder es gelten die
            Standardvertragsklauseln der EU-Kommission (Art.&nbsp;46 DSGVO). Die gezählten Daten liegen bei PostHog in der EU.
          </p>
        ),
      },
      {
        head: "Wie lange",
        body: (
          <p>
            Was auf deinem iPhone liegt: bis du es löschst. Die gezählten Daten: solange sie uns helfen, den Kurs besser zu machen. E-Mails:
            solange wir sie für die Antwort brauchen. Kaufbelege: solange das Steuerrecht es verlangt.
          </p>
        ),
      },
      {
        head: "Kinder",
        body: <p>Bist du unter 16, frag bitte deine Eltern, bevor du Ja zum Mitzählen sagst.</p>,
      },
      {
        head: "Deine Rechte",
        body: (
          <p>
            Du kannst fragen, welche Daten wir über dich haben (Art.&nbsp;15 DSGVO), sie berichtigen (Art.&nbsp;16) oder löschen lassen (Art.&nbsp;17), ihre
            Nutzung einschränken (Art.&nbsp;18), sie mitnehmen (Art.&nbsp;20), widersprechen (Art.&nbsp;21) und ein Ja jederzeit zurücknehmen (Art.&nbsp;7 Abs.&nbsp;3). Eine E-Mail genügt. Weil es kein Konto gibt und die gezählten Daten nicht zu dir führen, können wir meistens nicht erkennen,
            welche davon deine sind. Eine Antwort bekommst du immer. Du kannst dich auch bei einer Datenschutzbehörde beschweren, zum Beispiel
            dort, wo du wohnst.
          </p>
        ),
      },
      {
        head: "Änderungen",
        body: <p>Geht die App einmal anders mit Daten um, ändern wir zuerst diese Seite und das Datum oben.</p>,
      },
    ],
  },
};
