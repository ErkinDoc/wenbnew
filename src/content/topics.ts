// Content of the topic (SEO landing) pages in SK / RU / EN.
// Rules: no promises of results, no unverifiable numbers, no "tests are normal /
// doctors find nothing" framing. Each page: what it is, what I assess, red flags, FAQ.
import type { TopicId, TopicLang } from './slugs';

export interface TopicSection {
  h: string;
  p?: string[];
  list?: string[];
}

export interface TopicContent {
  short: string; // label for links
  title: string; // <title>, max ~60 chars
  description: string; // meta description, max 155 chars
  h1: string;
  lead: string;
  condition?: string; // schema.org MedicalCondition name
  sections: TopicSection[];
  redFlagsTitle: string;
  redFlags: string[];
  faq: { q: string; a: string }[];
  related: TopicId[];
}

export const LAST_REVIEWED = '2026-11-08';

/** Clinical guidelines behind each page (verified links). */
export const TOPIC_SOURCES: Record<TopicId, { title: string; url: string }[]> = {
  about: [],
  'back-pain': [
    { title: 'WHO (2023): Guideline for non-surgical management of chronic primary low back pain in adults', url: 'https://www.who.int/publications/i/item/9789240081789' },
    { title: 'NICE NG59: Low back pain and sciatica in over 16s', url: 'https://www.nice.org.uk/guidance/ng59' },
    { title: 'NICE NG193: Chronic pain in over 16s — assessment and management', url: 'https://www.nice.org.uk/guidance/ng193' },
  ],
  fatigue: [
    { title: 'NICE NG206: ME/CFS — diagnosis and management', url: 'https://www.nice.org.uk/guidance/ng206' },
    { title: 'NICE NG188: Managing the long-term effects of COVID-19', url: 'https://www.nice.org.uk/guidance/ng188' },
    { title: 'NHS: Tiredness and fatigue', url: 'https://www.nhs.uk/symptoms/tiredness-and-fatigue/' },
  ],
  'second-opinion': [
    { title: 'Directive 2011/24/EU on patients’ rights in cross-border healthcare', url: 'https://eur-lex.europa.eu/eli/dir/2011/24/oj' },
  ],
  'third-opinion': [
    { title: 'NICE NG56: Multimorbidity — clinical assessment and management', url: 'https://www.nice.org.uk/guidance/ng56' },
    { title: 'NICE NG193: Chronic pain in over 16s — assessment and management', url: 'https://www.nice.org.uk/guidance/ng193' },
    { title: 'Directive 2011/24/EU on patients’ rights in cross-border healthcare', url: 'https://eur-lex.europa.eu/eli/dir/2011/24/oj' },
  ],
  chiropractic: [
    { title: 'WHO (2023): Guidelines on chronic low back pain — news release', url: 'https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain' },
    { title: 'NICE NG59: Low back pain and sciatica in over 16s', url: 'https://www.nice.org.uk/guidance/ng59' },
  ],
  acupuncture: [
    { title: 'NICE NG193: Chronic pain in over 16s — assessment and management', url: 'https://www.nice.org.uk/guidance/ng193' },
    { title: 'NICE NG59: Low back pain and sciatica in over 16s', url: 'https://www.nice.org.uk/guidance/ng59' },
  ],
  'pain-treatment': [
    { title: 'WHO (2023): Guidelines on chronic low back pain — news release', url: 'https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain' },
    { title: 'NICE NG193: Chronic pain in over 16s — assessment and management', url: 'https://www.nice.org.uk/guidance/ng193' },
  ],
  diagnostics: [
    { title: 'WHO: International Classification of Functioning, Disability and Health (ICF)', url: 'https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health' },
    { title: 'NICE NG193: Chronic pain in over 16s — assessment and management', url: 'https://www.nice.org.uk/guidance/ng193' },
  ],
};

export const TOPIC_UI: Record<
  TopicLang,
  {
    home: string;
    author: string;
    authorName: string;
    authorBio: string;
    reviewed: string;
    updated: string;
    ctaTitle: string;
    ctaText: string;
    ctaForm: string;
    ctaWa: string;
    faq: string;
    related: string;
    more: string;
    method: string;
    sources: string;
    nextReview: string;
    books: string;
    about: string;
  }
> = {
  sk: {
    home: 'Domov',
    author: 'Autor a odborná revízia',
    authorName: 'Dr. Erkinbek Džamanbajev, PhD, MBA',
    authorBio:
      'Lekár s 30+ rokmi klinickej praxe (Kirgizsko, Rusko, Španielsko, Južná Kórea, Ekvádor, Slovensko). Lekárske vzdelanie získal v Kirgizsku (1987), titul špecialistu vo vnútornom lekárstve v Španielsku (2008), PhD v Petrohrade (1996) a diplom doktora lekárskych vied v Moskve (2004). Autor metódy 6D navigácie (Medicine of Coherence) a viac ako 20 kníh. Konzultuje po slovensky, rusky a anglicky.',
    reviewed: 'Posledná revízia',
    updated: 'Aktualizované',
    ctaTitle: 'Prvý krok: bezplatný 6D dotazník',
    ctaText:
      'Vyplníte ho online. Do 48 hodín ho osobne preštudujem a pošlem vám bezplatný predbežný záver s odporúčaniami, aké vyšetrenia doplniť. Konečný záver po doplnení výsledkov stojí 50 € (vopred kartou cez Stripe alebo prevodom).',
    ctaForm: 'Získať celostné zhodnotenie môjho stavu',
    ctaWa: 'Opýtať sa pred objednaním',
    faq: 'Časté otázky',
    related: 'Súvisiace témy',
    more: 'Viac o téme',
    method: 'Ako prebieha 6D klinické zhodnotenie',
    sources: 'Zdroje a odborné odporúčania',
    nextReview: 'Ďalšia revízia: 11/2027',
    books: 'Knihy a publikácie autora',
    about: 'Vzdelanie a prax autora',
  },
  ru: {
    home: 'Главная',
    author: 'Автор и медицинская редакция',
    authorName: 'Др. Эркинбек Джаманбаев, PhD, MBA',
    authorBio:
      'Врач с 30+ годами клинической практики (Кыргызстан, Россия, Испания, Южная Корея, Эквадор, Словакия). Медицинское образование получил в Кыргызстане (1987), звание специалиста по внутренним болезням — в Испании (2008), PhD — в Санкт-Петербурге (1996), диплом доктора медицинских наук — в Москве (2004). Автор метода 6D-навигации (Medicine of Coherence) и более 20 книг. Консультирует на русском, словацком и английском.',
    reviewed: 'Последняя редакция',
    updated: 'Обновлено',
    ctaTitle: 'Первый шаг: бесплатная 6D-анкета',
    ctaText:
      'Заполняется онлайн. В течение 48 часов я лично изучу её и пришлю бесплатное предварительное заключение с рекомендациями по дообследованию. Окончательное заключение по результатам обследований стоит 50 € (заранее картой через Stripe или переводом).',
    ctaForm: 'Получить целостную оценку моего состояния',
    ctaWa: 'Задать вопрос до записи',
    faq: 'Частые вопросы',
    related: 'Связанные темы',
    more: 'Подробнее',
    method: 'Как проходит 6D-оценка',
    sources: 'Источники и клинические рекомендации',
    nextReview: 'Следующая редакция: 11/2027',
    books: 'Книги и публикации автора',
    about: 'Образование и опыт автора',
  },
  en: {
    home: 'Home',
    author: 'Author and medical review',
    authorName: 'Dr. Erkinbek Dzhamanbaev, PhD, MBA',
    authorBio:
      'Physician with 30+ years of clinical practice (Kyrgyzstan, Russia, Spain, South Korea, Ecuador, Slovakia). Medical degree from Kyrgyzstan (1987), specialist title in internal medicine from Spain (2008), PhD from St. Petersburg (1996), Doctor of Medical Sciences diploma from Moscow (2004). Author of the 6D Navigation method (Medicine of Coherence) and more than 20 books. Consults in English, Russian and Slovak.',
    reviewed: 'Last reviewed',
    updated: 'Updated',
    ctaTitle: 'First step: the free 6D questionnaire',
    ctaText:
      'You fill it in online. Within 48 hours I review it personally and send you a free preliminary conclusion with recommendations for further tests. The final conclusion, based on your results, costs €50 (paid in advance by card via Stripe or by bank transfer).',
    ctaForm: 'Get a holistic assessment of my health',
    ctaWa: 'Ask a question first',
    faq: 'Frequently asked questions',
    related: 'Related topics',
    more: 'Read more',
    method: 'How the 6D clinical assessment works',
    sources: 'Sources and clinical guidelines',
    nextReview: 'Next review: 11/2027',
    books: 'Books and publications by the author',
    about: 'Author’s education and experience',
  },
};

export const TOPICS: Record<TopicId, Partial<Record<TopicLang, TopicContent>>> = {
  // ───────────────────────────── BACK PAIN ─────────────────────────────
  about: {
    sk: {
      short: 'O lekárovi: vzdelanie a prax',
      title: 'Dr. Erkin Džamanbajev: vzdelanie a prax lekára',
      description:
        'Lekár s 30+ rokmi praxe v šiestich krajinách. Vzdelanie, tituly, pracoviská a spôsob práce na jednej stránke. Banka pri Piešťanoch a online.',
      h1: 'Dr. Erkinbek Džamanbajev: vzdelanie, prax a spôsob práce',
      lead:
        'Som lekár s viac ako 30-ročnou klinickou praxou. Začínal som v intenzívnej starostlivosti v kardiologickom ústave, potom pokračovalo vnútorné lekárstvo, rehabilitácia a liečba chronickej bolesti. Tu nájdete, kde som študoval, kde som pracoval a ako postupujem.',
      sections: [
        {
          h: 'Vzdelanie a tituly',
          list: [
            'Lekár: Kirgizská štátna lekárska univerzita (1987)',
            'Vnútorné lekárstvo: klinická ordinatúra, Kirgizský ústav kardiológie (1987–1989)',
            'Anestéziológia a resuscitácia: 6-mesačná odborná príprava (1989)',
            'PhD: Vojenská lekárska akadémia, Petrohrad, téma šokové stavy (1996)',
            'Doktor lekárskych vied: diplom vydaný v Moskve (2004)',
            'Titul špecialistu vo vnútornom lekárstve: vydaný v Madride, Španielsko (2008)',
            'MBA: Univerzita v Groningene, Holandsko',
            'Ajurvéda a pančakarma: 6-mesačný diplomový program, Kérala, India (2019)',
          ],
        },
        {
          h: 'Kde som pracoval a učil sa',
          list: [
            'Kirgizsko: Národný kardiologický inštitút, intenzívna starostlivosť a vnútorné lekárstvo (1989–1992); KAMEK Medical Center, Biškek, liečba chronickej bolesti (2018–2019)',
            'Španielsko: stáž v Barcelone; titul špecialistu vo vnútornom lekárstve vydaný v Madride (2008)',
            'Južná Kórea: stáž v Jaseng Hospital v Soule, bolesť chrbtice, manuálna medicína a pohybová akupunktúra',
            'Ekvádor: Hospital Pablo Arturo Suárez, Quito, lekársky konzultant (2018)',
            'Slovensko: ADELI Medical Center, Piešťany, medicínsky riaditeľ (2020–2021); Klinika REFIT, Bratislava, rehabilitácia a liečba bolesti (2022–2023)',
          ],
        },
        {
          h: 'Ako pracujem',
          list: [
            'Najprv čítam dotazník, správy a výsledky. Až potom hovorím o možných príčinách.',
            'Hľadám súvislosti medzi bolesťou, spánkom, stresom, liekmi a metabolizmom.',
            'Výstup je písomný: čo je potvrdené, čo si odporuje a čo ešte treba vyšetriť.',
            'Ak patríte k inému špecialistovi, poviem to priamo.',
            'Liečbu od ošetrujúceho lekára nemením bez dohody s ním a výsledok nesľubujem.',
          ],
        },
        {
          h: 'Doklady',
          p: ['Údaje na tejto stránke vychádzajú z môjho životopisu, diplomov a osvedčení. Kópie dokladov poskytnem na požiadanie.'],
        },
      ],
      redFlagsTitle: '',
      redFlags: [],
      faq: [
        {
          q: 'Prečo sa vaše meno píše rôzne?',
          a: 'Ide o prepis z cyriliky. Dr. Erkin Dzhamanbaev, Dr. Erkinbek Dzhamanbaev, Dr. Erkinbek Džamanbajev a Др. Эркинбек Джаманбаев sú tá istá osoba.',
        },
        {
          q: 'V akých jazykoch konzultujete?',
          a: 'Po slovensky, rusky a anglicky. Správy a výsledky môžete poslať aj v češtine.',
        },
        {
          q: 'Kde vás nájdem?',
          a: 'Osobne po dohode na adrese Bananská 40, 921 01 Banka pri Piešťanoch. Online kdekoľvek v EÚ.',
        },
        {
          q: 'Nahrádzate môjho ošetrujúceho lekára?',
          a: 'Nie. Dávam nezávislý pohľad na celok. Vaši lekári zostávajú a moje odporúčania im môžete ukázať.',
        },
      ],
      related: ['third-opinion', 'diagnostics', 'back-pain'],
    },
    ru: {
      short: 'О враче: образование и опыт',
      title: 'Др. Эркин Джаманбаев: образование и опыт врача',
      description:
        'Врач с 30+ годами практики в шести странах. Образование, звания, места работы и подход на одной странице. Приём рядом с Пьештянами и онлайн.',
      h1: 'Др. Эркинбек Джаманбаев: образование, опыт и подход',
      lead:
        'Я врач с более чем 30-летней клинической практикой. Начинал в интенсивной терапии в институте кардиологии, затем были внутренние болезни, реабилитация и лечение хронической боли. Здесь собрано, где я учился, где работал и как веду пациента.',
      sections: [
        {
          h: 'Образование и звания',
          list: [
            'Врач: Кыргызский государственный медицинский университет (1987)',
            'Внутренние болезни: клиническая ординатура, Кыргызский институт кардиологии (1987–1989)',
            'Анестезиология и реаниматология: 6-месячная специализация (1989)',
            'PhD: Военно-медицинская академия, Санкт-Петербург, тема — шоковые состояния (1996)',
            'Доктор медицинских наук: диплом выдан в Москве (2004)',
            'Звание специалиста по внутренним болезням: выдано в Мадриде, Испания (2008)',
            'MBA: Университет Гронингена, Нидерланды',
            'Аюрведа и панчакарма: 6-месячная дипломная программа, Керала, Индия (2019)',
          ],
        },
        {
          h: 'Где я работал и учился',
          list: [
            'Кыргызстан: Национальный институт кардиологии, интенсивная терапия и внутренние болезни (1989–1992); KAMEK Medical Center, Бишкек, лечение хронической боли (2018–2019)',
            'Испания: стажировка в Барселоне; звание специалиста по внутренним болезням выдано в Мадриде (2008)',
            'Южная Корея: стажировка в Jaseng Hospital в Сеуле, боль в позвоночнике, мануальная медицина и двигательная акупунктура',
            'Эквадор: Hospital Pablo Arturo Suárez, Кито, медицинский консультант (2018)',
            'Словакия: ADELI Medical Center, Пьештяни, медицинский директор (2020–2021); клиника REFIT, Братислава, реабилитация и лечение боли (2022–2023)',
          ],
        },
        {
          h: 'Как я работаю',
          list: [
            'Сначала читаю анкету, выписки и результаты. Только потом говорю о возможных причинах.',
            'Ищу связи между болью, сном, стрессом, лекарствами и обменом веществ.',
            'Итог всегда письменный: что подтверждено, что противоречит друг другу и что ещё нужно проверить.',
            'Если вам нужен другой специалист, скажу об этом прямо.',
            'Не меняю лечение вашего врача без согласования с ним и не обещаю результат.',
          ],
        },
        {
          h: 'Документы',
          p: ['Сведения на этой странице взяты из моего резюме, дипломов и свидетельств. Копии документов предоставлю по запросу.'],
        },
      ],
      redFlagsTitle: '',
      redFlags: [],
      faq: [
        {
          q: 'Почему ваше имя пишут по-разному?',
          a: 'Это варианты передачи с кириллицы. Dr. Erkin Dzhamanbaev, Dr. Erkinbek Dzhamanbaev, Dr. Erkinbek Džamanbajev и Др. Эркинбек Джаманбаев — один и тот же человек.',
        },
        {
          q: 'На каких языках вы консультируете?',
          a: 'На русском, словацком и английском. Документы можно присылать и на чешском.',
        },
        {
          q: 'Где вы принимаете?',
          a: 'Очно по договорённости: Bananská 40, 921 01 Banka, рядом с Пьештянами. Онлайн — в любой стране ЕС.',
        },
        {
          q: 'Вы заменяете моего лечащего врача?',
          a: 'Нет. Я даю независимый взгляд на картину в целом. Ваши врачи остаются, и мои рекомендации можно им показать.',
        },
      ],
      related: ['third-opinion', 'diagnostics', 'back-pain'],
    },
    en: {
      short: 'About the doctor',
      title: 'Dr. Erkin Dzhamanbaev: Education and Experience',
      description:
        'Physician with 30+ years of practice in six countries: education, titles, workplaces and way of working on one page. Near Piešťany and online.',
      h1: 'Dr. Erkinbek Dzhamanbaev: education, experience and approach',
      lead:
        'I am a physician with more than 30 years of clinical practice. I started in intensive care at a cardiology institute, then moved through internal medicine, rehabilitation and chronic pain treatment. This page shows where I studied, where I worked and how I approach a case.',
      sections: [
        {
          h: 'Education and titles',
          list: [
            'Physician: Kyrgyz State Medical University (1987)',
            'Internal medicine: clinical residency, Kyrgyz Institute of Cardiology (1987–1989)',
            'Anesthesiology and intensive care: 6-month specialist training (1989)',
            'PhD: Military Medical Academy, St. Petersburg, on shock states (1996)',
            'Doctor of Medical Sciences: diploma issued in Moscow (2004)',
            'Specialist title in internal medicine: issued in Madrid, Spain (2008)',
            'MBA: University of Groningen, Netherlands',
            'Ayurveda and panchakarma: 6-month diploma program, Kerala, India (2019)',
          ],
        },
        {
          h: 'Where I worked and trained',
          list: [
            'Kyrgyzstan: National Institute of Cardiology, intensive care and internal medicine (1989–1992); KAMEK Medical Center, Bishkek, chronic pain treatment (2018–2019)',
            'Spain: internship in Barcelona; specialist title in internal medicine issued in Madrid (2008)',
            'South Korea: training at Jaseng Hospital in Seoul in spinal pain, manual medicine and motion-style acupuncture',
            'Ecuador: Hospital Pablo Arturo Suárez, Quito, medical consultant (2018)',
            'Slovakia: ADELI Medical Center, Piešťany, medical director (2020–2021); REFIT Clinic, Bratislava, rehabilitation and pain treatment (2022–2023)',
          ],
        },
        {
          h: 'How I work',
          list: [
            'I read the questionnaire, reports and results first. Only then do I talk about possible causes.',
            'I look for links between pain, sleep, stress, medication and metabolism.',
            'The outcome is written: what is confirmed, what conflicts and what still needs checking.',
            'If you need a different specialist, I say so directly.',
            'I do not change your doctor’s treatment without their agreement, and I do not promise results.',
          ],
        },
        {
          h: 'Documents',
          p: ['The details on this page come from my CV, diplomas and certificates. Copies are available on request.'],
        },
      ],
      redFlagsTitle: '',
      redFlags: [],
      faq: [
        {
          q: 'Why is your name spelled differently?',
          a: 'These are transliterations from Cyrillic. Dr. Erkin Dzhamanbaev, Dr. Erkinbek Dzhamanbaev, Dr. Erkinbek Džamanbajev and Др. Эркинбек Джаманбаев are the same person.',
        },
        {
          q: 'Which languages do you consult in?',
          a: 'English, Slovak and Russian. You can also send records in Czech.',
        },
        {
          q: 'Where do you see patients?',
          a: 'In person by appointment at Bananská 40, 921 01 Banka, near Piešťany. Online anywhere in the EU.',
        },
        {
          q: 'Do you replace my treating doctor?',
          a: 'No. I give an independent view of the whole picture. Your doctors stay, and you can show them my recommendations.',
        },
      ],
      related: ['third-opinion', 'diagnostics', 'back-pain'],
    },
  },
  'back-pain': {
    sk: {
      short: 'Bolesť chrbta a krku',
      title: 'Chronická bolesť chrbta a krku | Dr. Džamanbajev',
      description:
        'Bolesť chrbta, ktorá trvá mesiace? Čo ju udržiava, kedy nečakať a ako prebieha komplexné lekárske zhodnotenie. Piešťany a online v EÚ.',
      h1: 'Chronická bolesť chrbta a krku',
      lead:
        'Bolesť chrbta, ktorá trvá dlhšie ako tri mesiace, je chronická. Zriedka ide o jednu poškodenú štruktúru. Častejšie o súhru viacerých faktorov — a práve tie hľadám.',
      condition: 'Chronic low back pain',
      sections: [
        {
          h: 'Prečo bolesť pretrváva',
          p: [
            'Pri väčšine chronických bolestí chrbta zobrazovacie vyšetrenia neukážu jednu príčinu, ktorá by všetko vysvetlila. Protrúzia platničky či degeneratívne zmeny sú časté aj u ľudí, ktorých chrbát nebolí. Samy osebe nevysvetľujú, prečo bolesť trvá.',
            'Bolesť udržiava kombinácia: pohybový vzorec a ochranné napätie svalov, spánok, dlhodobý stres, kondícia, pracovná záťaž, niekedy metabolické alebo zápalové ochorenie. Každý faktor osobitne vyzerá nevinne. Spolu tvoria uzavretý kruh.',
          ],
        },
        {
          h: 'Čo posudzujem',
          list: [
            'Doterajšie vyšetrenia, snímky a lekárske správy — čo z nich vyplýva a čo nie',
            'Pohybový vzorec, dýchanie, držanie tela',
            'Spánok, stres a autonómny nervový systém',
            'Výživu, hmotnosť a metabolické súvislosti',
            'Lieky, ktoré užívate, a ich vedľajšie účinky',
            'Čo už bolo vyskúšané a prečo to nefungovalo',
          ],
        },
        {
          h: 'Kedy vyhľadať lekára pre bolesť chrbta',
          p: ['Ak bolesť chrbta pretrváva viac ako niekoľko týždňov, opakovane sa vracia alebo obmedzuje každodenné fungovanie, je vhodné lekárske zhodnotenie. Pri varovných príznakoch nižšie nečakajte.'],
        },
        {
          h: 'Čo dostanete',
          p: [
            'Nie novú diagnózu za každú cenu. Mapu: čo bolesť pravdepodobne udržiava, v akom poradí to riešiť a čo ešte vyšetriť, ak niečo chýba. Ak patríte k inému špecialistovi, poviem to priamo.',
            'Postupujem podľa medicíny založenej na dôkazoch. Cvičenie, fyzioterapiu, lieky či manuálnu medicínu odporúčam len tam, kde pre ne existuje dôvod.',
          ],
        },
      ],
      redFlagsTitle: 'Kedy nečakať a ísť k lekárovi hneď',
      redFlags: [
        'Porucha močenia alebo stolice, znecitlivenie v oblasti genitálií a konečníka',
        'Narastajúca slabosť nohy alebo ruky',
        'Horúčka, nevysvetliteľný úbytok hmotnosti, nočná bolesť, ktorá neustupuje v pokoji',
        'Bolesť po úraze alebo páde, onkologické ochorenie v anamnéze',
        'Pri akútnych ťažkostiach volajte 155 alebo 112.',
      ],
      faq: [
        {
          q: 'Potrebujem nové MR alebo RTG?',
          a: 'Nie vždy. Najprv posúdim, či existujúce vyšetrenia odpovedajú na vašu otázku. Opakované zobrazovanie bez nového dôvodu často nič nezmení.',
        },
        {
          q: 'Dá sa chronická bolesť chrbta riešiť online?',
          a: 'Úvodné zhodnotenie áno: anamnéza, výsledky, pohybové testy cez kameru a plán. Ak je potrebné fyzikálne vyšetrenie, dohodneme osobnú konzultáciu v Piešťanoch.',
        },
        {
          q: 'Nahrádzate ortopéda alebo neurológa?',
          a: 'Nie. Dávam nezávislý pohľad na celok a vysvetlím, ako spolu súvisia jednotlivé nálezy. Vaši ošetrujúci lekári zostávajú.',
        },
      ],
      related: ['pain-treatment', 'chiropractic', 'second-opinion', 'diagnostics'],
    },
    ru: {
      short: 'Боль в спине и шее',
      title: 'Хроническая боль в спине и шее | Др. Джаманбаев',
      description:
        'Боль в спине месяцами? Что её поддерживает, когда не ждать и как проходит комплексная врачебная оценка. Онлайн на русском по всему ЕС.',
      h1: 'Хроническая боль в спине и шее',
      lead:
        'Боль в спине дольше трёх месяцев считается хронической. Редко это одна повреждённая структура. Чаще — сочетание нескольких факторов. Именно их я ищу.',
      condition: 'Chronic low back pain',
      sections: [
        {
          h: 'Почему боль не проходит',
          p: [
            'При большинстве хронических болей в спине снимки не показывают одну причину, которая объясняла бы всё. Протрузии и дегенеративные изменения часто встречаются и у людей, у которых спина не болит. Сами по себе они не объясняют, почему боль сохраняется.',
            'Боль поддерживает сочетание: двигательный паттерн и защитное напряжение мышц, сон, хронический стресс, физическая форма, рабочая нагрузка, иногда обменное или воспалительное заболевание. По отдельности каждый фактор выглядит безобидно. Вместе они замыкают круг.',
          ],
        },
        {
          h: 'Что я оцениваю',
          list: [
            'Имеющиеся обследования, снимки и выписки — что из них следует и что нет',
            'Двигательный паттерн, дыхание, осанку',
            'Сон, стресс и вегетативную нервную систему',
            'Питание, вес и обменные связи',
            'Принимаемые препараты и их побочные эффекты',
            'Что уже пробовали и почему это не сработало',
          ],
        },
        {
          h: 'Когда обращаться к врачу при боли в спине',
          p: ['Если боль сохраняется дольше нескольких недель, регулярно возвращается или ограничивает повседневную активность, нужна врачебная оценка. При тревожных симптомах ниже — не ждите.'],
        },
        {
          h: 'Что вы получаете',
          p: [
            'Не новый диагноз любой ценой. Карту: что, вероятно, поддерживает боль, в каком порядке с этим работать и что ещё обследовать, если чего-то не хватает. Если вам нужен другой специалист — скажу прямо.',
            'Я работаю в рамках доказательной медицины. Упражнения, физиотерапию, препараты или мануальную медицину рекомендую только там, где для этого есть основания.',
          ],
        },
      ],
      redFlagsTitle: 'Когда не ждать и сразу обратиться к врачу',
      redFlags: [
        'Нарушение мочеиспускания или стула, онемение в области промежности',
        'Нарастающая слабость в ноге или руке',
        'Температура, необъяснимая потеря веса, ночная боль, не стихающая в покое',
        'Боль после травмы или падения, онкологическое заболевание в анамнезе',
        'При острых состояниях звоните 112.',
      ],
      faq: [
        {
          q: 'Нужно ли делать новое МРТ или рентген?',
          a: 'Не всегда. Сначала я оценю, отвечают ли имеющиеся обследования на ваш вопрос. Повторные снимки без нового повода часто ничего не меняют.',
        },
        {
          q: 'Можно ли разбираться с хронической болью в спине онлайн?',
          a: 'Первичную оценку — да: анамнез, результаты, двигательные тесты по видео и план. Если нужен физический осмотр, договоримся об очной консультации в Пьештяни (Словакия).',
        },
        {
          q: 'Вы заменяете ортопеда или невролога?',
          a: 'Нет. Я даю независимый взгляд на картину в целом и объясняю, как связаны отдельные находки. Ваши лечащие врачи остаются.',
        },
      ],
      related: ['second-opinion', 'diagnostics'],
    },
    en: {
      short: 'Back and neck pain',
      title: 'Chronic Back and Neck Pain | Dr. Dzhamanbaev',
      description:
        'Back pain that has lasted for months? What keeps it going, when not to wait, and how a comprehensive medical assessment works. Online across the EU.',
      h1: 'Chronic back and neck pain',
      lead:
        'Back pain lasting longer than three months is chronic. It is rarely one damaged structure. More often it is several factors working together — and those are what I look for.',
      condition: 'Chronic low back pain',
      sections: [
        {
          h: 'Why the pain persists',
          p: [
            'In most chronic back pain, imaging does not show a single cause that explains everything. Disc bulges and degenerative changes are common in people whose backs do not hurt. On their own they do not explain why pain persists.',
            'What keeps it going is a combination: movement patterns and protective muscle tension, sleep, long-term stress, fitness, workload, sometimes a metabolic or inflammatory condition. Each factor looks harmless alone. Together they close the loop.',
          ],
        },
        {
          h: 'What I assess',
          list: [
            'Your existing tests, imaging and medical reports — what they show and what they do not',
            'Movement patterns, breathing, posture',
            'Sleep, stress and the autonomic nervous system',
            'Nutrition, weight and metabolic links',
            'Medication you take and its side effects',
            'What has been tried and why it did not work',
          ],
        },
        {
          h: 'When to see a doctor for back pain',
          p: ['Back pain that lasts more than a few weeks, keeps coming back or limits daily activities deserves a medical assessment. With the warning signs below, do not wait.'],
        },
        {
          h: 'What you get',
          p: [
            'Not a new diagnosis at any cost. A map: what most likely keeps the pain going, in what order to address it, and what else to test if something is missing. If you need a different specialist, I will tell you directly.',
            'I work within evidence-based medicine. Exercise, physiotherapy, medication or manual medicine are recommended only where there is a reason for them.',
          ],
        },
      ],
      redFlagsTitle: 'When not to wait — see a doctor now',
      redFlags: [
        'Problems passing urine or stool, numbness around the genitals or back passage',
        'Increasing weakness in a leg or arm',
        'Fever, unexplained weight loss, night pain that does not ease with rest',
        'Pain after an injury or fall, a history of cancer',
        'In an emergency call 112.',
      ],
      faq: [
        {
          q: 'Do I need a new MRI or X-ray?',
          a: 'Not always. First I assess whether your existing tests answer your question. Repeated imaging without a new reason often changes nothing.',
        },
        {
          q: 'Can chronic back pain be assessed online?',
          a: 'The initial assessment, yes: history, results, movement tests on video, and a plan. If a physical examination is needed, we arrange an in-person visit in Piešťany, Slovakia.',
        },
        {
          q: 'Do you replace my orthopaedist or neurologist?',
          a: 'No. I give an independent view of the whole picture and explain how the individual findings connect. Your treating doctors stay.',
        },
      ],
      related: ['second-opinion', 'diagnostics'],
    },
  },

  // ───────────────────────────── FATIGUE ─────────────────────────────
  fatigue: {
    sk: {
      short: 'Chronická únava a vyhorenie',
      title: 'Chronická únava: príčiny a vyšetrenie | Dr. Džamanbajev',
      description:
        'Únava, ktorá neprejde ani po spánku? Možné príčiny, čo skontrolovať, kedy nečakať a ako prebieha komplexné lekárske zhodnotenie. Online v EÚ.',
      h1: 'Chronická únava: príčiny a lekárske zhodnotenie',
      lead:
        'Chronická únava môže mať jednu hlavnú príčinu alebo vzniknúť súhrou viacerých faktorov. Dôležité je rozlíšiť, čo sa na vašich ťažkostiach skutočne podieľa.',
      condition: 'Fatigue',
      sections: [
        {
          h: 'Príčiny chronickej únavy',
          p: ['Chronická únava nie je diagnóza, ale príznak. Najčastejšie skupiny príčin:'],
          list: [
            'Krvné — chudokrvnosť, nedostatok železa',
            'Hormonálne a metabolické — štítna žľaza, cukrovka',
            'Poruchy spánku — spánkové apnoe, nespavosť',
            'Lieky a ich vedľajšie účinky',
            'Psychické a psychosociálne — depresia, úzkosť, dlhodobý stres',
            'Stavy po infekcii vrátane postcovidového syndrómu',
            'ME/CFS — so zhoršením stavu po námahe',
          ],
        },
        {
          h: 'Čo posudzujem',
          list: [
            'Ktoré vyšetrenia už boli urobené a čo z nich vyplýva (krvný obraz, feritín, štítna žľaza, glykémia a ďalšie podľa situácie)',
            'Spánok — dĺžku, kvalitu, chrápanie, prestávky v dýchaní',
            'Stres, pracovnú záťaž a regeneráciu',
            'Výživu, pohyb a kondíciu',
            'Lieky a doplnky stravy',
            'Priebeh v čase: čo únave predchádzalo a čo ju zhoršuje',
          ],
        },
        {
          h: 'Vyhorenie, stres a nervový systém',
          p: [
            'Dlhodobá záťaž mení spánok, reguláciu autonómneho nervového systému, chuť do jedla aj vnímanie bolesti. Nie je to „len v hlave“. Nie je to ani ochorenie, ktoré vyrieši jeden doplnok. Plán preto rieši viac oblastí naraz, v jasnom poradí.',
          ],
        },
        {
          h: 'Čo dostanete',
          p: [
            'Prehľad: ktoré príčiny sú pravdepodobné, ktoré sú už vylúčené, čo ešte vyšetriť a konkrétny postup. Ak výsledky ukážu na ochorenie, ktoré patrí špecialistovi, odporučím, na koho sa obrátiť.',
          ],
        },
      ],
      redFlagsTitle: 'Kedy nečakať',
      redFlags: [
        'Nevysvetliteľný úbytok hmotnosti, horúčky alebo nočné potenie',
        'Dýchavičnosť, bolesť na hrudi, búšenie srdca, odpadnutie',
        'Krv v stolici alebo moči',
        'Náhla slabosť, porucha reči alebo videnia',
        'Myšlienky na sebapoškodenie — vyhľadajte pomoc ihneď',
        'Pri akútnych ťažkostiach volajte 155 alebo 112.',
      ],
      faq: [
        {
          q: 'Mám už veľa vyšetrení. Má zmysel ďalšia konzultácia?',
          a: 'Áno, ak ich nikto nedal dokopy. Často nechýba ďalší test, ale interpretácia existujúcich výsledkov spolu so spánkom, liekmi a záťažou.',
        },
        {
          q: 'Ide o syndróm chronickej únavy (ME/CFS)?',
          a: 'ME/CFS je samostatná diagnóza s presnými kritériami, napríklad zhoršením stavu po námahe. Posúdim, či ich spĺňate, alebo či je pravdepodobnejšie iné vysvetlenie.',
        },
        {
          q: 'Odporúčate doplnky stravy?',
          a: 'Len pri preukázanom nedostatku alebo jasnej indikácii. Doplnky bez dôvodu stoja peniaze a zakrývajú príčinu.',
        },
      ],
      related: ['second-opinion', 'diagnostics'],
    },
    ru: {
      short: 'Хроническая усталость и выгорание',
      title: 'Хроническая усталость: причины | Др. Джаманбаев',
      description:
        'Усталость, которая не проходит даже после сна? Возможные причины, что проверить, когда не ждать и как проходит врачебная оценка. Онлайн по ЕС.',
      h1: 'Хроническая усталость: причины и обследование',
      lead:
        'Хроническая усталость может иметь одну основную причину или быть результатом сочетания нескольких факторов. Важно разобраться, какие из них действительно влияют на ваше состояние.',
      condition: 'Fatigue',
      sections: [
        {
          h: 'Причины хронической усталости',
          p: ['Хроническая усталость — не диагноз, а симптом. Основные группы причин:'],
          list: [
            'Гематологические — анемия, дефицит железа',
            'Эндокринные и обменные — щитовидная железа, диабет',
            'Нарушения сна — апноэ сна, бессонница',
            'Препараты и их побочные эффекты',
            'Психические и психосоциальные — депрессия, тревога, хронический стресс',
            'Состояния после инфекций, включая постковидный синдром',
            'ME/CFS — с ухудшением после нагрузки',
          ],
        },
        {
          h: 'Что я оцениваю',
          list: [
            'Какие обследования уже сделаны и что из них следует (общий анализ крови, ферритин, щитовидная железа, глюкоза и другие — по ситуации)',
            'Сон — продолжительность, качество, храп, остановки дыхания',
            'Стресс, рабочую нагрузку и восстановление',
            'Питание, движение и физическую форму',
            'Препараты и БАДы',
            'Динамику: что предшествовало усталости и что её усиливает',
          ],
        },
        {
          h: 'Выгорание, стресс и нервная система',
          p: [
            'Длительная нагрузка меняет сон, регуляцию вегетативной нервной системы, аппетит и восприятие боли. Это не «всё в голове». Но и не болезнь, которую решит одна добавка. Поэтому план охватывает несколько областей сразу — в чётком порядке.',
          ],
        },
        {
          h: 'Что вы получаете',
          p: [
            'Обзор: какие причины вероятны, какие уже исключены, что ещё обследовать, и конкретный план действий. Если результаты укажут на заболевание, которое ведёт профильный специалист, — скажу, к кому обратиться.',
          ],
        },
      ],
      redFlagsTitle: 'Когда не ждать',
      redFlags: [
        'Необъяснимая потеря веса, температура или ночная потливость',
        'Одышка, боль в груди, сердцебиение, обмороки',
        'Кровь в стуле или моче',
        'Внезапная слабость, нарушение речи или зрения',
        'Мысли о причинении себе вреда — обратитесь за помощью немедленно',
        'При острых состояниях звоните 112.',
      ],
      faq: [
        {
          q: 'У меня уже много обследований. Есть ли смысл в ещё одной консультации?',
          a: 'Да, если их никто не свёл вместе. Часто не хватает не нового анализа, а интерпретации имеющихся результатов вместе со сном, препаратами и нагрузкой.',
        },
        {
          q: 'Это синдром хронической усталости (ME/CFS)?',
          a: 'ME/CFS — отдельный диагноз с чёткими критериями, например ухудшением после нагрузки. Я оценю, соответствуете ли вы им, или вероятнее другое объяснение.',
        },
        {
          q: 'Вы назначаете БАДы?',
          a: 'Только при подтверждённом дефиците или ясном показании. Добавки без повода стоят денег и маскируют причину.',
        },
      ],
      related: ['second-opinion', 'diagnostics'],
    },
    en: {
      short: 'Chronic fatigue and burnout',
      title: 'Chronic Fatigue: Causes and Assessment | Dr. Dzhamanbaev',
      description:
        'Tired even after sleep? Possible causes, what to check, when not to wait, and how a comprehensive medical assessment works. Online across the EU.',
      h1: 'Chronic fatigue: causes and medical assessment',
      lead:
        'Chronic fatigue may have one underlying cause or result from several contributing factors. The aim is to identify which factors are relevant to your situation.',
      condition: 'Fatigue',
      sections: [
        {
          h: 'Causes of chronic fatigue',
          p: ['Chronic fatigue is a symptom, not a diagnosis. The main groups of causes:'],
          list: [
            'Haematological — anaemia, iron deficiency',
            'Endocrine and metabolic — thyroid disorders, diabetes',
            'Sleep disorders — sleep apnoea, insomnia',
            'Medication and its side effects',
            'Mental health and psychosocial — depression, anxiety, long-term stress',
            'Post-infection states, including post-COVID syndrome',
            'ME/CFS — with worsening after exertion',
          ],
        },
        {
          h: 'What I assess',
          list: [
            'Which tests have been done and what they show (blood count, ferritin, thyroid, glucose and others as needed)',
            'Sleep — duration, quality, snoring, pauses in breathing',
            'Stress, workload and recovery',
            'Nutrition, activity and fitness',
            'Medication and supplements',
            'The course over time: what came before the fatigue and what makes it worse',
          ],
        },
        {
          h: 'Burnout, stress and the nervous system',
          p: [
            'Long-term strain changes sleep, autonomic nervous system regulation, appetite and pain perception. It is not "all in your head". Nor is it a condition one supplement will fix. So the plan addresses several areas at once, in a clear order.',
          ],
        },
        {
          h: 'What you get',
          p: [
            'An overview: which causes are likely, which are already ruled out, what else to test, and a concrete plan. If results point to a condition that belongs with a specialist, I will tell you whom to see.',
          ],
        },
      ],
      redFlagsTitle: 'When not to wait',
      redFlags: [
        'Unexplained weight loss, fevers or night sweats',
        'Breathlessness, chest pain, palpitations, fainting',
        'Blood in stool or urine',
        'Sudden weakness, speech or vision problems',
        'Thoughts of harming yourself — seek help immediately',
        'In an emergency call 112.',
      ],
      faq: [
        {
          q: 'I already have many test results. Is another consultation worth it?',
          a: 'Yes, if nobody has put them together. Often what is missing is not another test but interpretation of existing results alongside sleep, medication and workload.',
        },
        {
          q: 'Is this chronic fatigue syndrome (ME/CFS)?',
          a: 'ME/CFS is a distinct diagnosis with defined criteria, such as worsening after exertion. I assess whether you meet them or whether another explanation is more likely.',
        },
        {
          q: 'Do you recommend supplements?',
          a: 'Only for a proven deficiency or a clear indication. Supplements without a reason cost money and mask the cause.',
        },
      ],
      related: ['second-opinion', 'diagnostics'],
    },
  },

  // ───────────────────────────── SECOND OPINION ─────────────────────────────
  'second-opinion': {
    sk: {
      short: 'Druhý názor lekára',
      title: 'Druhý názor lekára online | Dr. Džamanbajev',
      description:
        'Nezávislý druhý alebo tretí názor lekára na vaše diagnózy, výsledky a liečbu. Po slovensky, rusky a anglicky. V Piešťanoch alebo online v EÚ.',
      h1: 'Druhý názor lekára online',
      lead:
        'Máte niekoľko diagnóz, rôzne odporúčania alebo liečbu, ktorá nefunguje, ako ste čakali? Nezávislý názor lekára pomôže pochopiť celok a rozhodnúť sa.',
      sections: [
        {
          h: 'Čo zahŕňa nezávislý druhý názor lekára',
          p: ['Posúdenie dostupných lekárskych správ, porovnanie diagnóz a výsledkov vyšetrení, zhodnotenie možných súvislostí a rozhovor o ďalšom postupe. Druhý názor neruší predchádzajúce diagnózy ani nenahrádza starostlivosť vášho ošetrujúceho lekára.'],
        },
        {
          h: 'Aké dokumenty poslať',
          list: ['Lekárske správy a prepúšťacie správy', 'Výsledky krvi a ďalších vyšetrení', 'Popisy snímok (MR, CT, RTG, USG)', 'Zoznam liekov a doplnkov', 'Stačia fotky alebo PDF — v slovenčine, češtine, ruštine či angličtine'],
        },
        {
          h: 'Kedy má zmysel',
          list: [
            'Rôzni lekári vám povedali rôzne veci',
            'Máte viacero diagnóz a nikto nevysvetlil, ako spolu súvisia',
            'Liečba trvá dlho a výsledok je slabý',
            'Stojíte pred rozhodnutím — napríklad o operácii alebo dlhodobej liečbe — a chcete mu rozumieť',
            'Chcete rozumieť svojim správam a výsledkom vo vlastnom jazyku',
          ],
        },
        {
          h: 'Ako to prebieha',
          list: [
            'Vyplníte bezplatný dotazník podľa hlavnej ťažkosti a pripravíte dostupné správy a výsledky',
            'Do 48 hodín dostanete bezplatný predbežný záver',
            'Ak budete chcieť pokračovať, nasleduje konzultácia a písomný plán, spolu za 50 €',
            'V pláne nájdete, čo vyplýva z doterajších nálezov, čo chýba a aké sú možnosti. Ďalšie vyšetrenia odporučím len vtedy, keď sú potrebné',
          ],
        },
        {
          h: 'Čo druhý názor je a čo nie je',
          p: [
            'Druhý názor nie je spochybnenie vašich lekárov. Ich diagnózy sú často správne. Môj pohľad hľadá to, čo pri delení medicíny na špecializácie ľahko zapadne: súvislosti medzi nálezmi.',
            'Liečbu od ošetrujúceho lekára nemeníte bez dohody s ním. Moje odporúčania mu môžete ukázať.',
          ],
        },
        {
          h: 'Jazyk a orientácia v systéme',
          p: [
            'Konzultácie vediem po slovensky, rusky a anglicky. Pracoval som v zdravotníctve viacerých krajín, preto pomôžem zorientovať sa aj v slovenskom systéme — kam ísť, čo žiadať a ako čítať správy.',
          ],
        },
      ],
      redFlagsTitle: 'Kedy nie je čas na druhý názor',
      redFlags: [
        'Bolesť na hrudi, dýchavičnosť, príznaky mozgovej príhody, silné krvácanie, vysoká horúčka — volajte 155 alebo 112',
        'Druhý názor je pre stabilné, dlhodobé situácie, nie pre urgentné stavy',
      ],
      faq: [
        {
          q: 'Potrebujem odporúčanie od svojho lekára?',
          a: 'Nie. Ide o súkromnú konzultáciu, ktorú zdravotná poisťovňa nehradí.',
        },
        {
          q: 'Ako zaplatím?',
          a: '50 € vopred — platobnou kartou cez Stripe alebo prevodom na účet. Odkaz na platbu alebo údaje pošlem po potvrdení termínu.',
        },
        {
          q: 'Môžem poslať správy v inom jazyku?',
          a: 'Áno — v slovenčine, češtine, ruštine aj angličtine.',
        },
      ],
      related: ['third-opinion', 'back-pain', 'fatigue'],
    },
    ru: {
      short: 'Второе мнение врача',
      title: 'Второе мнение врача онлайн на русском | Др. Джаманбаев',
      description:
        'Независимое второе или третье мнение врача о ваших диагнозах, анализах и лечении. На русском языке, онлайн по всему ЕС или очно в Словакии.',
      h1: 'Второе мнение врача онлайн',
      lead:
        'У вас несколько диагнозов, разные рекомендации или лечение работает не так, как ожидалось? Независимое мнение врача помогает увидеть целое и принять решение.',
      sections: [
        {
          h: 'Что включает независимое второе мнение врача',
          p: ['Анализ имеющихся медицинских заключений, сопоставление диагнозов и результатов обследований, оценка возможных взаимосвязей и обсуждение дальнейших вариантов. Второе мнение не отменяет предыдущие диагнозы и не заменяет наблюдение у лечащего врача.'],
        },
        {
          h: 'Какие документы прислать',
          list: ['Выписки и заключения врачей', 'Анализы крови и другие результаты', 'Описания снимков (МРТ, КТ, рентген, УЗИ)', 'Список препаратов и БАДов', 'Достаточно фото или PDF — на словацком, чешском, английском или русском. Объясню всё по-русски'],
        },
        {
          h: 'Фразы из словацких выписок, которые легко понять неправильно',
          list: [
            '«Nález primeraný veku» — изменения соответствуют возрасту. Не «всё хорошо» и не «всё плохо»: такие изменения часто встречаются у ровесников, в том числе без боли',
            '«Degeneratívne zmeny» — дегенеративные изменения тканей. С возрастом встречаются часто, но сами по себе не устанавливают причину боли',
            '«Protrúzia disku» — выпячивание диска. Частая находка и у людей без жалоб; важно, совпадает ли она с симптомами',
            '«Kontrola o 6 mesiacov» — контроль через полгода: к этому сроку нужно вернуться к врачу или повторить обследование. Что именно контролируют, стоит уточнить у врача',
          ],
        },
        {
          h: 'Когда это имеет смысл',
          list: [
            'Разные врачи сказали вам разное',
            'У вас несколько диагнозов, и никто не объяснил, как они связаны',
            'Лечение длится долго, а результат слабый',
            'Предстоит решение — например, об операции или длительной терапии — и вы хотите его понимать',
            'Вы живёте в ЕС и хотите обсудить выписки и анализы на родном языке',
          ],
        },
        {
          h: 'Как это проходит',
          list: [
            'Вы заполняете бесплатную анкету по главной жалобе и готовите имеющиеся выписки и анализы',
            'В течение 48 часов вы получаете бесплатное предварительное заключение',
            'Если захотите продолжить, следуют консультация и письменный план, вместе за 50 €',
            'В плане указано, что следует из имеющихся данных, чего не хватает и какие есть варианты. Дополнительные обследования рекомендую, только если они нужны',
          ],
        },
        {
          h: 'Что такое второе мнение — и чем оно не является',
          p: [
            'Второе мнение — не сомнение в ваших врачах. Их диагнозы часто верны. Мой взгляд ищет то, что легко теряется при делении медицины на специальности: связи между находками.',
            'Лечение, назначенное лечащим врачом, не меняйте без согласования с ним. Мои рекомендации можно показать ему.',
          ],
        },
        {
          h: 'Язык и ориентация в системе',
          p: [
            'Я веду консультации на русском, словацком и английском. Я работал в здравоохранении нескольких стран и помогу сориентироваться в местной системе — куда идти, что просить и как читать выписки на словацком, чешском или английском.',
          ],
        },
      ],
      redFlagsTitle: 'Когда не время для второго мнения',
      redFlags: [
        'Боль в груди, одышка, признаки инсульта, сильное кровотечение, высокая температура — звоните 112',
        'Второе мнение — для стабильных, длительных ситуаций, а не для неотложных состояний',
      ],
      faq: [
        {
          q: 'Нужно ли направление от моего врача?',
          a: 'Нет. Это частная консультация, страховка её не покрывает.',
        },
        {
          q: 'Как оплатить?',
          a: '50 € заранее — банковской картой через Stripe или переводом на счёт. Ссылку на оплату или реквизиты пришлю после подтверждения времени.',
        },
        {
          q: 'Документы на словацком, чешском или английском — это проблема?',
          a: 'Нет. Я читаю документы на русском, словацком, чешском и английском и объясню их по-русски.',
        },
      ],
      related: ['third-opinion', 'back-pain', 'fatigue'],
    },
    en: {
      short: 'Second medical opinion',
      title: 'Second Medical Opinion Online | Dr. Dzhamanbaev',
      description:
        'An independent second or third medical opinion on your diagnoses, test results and treatment. In English, Russian or Slovak — online across the EU.',
      h1: 'Second medical opinion online',
      lead:
        'Several diagnoses, conflicting recommendations, or treatment that is not working as expected? An independent medical opinion helps you see the whole picture and decide.',
      sections: [
        {
          h: 'What an independent second medical opinion includes',
          p: ['A review of your existing medical records, comparison of diagnoses and test results, assessment of possible connections and a discussion of next steps. A second opinion does not invalidate previous diagnoses or replace care from your treating physician.'],
        },
        {
          h: 'What documents to send',
          list: ['Medical reports and discharge letters', 'Blood and other test results', 'Imaging reports (MRI, CT, X-ray, ultrasound)', 'A list of medication and supplements', 'Photos or PDFs are fine — in English, Slovak, Czech or Russian'],
        },
        {
          h: 'When it makes sense',
          list: [
            'Different doctors have told you different things',
            'You have several diagnoses and nobody has explained how they connect',
            'Treatment has gone on for a long time with weak results',
            'You face a decision — such as surgery or long-term treatment — and want to understand it',
            'You live abroad in the EU and want to understand your reports in your own language',
          ],
        },
        {
          h: 'How it works',
          list: [
            'You take the free first step by your main complaint (pain: e-mail, several diagnoses: 6D questionnaire) and prepare your reports',
            'Within 48 hours you receive a free preliminary conclusion',
            'If you want to continue, the consultation and the written plan follow, €50 together',
            'The plan states what follows from existing findings, what is missing and what the options are. I recommend further tests only when they are needed',
          ],
        },
        {
          h: 'What a second opinion is — and is not',
          p: [
            'A second opinion does not question your doctors. Their diagnoses are often correct. My view looks for what easily gets lost when medicine is split into specialties: the links between findings.',
            'Do not change treatment prescribed by your doctor without agreeing it with them. You can show them my recommendations.',
          ],
        },
        {
          h: 'Language and navigating the system',
          p: [
            'I consult in English, Russian and Slovak. Having worked in healthcare in several countries, I can help you navigate the local system — where to go, what to ask for, and how to read reports in Slovak, Czech or Russian.',
          ],
        },
      ],
      redFlagsTitle: 'When it is not the time for a second opinion',
      redFlags: [
        'Chest pain, breathlessness, signs of stroke, heavy bleeding, high fever — call 112',
        'A second opinion is for stable, long-term situations, not emergencies',
      ],
      faq: [
        {
          q: 'Do I need a referral from my doctor?',
          a: 'No. This is a private consultation and is not covered by health insurance.',
        },
        {
          q: 'How do I pay?',
          a: '€50 in advance — by card via Stripe or by bank transfer. I send the payment link or bank details once the time is confirmed.',
        },
        {
          q: 'Can I send reports in another language?',
          a: 'Yes — English, Slovak, Czech or Russian.',
        },
      ],
      related: ['third-opinion', 'back-pain', 'fatigue'],
    },
  },

  // ───────────────────────────── THIRD OPINION ─────────────────────────────
  'third-opinion': {
    sk: {
      short: 'Tretí názor lekára',
      title: 'Tretí názor lekára, keď liečba nepomáha | Dr. Džamanbajev',
      description:
        'Liečba nepomáha ani po dvoch lekároch? Tretí názor: rozbor dokumentácie, bezplatný predbežný záver, potom konzultácia a písomný plán za 50 €.',
      h1: 'Tretí názor lekára: keď liečba nepomáha',
      lead:
        'Tretí názor lekára je nezávislý rozbor vášho prípadu, keď ste už boli aspoň u dvoch lekárov a zlepšenie neprišlo alebo si odporúčania odporujú. Preštudujem celú dokumentáciu a pošlem bezplatný predbežný záver. Ak budete chcieť pokračovať, nasleduje konzultácia a písomný plán, mapa prípadu, spolu za 50 €. Ďalšie vyšetrenia odporučím len vtedy, ak sú potrebné. Po slovensky, rusky alebo anglicky.',
      sections: [
        {
          h: 'Kedy má tretí názor zmysel',
          list: [
            'Ťažkosti trvajú viac ako šesť mesiacov a boli ste už aspoň u dvoch lekárov',
            'Absolvovali ste niekoľko liečob a výsledok je slabý alebo krátkodobý',
            'Rôzni lekári vám povedali rôzne veci a neviete, komu veriť',
            'Máte viacero diagnóz a nikto nevysvetlil, ako spolu súvisia',
            'Stojíte pred rozhodnutím o operácii alebo dlhodobej liečbe',
          ],
        },
        {
          h: 'Prečo liečba nemusí zaberať',
          p: [
            'Chronické ťažkosti zriedka udržiava jedna príčina. Zvyčajne ide o súhru viacerých faktorov: pohybový vzorec a ochranné napätie svalov, spánok, dlhodobý stres, lieky a ich vedľajšie účinky, sprievodné ochorenia. Každý špecialista vidí svoju časť a lieči ju správne. Celok však nemusí poskladať nikto.',
            'Diagnóza býva správna, ale neúplná. Liečba potom pôsobí na jeden faktor, kým ostatné udržiavajú problém ďalej. Tretí názor hľadá práve tieto chýbajúce súvislosti.',
          ],
        },
        {
          h: 'Čo dostanete',
          list: [
            'Rozbor všetkých lekárskych správ, výsledkov a popisov snímok vrátane časovej osi ťažkostí a liečby',
            'Bezplatný predbežný záver do 48 hodín od vyplnenia dotazníka',
            'Konzultáciu a písomný plán, mapu prípadu: čo je potvrdené, čo si navzájom odporuje, čo ešte nebolo overené',
            'Otázky, s ktorými ísť k ošetrujúcemu lekárovi, a možné ďalšie kroky',
          ],
        },
        {
          h: 'Ako sa tretí názor líši od druhého',
          p: [
            'Druhý názor overuje jednu diagnózu alebo jedno rozhodnutie. Tretí názor prichádza neskôr, keď už prebehlo viacero vyšetrení a liečob, a skladá ich do jedného obrazu: čo sa skúsilo, prečo to nezabralo a čo zatiaľ nikto neposúdil.',
          ],
        },
        {
          h: 'S čím prichádzajú ľudia najčastejšie',
          list: [
            'Dlhodobá bolesť chrbta, krku a kĺbov',
            'Pretrvávajúca únava a vyčerpanie',
            'Viacero diagnóz a liekov bez spoločného plánu',
            'Rozhodnutie o operácii alebo dlhodobej liečbe',
          ],
        },
        {
          h: 'Ako to prebieha',
          list: [
            'Vyplníte bezplatný dotazník podľa hlavnej ťažkosti (bolesť, únava, alebo nedostatok síl a viac diagnóz) a pripravíte správy, výsledky a zoznam liekov (fotky alebo PDF)',
            'Do 48 hodín dostanete bezplatný predbežný záver',
            'Ak budete chcieť pokračovať, nasleduje konzultácia a písomný plán, spolu za 50 €',
            'Ďalšie vyšetrenia odporučím len vtedy, ak sú potrebné. Nie sú podmienkou konzultácie',
          ],
        },
      ],
      redFlagsTitle: 'Kedy nie je čas na tretí názor',
      redFlags: [
        'Bolesť na hrudi, dýchavičnosť, príznaky mozgovej príhody, silné krvácanie, vysoká horúčka — volajte 155 alebo 112',
        'Náhle zhoršenie v posledných dňoch patrí k ošetrujúcemu lekárovi alebo na pohotovosť',
      ],
      faq: [
        {
          q: 'Čo robiť, keď liečba niekoľko mesiacov nepomáha?',
          a: 'Zhromaždite všetky správy a výsledky a nechajte ich posúdiť lekára, ktorý sa na prípad pozrie ako na celok. Pri treťom názore preštudujem celú dokumentáciu a po konzultácii dostanete písomnú mapu prípadu: čo je potvrdené, čo si odporuje a čo ešte nebolo overené.',
        },
        {
          q: 'Koľko stojí tretí názor lekára?',
          a: 'Dotazník a predbežný záver sú zadarmo. Konzultácia a písomný plán stoja spolu 50 €. Je to jedna platba, nie dve. Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €. Zdravotná poisťovňa to nehradí, odporúčanie nepotrebujete.',
        },
        {
          q: 'Ako zaplatím?',
          a: 'Vopred platobnou kartou cez Stripe alebo prevodom na účet. Odkaz na platbu alebo údaje pošlem po potvrdení termínu.',
        },
        {
          q: 'Nahrádza tretí názor ošetrujúceho lekára?',
          a: 'Nie. Liečbu nemeňte bez dohody s ošetrujúcim lekárom. Písomnú mapu prípadu mu môžete ukázať.',
        },
        {
          q: 'V akom jazyku môžem poslať správy?',
          a: 'V slovenčine, češtine, ruštine alebo angličtine. Konzultácia prebieha po slovensky, rusky alebo anglicky.',
        },
      ],
      related: ['second-opinion', 'back-pain', 'fatigue', 'diagnostics'],
    },
    ru: {
      short: 'Третье мнение врача',
      title: 'Третье мнение врача, когда лечение не помогает | Др. Джаманбаев',
      description:
        'После двух врачей лечение не помогает? Третье мнение на русском: разбор документов, бесплатное предварительное заключение, консультация и план за 50 €.',
      h1: 'Третье мнение врача: когда лечение не помогает',
      lead:
        'Третье мнение врача — это независимый разбор вашего случая, когда вы уже были минимум у двух врачей, а улучшения нет или рекомендации противоречат друг другу. Я изучаю все документы и присылаю бесплатное предварительное заключение. Если захотите продолжить, следуют консультация и письменный план, карта случая, вместе за 50 €. Дополнительные обследования рекомендую только если они нужны. На русском, словацком или английском.',
      sections: [
        {
          h: 'Когда нужно третье мнение',
          list: [
            'Проблема длится больше шести месяцев, и вы были минимум у двух врачей',
            'Вы прошли несколько курсов лечения, а результат слабый или кратковременный',
            'Разные врачи сказали разное, и вы не знаете, кому верить',
            'У вас несколько диагнозов, и никто не объяснил, как они связаны',
            'Предстоит решение об операции или длительной терапии',
          ],
        },
        {
          h: 'Почему лечение может не помогать',
          p: [
            'Хроническую проблему редко держит одна причина. Обычно это сочетание факторов: двигательный стереотип и защитное напряжение мышц, сон, длительный стресс, лекарства и их побочные эффекты, сопутствующие болезни. Каждый специалист видит свою часть и лечит её правильно. Целое при этом может не собрать никто.',
            'Диагноз бывает верным, но неполным. Тогда лечение действует на один фактор, а остальные продолжают поддерживать проблему. Третье мнение ищет именно эти недостающие связи.',
          ],
        },
        {
          h: 'Что вы получаете',
          list: [
            'Разбор всех выписок, анализов и описаний снимков с хронологией жалоб и лечения',
            'Бесплатное предварительное заключение в течение 48 часов после анкеты',
            'Консультацию и письменный план, карту случая: что установлено, что противоречит друг другу, что ещё не проверено',
            'Вопросы, с которыми идти к лечащему врачу, и возможные следующие шаги',
          ],
        },
        {
          h: 'Чем третье мнение отличается от второго',
          p: [
            'Второе мнение проверяет один диагноз или одно решение. Третье мнение нужно позже, когда позади уже несколько обследований и курсов лечения. Оно собирает их в одну картину: что пробовали, почему не сработало и что пока никто не оценил.',
          ],
        },
        {
          h: 'С чем приходят чаще всего',
          list: [
            'Длительная боль в спине, шее и суставах',
            'Стойкая усталость и истощение',
            'Несколько диагнозов и препаратов без общего плана',
            'Решение об операции или длительной терапии',
          ],
        },
        {
          h: 'Как это проходит',
          list: [
            'Вы заполняете бесплатную анкету по главной жалобе (боль, усталость или нет сил и много диагнозов) и готовите выписки, анализы и список препаратов (фото или PDF)',
            'В течение 48 часов вы получаете бесплатное предварительное заключение',
            'Если захотите продолжить, следуют консультация и письменный план, вместе за 50 €',
            'Дополнительные обследования рекомендую только если они нужны. Для консультации они не обязательны',
          ],
        },
      ],
      redFlagsTitle: 'Когда не время для третьего мнения',
      redFlags: [
        'Боль в груди, одышка, признаки инсульта, сильное кровотечение, высокая температура — звоните 112',
        'Резкое ухудшение за последние дни — к лечащему врачу или в неотложную помощь',
      ],
      faq: [
        {
          q: 'Что делать, если лечение не помогает уже несколько месяцев?',
          a: 'Соберите все выписки и результаты и покажите их врачу, который посмотрит на случай целиком. При третьем мнении я изучаю всю документацию, и после консультации вы получаете письменную карту случая: что установлено, что противоречит друг другу и что ещё не проверено.',
        },
        {
          q: 'Сколько стоит третье мнение врача?',
          a: 'Анкета и предварительное заключение бесплатны. Консультация и письменный план стоят вместе 50 €. Это один платёж, а не два. Лечение на первом визите входит в эти 50 €. Повторный визит стоит 50 €. Страховка это не покрывает, направление не нужно.',
        },
        {
          q: 'Как оплатить?',
          a: 'Заранее банковской картой через Stripe или переводом на счёт. Ссылку на оплату или реквизиты пришлю после подтверждения времени.',
        },
        {
          q: 'Есть ли русскоязычный врач для третьего мнения в Словакии и ЕС?',
          a: 'Да. Я провожу консультации на русском языке онлайн и очно в Пьештяни. Выписки на словацком, чешском или английском объясню по-русски.',
        },
        {
          q: 'Заменяет ли третье мнение лечащего врача?',
          a: 'Нет. Лечение не меняйте без согласования с лечащим врачом. Письменную карту случая можно показать ему.',
        },
      ],
      related: ['second-opinion', 'back-pain', 'fatigue', 'diagnostics'],
    },
    en: {
      short: 'Third medical opinion',
      title: 'Third Medical Opinion: Treatment Not Working? | Dr. Dzhamanbaev',
      description:
        'Seen two or more doctors and still not better? Third opinion: record review, a free preliminary conclusion, then a consultation and plan for €50.',
      h1: 'Third medical opinion: when treatment is not working',
      lead:
        'A third medical opinion is an independent review of your case when you have already seen at least two doctors and there is no improvement, or their recommendations conflict. I review all your records, and send a free preliminary conclusion. If you want to continue, a consultation and a written plan, your case map, follow for €50 together. I recommend further tests only when they are needed. In English, Russian or Slovak.',
      sections: [
        {
          h: 'When a third opinion makes sense',
          list: [
            'The problem has lasted more than six months and you have seen at least two doctors',
            'You have been through several treatments with weak or short-lived results',
            'Different doctors have told you different things and you do not know whom to trust',
            'You have several diagnoses and nobody has explained how they connect',
            'You face a decision about surgery or long-term treatment',
          ],
        },
        {
          h: 'Why treatment may not be working',
          p: [
            'A chronic problem is rarely kept going by a single cause. It is usually a combination: movement pattern and protective muscle tension, sleep, long-term stress, medication and its side effects, other conditions. Each specialist sees their part and treats it correctly. Nobody may be putting the whole picture together.',
            'A diagnosis can be correct but incomplete. Treatment then acts on one factor while the others keep the problem going. A third opinion looks for exactly these missing links.',
          ],
        },
        {
          h: 'What you get',
          list: [
            'A review of all your reports, test results and imaging reports, with a timeline of symptoms and treatment',
            'A free preliminary conclusion within 48 hours',
            'Once your results are in, within 72 hours, the final conclusion as a written case map: what is established, what conflicts, what has not yet been checked',
            'Questions to take to your treating doctor and possible next steps',
          ],
        },
        {
          h: 'How a third opinion differs from a second opinion',
          p: [
            'A second opinion checks one diagnosis or one decision. A third opinion comes later, after several examinations and treatments, and puts them into one picture: what was tried, why it did not work, and what nobody has assessed yet.',
          ],
        },
        {
          h: 'What people most often come with',
          list: [
            'Long-term back, neck and joint pain',
            'Persistent fatigue and exhaustion',
            'Several diagnoses and medications without a shared plan',
            'A decision about surgery or long-term treatment',
          ],
        },
        {
          h: 'How it works',
          list: [
            'You fill in the free 6D questionnaire and prepare your reports, results and medication list (photos or PDF)',
            'Within 48 hours, a free preliminary conclusion',
            'If you want to continue: consultation and written plan, €50 together, paid online in advance by card via Stripe or by bank transfer',
            'Within 72 hours, a written final conclusion: the case map',
          ],
        },
      ],
      redFlagsTitle: 'When it is not the time for a third opinion',
      redFlags: [
        'Chest pain, breathlessness, signs of stroke, heavy bleeding, high fever — call 112',
        'Sudden worsening in the last few days belongs with your treating doctor or emergency care',
      ],
      faq: [
        {
          q: 'What should I do if treatment has not helped for months?',
          a: 'Gather all your reports and results and have them reviewed by a doctor who looks at the case as a whole. For a third opinion I review all your records, advise which tests to add, and once the results are in give you a written map: what is established, what conflicts and what has not been checked yet.',
        },
        {
          q: 'How much does a third medical opinion cost?',
          a: 'The preliminary conclusion is free. The consultation and the written plan cost €50 together. It is one payment, not two. Treatment at the first in-person visit is included. Each further visit costs €50. It is not covered by health insurance and no referral is needed.',
        },
        {
          q: 'How do I pay?',
          a: 'In advance by card via Stripe or by bank transfer. I send the payment link or bank details once the time is confirmed.',
        },
        {
          q: 'Does a third opinion replace my treating doctor?',
          a: 'No. Do not change treatment without agreeing it with your treating doctor. You can show them the written case map.',
        },
        {
          q: 'In which languages can I send my records?',
          a: 'English, Slovak, Czech or Russian. The consultation is held in English, Russian or Slovak.',
        },
      ],
      related: ['second-opinion', 'back-pain', 'fatigue', 'diagnostics'],
    },
  },

  // ───────────────────────────── 6D DIAGNOSTICS ─────────────────────────────
  diagnostics: {
    sk: {
      short: '6D klinické zhodnotenie',
      title: '6D klinické zhodnotenie zdravia | Dr. Džamanbajev',
      description:
        'Ako prebieha 6D klinické zhodnotenie: bezplatný dotazník a predbežný záver, potom konzultácia a písomný plán za 50 €. Online v EÚ.',
      h1: '6D klinické zhodnotenie zdravia',
      lead:
        '6D je môj spôsob klinického uvažovania: systematicky prejdem šesť oblastí, v ktorých sa chronické ťažkosti najčastejšie udržiavajú, a spojím ich do jedného plánu. Nenahrádza štandardnú diagnostiku — nadväzuje na ňu.',
      sections: [
        {
          h: 'Šesť oblastí',
          list: [
            'D1 Diagnostika — čo hovoria vaše vyšetrenia a čo ešte chýba (podľa medicíny založenej na dôkazoch)',
            'D2 Dysfunkcia — pohybové vzorce, dýchanie, držanie tela',
            'D3 Spojenie mozog–telo — stres, spánok, autonómny nervový systém',
            'D4 Biochémia — výživa, metabolizmus, lieky a doplnky',
            'D5 Kognícia — ako vnímate a zvládate príznaky, cyklus bolesti a únavy',
            'D6 Integrácia — každodenný režim, práca, regenerácia',
          ],
        },
        {
          h: 'Ako to prebieha',
          list: [
            'Bezplatný 6D dotazník online — osobne ho preštudujem',
            'Bezplatný predbežný záver do 48 hodín',
            'Ak budete chcieť pokračovať: konzultácia a písomný plán, spolu za 50 €',
            'Osobná mapa zdravia a konkrétny akčný plán',
            'Podľa potreby sprevádzanie — rozsah a cenu dohodneme vopred',
          ],
        },
        {
          h: 'Pre koho to je',
          p: [
            'Pre dospelých s dlhodobými ťažkosťami — bolesťou chrbta a kĺbov, únavou, vyčerpaním alebo viacerými diagnózami bez celkového obrazu. Nie pre akútne stavy a nie ako náhrada ošetrujúceho lekára.',
          ],
        },
        {
          h: 'Čo si pripraviť',
          list: [
            'Lekárske správy a výsledky za posledné 1–2 roky',
            'Zoznam liekov a doplnkov',
            'Výsledky odporúčaných vyšetrení (fotky alebo PDF)',
          ],
        },
      ],
      redFlagsTitle: 'Kedy 6D nie je správna voľba',
      redFlags: [
        'Akútne a urgentné stavy — volajte 155 alebo 112',
        'Ťažkosti, ktoré vznikli náhle v posledných dňoch — patria k všeobecnému lekárovi alebo na pohotovosť',
      ],
      faq: [
        {
          q: 'Koľko to stojí?',
          a: 'Dotazník aj predbežný záver sú bezplatné. Konzultácia a písomný plán stoja spolu 50 €. Je to jedna platba, nie dve. Cenu sprevádzania dohodneme vopred podľa rozsahu.',
        },
        {
          q: 'Hradí to zdravotná poisťovňa?',
          a: 'Nie, ide o súkromnú konzultáciu.',
        },
        {
          q: 'Je 6D vedecky overená metóda?',
          a: '6D nie je nový test ani prístroj. Je to štruktúra, podľa ktorej postupujem pri zložitých prípadoch. Jednotlivé kroky vychádzajú z medicíny založenej na dôkazoch; kde dôkazy chýbajú, poviem to otvorene.',
        },
      ],
      related: ['back-pain', 'fatigue', 'second-opinion'],
    },
    ru: {
      short: '6D-оценка',
      title: '6D-оценка: комплексный взгляд | Др. Джаманбаев',
      description:
        'Как проходит 6D-оценка: бесплатная анкета и предварительное заключение, затем консультация и письменный план за 50 €.',
      h1: '6D-оценка — комплексная клиническая оценка здоровья',
      lead:
        '6D — это мой способ клинического мышления: я системно прохожу шесть областей, в которых хронические проблемы чаще всего поддерживаются, и свожу их в один план. Она не заменяет стандартную диагностику — она продолжает её.',
      sections: [
        {
          h: 'Шесть областей',
          list: [
            'D1 Диагностика — что говорят ваши обследования и чего не хватает (с позиций доказательной медицины)',
            'D2 Дисфункция — двигательные паттерны, дыхание, осанка',
            'D3 Связь мозг–тело — стресс, сон, вегетативная нервная система',
            'D4 Биохимия — питание, обмен веществ, препараты и БАДы',
            'D5 Когниция — как вы воспринимаете симптомы и справляетесь с ними, цикл боли и усталости',
            'D6 Интеграция — режим дня, работа, восстановление',
          ],
        },
        {
          h: 'Как это проходит',
          list: [
            'Бесплатная 6D-анкета онлайн — я лично её изучаю',
            'Бесплатное предварительное заключение в течение 48 часов',
            'Если захотите продолжить: консультация и письменный план, вместе за 50 €',
            'Персональная карта здоровья и конкретный план действий',
            'При необходимости — сопровождение; объём и стоимость согласуем заранее',
          ],
        },
        {
          h: 'Для кого это',
          p: [
            'Для взрослых с длительными проблемами — болью в спине и суставах, усталостью, истощением или несколькими диагнозами без общей картины. Не для острых состояний и не вместо лечащего врача.',
          ],
        },
        {
          h: 'Что подготовить',
          list: [
            'Выписки и результаты обследований за последние 1–2 года',
            'Список препаратов и БАДов',
            'Результаты рекомендованных обследований (фото или PDF)',
          ],
        },
      ],
      redFlagsTitle: 'Когда 6D — не тот формат',
      redFlags: [
        'Острые и неотложные состояния — звоните 112',
        'Жалобы, возникшие внезапно в последние дни, — к семейному врачу или в неотложку',
      ],
      faq: [
        {
          q: 'Сколько это стоит?',
          a: 'Анкета и предварительное заключение бесплатны. Консультация и письменный план стоят вместе 50 €. Это один платёж, а не два. Стоимость сопровождения согласуем заранее в зависимости от объёма.',
        },
        {
          q: 'Покрывает ли это страховка?',
          a: 'Нет, это частная консультация.',
        },
        {
          q: '6D — научно доказанный метод?',
          a: '6D — не новый анализ и не прибор. Это структура, по которой я работаю со сложными случаями. Отдельные шаги опираются на доказательную медицину; где доказательств нет, я говорю об этом прямо.',
        },
      ],
      related: ['back-pain', 'fatigue', 'second-opinion'],
    },
    en: {
      short: '6D clinical assessment',
      title: '6D Clinical Assessment | Dr. Dzhamanbaev',
      description:
        'How the 6D clinical assessment works: free questionnaire and preliminary conclusion, then a consultation and written plan for €50.',
      h1: '6D clinical assessment — a comprehensive health review',
      lead:
        '6D is my way of clinical reasoning: I systematically go through six areas where chronic problems are most often maintained and bring them into one plan. It does not replace standard diagnostics — it builds on them.',
      sections: [
        {
          h: 'Six areas',
          list: [
            'D1 Diagnostics — what your tests show and what is missing (evidence-based)',
            'D2 Dysfunction — movement patterns, breathing, posture',
            'D3 Mind–body connection — stress, sleep, the autonomic nervous system',
            'D4 Biochemistry — nutrition, metabolism, medication and supplements',
            'D5 Cognition — how you perceive and cope with symptoms, the pain and fatigue cycle',
            'D6 Integration — daily routine, work, recovery',
          ],
        },
        {
          h: 'How it works',
          list: [
            'Free online 6D questionnaire — I review it personally',
            'A free preliminary conclusion within 48 hours',
            'If you want to continue: consultation and written plan, €50 together',
            'A personal health map and a concrete action plan',
            'Follow-up support if needed — scope and price agreed in advance',
          ],
        },
        {
          h: 'Who it is for',
          p: [
            'Adults with long-standing problems — back and joint pain, fatigue, exhaustion, or several diagnoses without a whole picture. Not for acute conditions and not a replacement for your treating doctor.',
          ],
        },
        {
          h: 'What to prepare',
          list: [
            'Medical reports and results from the last 1–2 years',
            'A list of medication and supplements',
            'Results of the recommended tests (photos or PDF)',
          ],
        },
      ],
      redFlagsTitle: 'When 6D is not the right choice',
      redFlags: [
        'Acute and urgent conditions — call 112',
        'Symptoms that started suddenly in the last few days — see your GP or emergency services',
      ],
      faq: [
        {
          q: 'How much does it cost?',
          a: 'The questionnaire and preliminary conclusion are free. The consultation and the written plan cost €50 together. The price of follow-up support is agreed in advance depending on scope.',
        },
        {
          q: 'Is it covered by health insurance?',
          a: 'No, it is a private consultation.',
        },
        {
          q: 'Is 6D a scientifically proven method?',
          a: '6D is not a new test or device. It is the structure I follow in complex cases. Individual steps are based on evidence-based medicine; where evidence is lacking, I say so openly.',
        },
      ],
      related: ['back-pain', 'fatigue', 'second-opinion'],
    },
  },

  // ---- Local Slovak search pages (Piešťany); added 2026-11 ----
  chiropractic: {
    sk: {
      short: 'Chiropraktik a manuálna terapia',
      title: 'Chiropraktik Piešťany | Dr. Erkin – manuálna terapia',
      description:
        'Bolesť chrbtice, krku alebo kĺbov? Najprv vyšetrenie lekárom, potom manuálna terapia. Banka pri Piešťanoch, po dohode, 50 €.',
      h1: 'Chiropraktik a manuálna terapia v Piešťanoch',
      lead:
        'Manuálna terapia u mňa nezačína manipuláciou. Začína vyšetrením. Až z neho vyplýva, či vám manipulácia, jemná mobilizácia, práca s mäkkými tkanivami alebo cvičenie pomôže, alebo či treba iný postup. Prijímam po dohode v Banke pri Piešťanoch (Bananská 40). Vyšetrenie a písomný plán stoja spolu 50 €. Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €.',
      condition: 'Back pain',
      sections: [
        {
          h: 'S čím ľudia prichádzajú',
          list: [
            'Bolesť v krížoch, medzi lopatkami alebo v krku',
            'Stuhnutosť a obmedzený rozsah pohybu',
            'Bolesť po dlhom sedení alebo po záťaži',
            'Svalové napätie a bolestivé body vo svaloch',
            'Bolesť po športe alebo po úraze (až po klinickom posúdení)',
          ],
        },
        {
          h: 'Ako prebieha prvá návšteva',
          p: [
            'Vstupná konzultácia s funkčným vyšetrením: anamnéza, analýza vašej dokumentácie, klinické vyšetrenie, hodnotenie pohybových funkcií, držania tela, dýchania a biomechaniky. Výsledkom je individuálny plán ďalšieho postupu.',
            'Liečbu vyberám až po vyšetrení, podľa toho, čo sa nájde. Súčasťou plánu je aj cvičenie a pokyny pre domov, pretože samotné ošetrenie zvyčajne nestačí.',
          ],
        },
        {
          h: 'Aké techniky používam',
          list: [
            'Chiropraktické manipulácie (HVLA): rýchle pohyby s malým rozsahom na chrbtici a kĺboch končatín, až po posúdení indikácií a kontraindikácií',
            'Jemná mobilizácia kĺbov bez prudkých pohybov',
            'Myofasciálne uvoľňovanie a ošetrenie spúšťových bodov',
            'Integračná manuálna terapia: v jednom sedení sa podľa potreby kombinuje viac metód',
            'Korekcia držania tela a dýchacej mechaniky',
          ],
        },
        {
          h: 'Čo hovoria odporúčania a kde sú hranice',
          p: [
            'Odporúčanie WHO (2023) pre chronickú primárnu bolesť krížov podmienečne podporuje spinálnu manipuláciu a masáž ako súčasť starostlivosti, pričom istota dôkazov je nízka. Britské odporúčanie NICE pre bolesť krížov navrhuje manuálnu terapiu len ako súčasť balíka, ktorý zahŕňa cvičenie.',
            'Preto manipuláciu neponúkam ako samostatný zázrak. Je to jeden z nástrojov a nie je vhodná pre každého. Ak vyšetrenie ukáže, že nie je správnou voľbou, použijem jemnejšie techniky alebo odporučím ďalšie vyšetrenie či iného špecialistu.',
          ],
        },
      ],
      redFlagsTitle: 'Kedy manuálnu terapiu nepodstupovať a ísť k lekárovi hneď',
      redFlags: [
        'Náhla silná bolesť krku alebo hlavy, ktorú ste nikdy predtým nemali',
        'Slabosť ruky alebo nohy, znecitlivenie, poruchy reči alebo videnia',
        'Porucha močenia alebo stolice, znecitlivenie v oblasti genitálií',
        'Bolesť po úraze alebo páde, horúčka, nevysvetliteľný úbytok hmotnosti',
        'Pri akútnych ťažkostiach volajte 155 alebo 112.',
      ],
      faq: [
        {
          q: 'Je manipulácia chrbtice bezpečná?',
          a: 'Pri správnom výbere pacienta a po vyšetrení je to zaužívaná technika, ale nie je bez rizika a nie je pre každého. Preto je prvým krokom vždy vyšetrenie a posúdenie kontraindikácií, nie samotný zákrok.',
        },
        {
          q: 'Bolí ošetrenie?',
          a: 'Manipulácia trvá okamih a mnohí ju vnímajú ako uvoľnenie. Po ošetrení sa môže objaviť svalová únava. Ak sa vám manipulácia nepáči, existujú jemnejšie techniky.',
        },
        {
          q: 'Koľko sedení budem potrebovať?',
          a: 'Závisí od problému. Po prvom vyšetrení dostanete plán a po kontrole ho podľa vývoja upravíme. Výsledok sa nedá zaručiť.',
        },
        {
          q: 'Kde prebieha konzultácia a ako sa objednať?',
          a: 'Osobne v Banke pri Piešťanoch (Bananská 40) po dohode, konzultácie a rozbor dokumentácie aj online. Prvým krokom je bezplatný dotazník bolesti alebo správa na erkinslovakia@gmail.com, prípadne telefonát na +421 940 270 511.',
        },
        {
          q: 'Koľko stojí návšteva a potrebujem odporúčanie?',
          a: 'Cena je spolu 50 €: vyšetrenie a písomný plán. Je to jedna platba, nie dve. Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €. Osobne platíte v hotovosti alebo bezhotovostne, online vopred kartou cez Stripe alebo prevodom. Dotazník a predbežný záver sú zadarmo. Odporúčanie nepotrebujete, nepracujem so zdravotnými poisťovňami.',
        },
        {
          q: 'Prečo má manipuláciu robiť lekár?',
          a: 'Pred manipuláciou treba vylúčiť stavy, pri ktorých môže uškodiť, a posúdiť bolesť spolu s ostatnými ochoreniami a liekmi. Ako lekár s 30+ rokmi praxe vrátane internej medicíny to robím pri každom pacientovi. Ak treba ďalšie vyšetrenie, poviem vám, aké a prečo.',
        },
        {
          q: 'Nahrádza to lekárske vyšetrenie alebo štandardnú liečbu?',
          a: 'Nie. Manuálna terapia dopĺňa medicínsku diagnostiku a štandardnú liečbu, nenahrádza ich.',
        },
      ],
      related: ['pain-treatment', 'back-pain', 'acupuncture'],
    },
  },
  acupuncture: {
    sk: {
      short: 'Akupunktúra a suchá ihla',
      title: 'Akupunktúra Piešťany | Dr. Erkin – suchá ihla, bankovanie',
      description:
        'Akupunktúra, suchá ihla a bankovanie pri bolesti svalov a chrbta. Najprv lekárske vyšetrenie, ošetrenie s vaším súhlasom. Banka pri Piešťanoch, 50 €.',
      h1: 'Akupunktúra a suchá ihlová technika v Piešťanoch',
      lead:
        'Ihly používam ako jeden z nástrojov, nie ako náhradu vyšetrenia. Pred ošetrením vás vyšetrím, vysvetlím postup, riziká a alternatívy. Ošetrenie robím až s vaším súhlasom. Prijímam po dohode v Banke pri Piešťanoch (Bananská 40). Vyšetrenie a písomný plán stoja spolu 50 €. Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €.',
      sections: [
        {
          h: 'Čo ponúkam',
          list: [
            'Klasická akupunktúra: zavedenie špeciálnych ihiel do vybraných akupunktúrnych bodov',
            'Pohybová akupunktúra (Motor Acupuncture): akupunktúra kombinovaná s aktívnym pohybom pacienta. Tento prístup som spoznal na stáži v kórejskej klinike Jaseng v Soule, ktorá sa venuje liečbe chrbtice',
            'Suchá ihlová technika (dry needling): tenké ihly na ošetrenie vybraných svalových spúšťových bodov',
            'Bankovanie (cupping, hidžáma): vákuová technika na mäkké tkanivo; suché prebieha bez porušenia kože, mokré zahŕňa aj povrchové narušenie kože',
          ],
        },
        {
          h: 'Ako prebieha ošetrenie',
          p: [
            'Pri prvej návšteve začíname vyšetrením. Opýtam sa na zdravotný stav, lieky (najmä na riedenie krvi), tehotenstvo a kožné problémy. Pri niektorých stavoch ihly alebo bankovanie nepoužijem.',
            'Po ošetrení vyhodnotíme, ako ste reagovali, a plán upravíme. Súčasťou plánu bývajú aj cvičenia a pokyny pre domov.',
          ],
        },
        {
          h: 'Čo hovoria odporúčania a kde sú hranice',
          p: [
            'Britské odporúčanie NICE pre chronickú primárnu bolesť navrhuje zvážiť jeden cyklus akupunktúry alebo suchej ihly. Pre bolesť krížov však NICE akupunktúru neodporúča. Dôkazy v tejto oblasti sú zmiešané a výsledok sa nedá zaručiť.',
            'Preto ihlové techniky nepovažujem za samostatnú liečbu bolesti chrbta. Dopĺňajú vyšetrenie, cvičenie a prácu s dýchaním a stresom, kde majú podľa vyšetrenia zmysel.',
          ],
        },
      ],
      redFlagsTitle: 'Kedy ihly neskúšať a ísť k lekárovi hneď',
      redFlags: [
        'Užívate lieky na riedenie krvi alebo máte poruchu zrážania krvi (povedzte to pred ošetrením)',
        'Ste tehotná, máte infekciu kože v mieste ošetrenia alebo horúčku',
        'Náhla silná bolesť, slabosť ruky alebo nohy, znecitlivenie, poruchy reči alebo videnia',
        'Pri akútnych ťažkostiach volajte 155 alebo 112.',
      ],
      faq: [
        {
          q: 'Bolí akupunktúra?',
          a: 'Ihly sú veľmi tenké. Väčšina ľudí cíti krátke štípnutie alebo tlak, pri suchej ihle môže byť svalový záškub. Po ošetrení sa môže objaviť citlivosť alebo malý podliatok.',
        },
        {
          q: 'Čím sa líši suchá ihla od klasickej akupunktúry?',
          a: 'Klasická akupunktúra pracuje s vybranými akupunktúrnymi bodmi. Suchá ihla cieli na bolestivé svalové spúšťové body.',
        },
        {
          q: 'Koľko ošetrení potrebujem?',
          a: 'Závisí od problému. Po vyšetrení dostanete plán a po kontrole ho upravíme. Výsledok sa nedá zaručiť.',
        },
        {
          q: 'Koľko stojí návšteva a potrebujem odporúčanie?',
          a: 'Cena je spolu 50 €: vyšetrenie a písomný plán. Je to jedna platba, nie dve. Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €. Osobne platíte v hotovosti alebo bezhotovostne, online vopred kartou cez Stripe alebo prevodom. Dotazník a predbežný záver sú zadarmo. Odporúčanie nepotrebujete, nepracujem so zdravotnými poisťovňami.',
        },
        {
          q: 'Nahrádza akupunktúra štandardnú liečbu?',
          a: 'Nie. Tradičné a doplnkové metódy dopĺňajú medicínsku diagnostiku a štandardnú liečbu, nenahrádzajú ich.',
        },
      ],
      related: ['pain-treatment', 'chiropractic', 'back-pain'],
    },
  },
  'pain-treatment': {
    sk: {
      short: 'Liečba bolesti',
      title: 'Liečba bolesti Piešťany – lekárske vyšetrenie | Dr. Erkin',
      description:
        'Bolesť chrbta, kĺbov či svalov, ktorá neustupuje? Lekárske vyšetrenie, manuálna terapia a plán obnovy. Banka pri Piešťanoch aj online. Začnite dotazníkom.',
      h1: 'Liečba bolesti v Piešťanoch: najprv vyšetrenie, potom plán',
      lead:
        'Bolesť, ktorá trvá mesiace, málokedy má jednu príčinu. Začínam funkčným vyšetrením a z neho vzniká individuálny plán, nie univerzálny balík. Osobne v Banke pri Piešťanoch (Bananská 40) alebo online. Konzultácia a písomný plán stoja spolu 50 €. Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €.',
      condition: 'Chronic pain',
      sections: [
        {
          h: 'Ako to funguje',
          list: [
            'Vstupná konzultácia s funkčným vyšetrením: anamnéza, analýza dokumentácie, klinické vyšetrenie, hodnotenie pohybových funkcií',
            'Plán s cieľmi, krokmi a kontrolnými bodmi, aby ste vedeli, čo sa deje a prečo',
            'Liečba podľa vyšetrenia: manuálna terapia, rehabilitácia, cvičenie, ihlové techniky alebo ich kombinácia',
            'Kontrola a úprava plánu podľa klinických a funkčných ukazovateľov',
          ],
        },
        {
          h: 'Čo môže byť súčasťou plánu',
          list: [
            'Manuálna terapia: mobilizácia, myofasciálne uvoľňovanie, spúšťové body, chiropraktické techniky',
            'Ihlové techniky a bankovanie: akupunktúra, suchá ihla',
            'Blokády periférnych nervov: lokálne podanie liečiv do oblasti periférnych nervov pri vybraných bolestivých syndrómoch, až po lekárskom posúdení indikácií a kontraindikácií',
            'Rehabilitácia a cvičenie: individuálny program, kinezioterapia, domáce cvičenia s inštrukciami a videami',
            'Dýchanie a sebaregulácia: pri dlhodobej bolesti zohráva rolu aj napätie a stres',
            'Pochopenie bolesti: vysvetlenie, prečo bolesť vzniká a prečo pretrváva',
            'Programy pri chronickej bolesti zostavené podľa miesta a charakteru bolesti a rozsahu funkčných obmedzení',
          ],
        },
        {
          h: 'Pre koho je lekárska konzultácia vhodná',
          p: [
            'Pre ľudí s bolesťou chrbtice, krku, bedier, kĺbov alebo svalov, ktorá sa vracia, po úraze či operácii, alebo keď je situácia po viacerých vyšetreniach nejasná. V takom prípade ponúkam aj druhý odborný názor a interpretáciu laboratórnych výsledkov.',
            'Ak vyšetrenie ukáže, že potrebujete ďalšie vyšetrenie alebo iný typ starostlivosti, poviem vám to priamo.',
          ],
        },
        {
          h: 'Čo hovoria odporúčania',
          p: [
            'Odporúčania WHO a NICE pre chronickú bolesť kladú dôraz na edukáciu, cvičenie a psychologické prístupy, pričom niektoré manuálne a ihlové metódy pripúšťajú podmienečne a s nízkou istotou dôkazov. Podľa toho plán skladám: základom je cvičenie, vysvetlenie a samoregulácia, ostatné metódy sú doplnok.',
          ],
        },
      ],
      redFlagsTitle: 'Kedy nečakať a ísť k lekárovi hneď',
      redFlags: [
        'Porucha močenia alebo stolice, znecitlivenie v oblasti genitálií a konečníka',
        'Narastajúca slabosť nohy alebo ruky',
        'Horúčka, nevysvetliteľný úbytok hmotnosti, nočná bolesť, ktorá neustupuje v pokoji',
        'Bolesť po úraze alebo páde, onkologické ochorenie v anamnéze',
        'Pri akútnych ťažkostiach volajte 155 alebo 112.',
      ],
      faq: [
        {
          q: 'Je toto ambulancia chronickej bolesti?',
          a: 'Pod týmto názvom nájdete rôzne zariadenia. Ja robím funkčné vyšetrenie a individuálny plán obnovy. Ak vyšetrenie ukáže, že potrebujete iný typ starostlivosti, poviem to priamo.',
        },
        {
          q: 'Ako poznám, že liečba funguje?',
          a: 'Ciele a kontrolné ukazovatele určíme na začiatku, napríklad rozsah pohybu, intenzitu bolesti alebo schopnosť robiť bežné činnosti.',
        },
        {
          q: 'Mám viac ochorení a užívam viacero liekov. Je to problém?',
          a: 'Nie, s takými pacientmi pracujem najčastejšie. Prax v internej medicíne mi pomáha vidieť súvislosti medzi bolesťou, ostatnými ochoreniami a liekmi.',
        },
        {
          q: 'Koľko stojí návšteva a potrebujem odporúčanie?',
          a: 'Cena je spolu 50 €: vyšetrenie a písomný plán. Je to jedna platba, nie dve. Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €. Osobne platíte v hotovosti alebo bezhotovostne, online vopred kartou cez Stripe alebo prevodom. Dotazník a predbežný záver sú zadarmo. Odporúčanie nepotrebujete, nepracujem so zdravotnými poisťovňami.',
        },
        {
          q: 'Dá sa to riešiť online?',
          a: 'Konzultáciu, rozbor dokumentácie a plán áno. Manuálne a ihlové techniky a blokády len osobne v Piešťanoch po dohode.',
        },
        {
          q: 'Nahrádza to lekárske vyšetrenie?',
          a: 'Nie. Doplnkové metódy dopĺňajú medicínsku diagnostiku a štandardnú liečbu.',
        },
      ],
      related: ['chiropractic', 'acupuncture', 'back-pain', 'second-opinion'],
    },
  },
};
