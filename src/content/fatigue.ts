// Fatigue landing page (SK / RU): the free fatigue questionnaire funnel.
// Rules: no prices, no promises of results, no unverifiable numbers, no "diagnosis" for the
// free step (it is a preliminary conclusion based on answers, without examination).
import type { TopicLang } from './slugs';

export type FatigueLang = Extract<TopicLang, 'sk' | 'ru'>;
export const FATIGUE_LANGS: FatigueLang[] = ['sk', 'ru'];

/** Short label for the hero pill on the home page. */
export const FATIGUE_HERO: Record<FatigueLang, string> = {
  sk: 'Bezplatný dotazník o únave',
  ru: 'Бесплатная анкета об усталости',
};

/** Jotform questionnaires (free step). */
export const FATIGUE_FORM_URL: Record<FatigueLang, string> = {
  sk: 'https://form.jotform.com/263430473784058',
  ru: 'https://form.jotform.com/263425630648056',
};

export interface FatigueLanding {
  title: string; // <title>, max 60 chars
  description: string; // meta description, max 155 chars
  ogTitle: string;
  short: string; // breadcrumb / link label
  eyebrow: string;
  h1: string;
  lead: string;
  cta: string;
  ctaSecondary: string;
  facts: string[];
  recognizeTitle: string;
  recognize: string[];
  recognizeNote: string;
  causesTitle: string;
  causesIntro: string;
  causes: { t: string; d: string }[];
  stepsTitle: string;
  steps: { t: string; d: string }[];
  coversTitle: string;
  coversIntro: string;
  covers: string[];
  getTitle: string;
  get: string[];
  notTitle: string;
  not: string;
  redFlagsTitle: string;
  redFlags: string[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  finalTitle: string;
  finalText: string;
  privacyNote: string;
  bookLink?: { label: string; href: string };
}

export const FATIGUE: Record<FatigueLang, FatigueLanding> = {
  sk: {
    title: 'Chronická únava: bezplatný dotazník | Dr. Džamanbajev',
    description:
      'Cítite sa stále unavení? Vyplňte bezplatný lekársky dotazník o únave. Osobne ho preštudujem a cez WhatsApp pošlem možné príčiny a zoznam vyšetrení.',
    ogTitle: 'Chronická únava: odkiaľ sa berie a čo vyšetriť',
    short: 'Únava',
    eyebrow: 'Bezplatné lekárske posúdenie únavy',
    h1: 'Chronická únava: zistite, odkiaľ prichádza',
    lead:
      'Únava, ktorá neprejde ani po spánku či dovolenke, má vždy príčinu. Niekedy jednu, častejšie niekoľko naraz. Vyplňte podrobný lekársky dotazník a ja vám osobne napíšem, čo môže za vašou únavou stáť a aké vyšetrenia dávajú zmysel.',
    cta: 'Zistiť, čo stojí za únavou — zadarmo',
    ctaSecondary: 'Ako to prebieha',
    facts: ['53 krátkych otázok', '10 – 15 minút', 'Bezplatne', 'Odpoveď cez WhatsApp'],
    recognizeTitle: 'Poznáte to?',
    recognize: [
      'Ráno vstávate unavení, hoci ste spali dosť hodín',
      'Oddych ani víkend nepomáhajú tak ako kedysi',
      'Popoludní ťažko udržíte pozornosť, myslenie je pomalšie',
      'Po námahe sa zotavujete dlho, niekedy aj niekoľko dní',
      'Únava trvá týždne až mesiace a obmedzuje prácu či rodinu',
      'Únava pretrváva, hoci ste už absolvovali nejedno vyšetrenie',
    ],
    recognizeNote: 'Ak sa v tom spoznávate, únavu netreba len znášať. Má zmysel hľadať jej príčinu.',
    causesTitle: 'Únava je príznak, nie diagnóza',
    causesIntro:
      'Za dlhodobou únavou stojí niekoľko veľkých skupín príčin. Úlohou lekára je rozlíšiť, ktoré sa týkajú práve vás, a nič dôležité neprehliadnuť.',
    causes: [
      { t: 'Krv a železo', d: 'Chudokrvnosť, nedostatok železa, vitamínu B12 alebo kyseliny listovej.' },
      { t: 'Hormóny a metabolizmus', d: 'Štítna žľaza, cukrovka a prediabetes, obličky, pečeň.' },
      { t: 'Spánok', d: 'Nespavosť, spánkové apnoe, syndróm nepokojných nôh, zmenová práca.' },
      { t: 'Psychika a záťaž', d: 'Dlhodobý stres, vyhorenie, úzkosť, depresia.' },
      { t: 'Stav po infekcii', d: 'Postcovidový syndróm a dlhé zotavovanie po iných infekciách, ME/CFS.' },
      { t: 'Lieky a návyky', d: 'Vedľajšie účinky liekov, alkohol, kofeín, strava, nedostatok pohybu.' },
      { t: 'Zápal a imunita', d: 'Zápalové a autoimunitné ochorenia, celiakia a iné ochorenia čriev.' },
    ],
    stepsTitle: 'Ako prebieha bezplatné posúdenie',
    steps: [
      {
        t: 'Vyplníte dotazník',
        d: 'Online, v slovenčine, 10 – 15 minút. Väčšinou stačí jedno kliknutie. Potom mi napíšete cez WhatsApp, že je hotový.',
      },
      {
        t: 'Osobne ho preštudujem',
        d: 'Odpovede čítam sám, ako lekár. Hľadám súvislosti medzi spánkom, výživou, záťažou, liekmi a príznakmi.',
      },
      {
        t: 'Dostanete predbežný záver',
        d: 'Cez WhatsApp vám pošlem možné príčiny vašej únavy a zoznam vyšetrení, ktoré je vhodné absolvovať.',
      },
    ],
    coversTitle: 'Čo dotazník zisťuje',
    coversIntro: 'Otázky vychádzajú z medzinárodných odporúčaní pre vyšetrenie únavy u dospelých.',
    covers: [
      'Varovné príznaky, ktoré si vyžadujú rýchle vyšetrenie',
      'Charakter únavy: od kedy trvá, čo ju zhoršuje, ako reaguje na námahu a oddych',
      'Spánok: dĺžka, kvalita, chrápanie, prestávky v dýchaní',
      'Nálada, stres a dlhodobá záťaž',
      'Strava, trávenie, káva, alkohol a fajčenie',
      'Štítna žľaza, kĺby, svaly, koža a prekonané infekcie',
      'U žien: menštruácia, tehotenstvo, prechod',
      'Diagnózy, lieky, doplnky a ochorenia v rodine',
    ],
    getTitle: 'Čo dostanete',
    get: [
      'Možné príčiny vašej únavy zoradené podľa pravdepodobnosti',
      'Čo je dôležité vylúčiť ako prvé',
      'Konkrétny zoznam krvných a ďalších vyšetrení',
      'Všetko písomne, cez WhatsApp, zrozumiteľným jazykom',
    ],
    notTitle: 'Čo to nie je',
    not:
      'Predbežný záver vychádza z vašich odpovedí, bez osobného vyšetrenia. Nie je to diagnóza ani náhrada vášho ošetrujúceho lekára. Pomôže vám však vedieť, čo vyšetriť a prečo.',
    redFlagsTitle: 'Kedy nečakať na dotazník',
    redFlags: [
      'Bolesť alebo tlak na hrudi, dýchavičnosť v pokoji, mdloba',
      'Náhla slabosť ruky alebo nohy, pokrivená tvár, porucha reči',
      'Čierna stolica, krv v stolici alebo zvracanie krvi',
      'Nevysvetliteľný úbytok hmotnosti, dlhodobé horúčky alebo nočné potenie',
      'Myšlienky na sebapoškodenie: Linka dôvery Nezábudka 0800 800 566 (nonstop, bezplatne)',
      'Pri akútnych ťažkostiach volajte 112.',
    ],
    faqTitle: 'Časté otázky',
    faq: [
      {
        q: 'Je dotazník naozaj bezplatný?',
        a: 'Áno. Vyplnenie dotazníka aj predbežný záver so zoznamom odporúčaných vyšetrení sú bezplatné.',
      },
      {
        q: 'Kto číta moje odpovede?',
        a: 'Čítam ich osobne ja, Dr. Erkinbek Džamanbajev. Dotazníky čítam počas pracovných hodín, nie okamžite, preto pri akútnych ťažkostiach volajte 112.',
      },
      {
        q: 'Ako dlho trvá vyplnenie?',
        a: 'Približne 10 – 15 minút. Dotazník má 53 krátkych otázok, na väčšinu odpoviete jedným kliknutím.',
      },
      {
        q: 'Je predbežný záver diagnóza?',
        a: 'Nie. Je to odborný pohľad na vaše odpovede: aké príčiny sú pravdepodobné a čo treba vyšetriť. Diagnózu stanovuje lekár po vyšetreniach.',
      },
      {
        q: 'Už mám veľa vyšetrení. Má to zmysel?',
        a: 'Áno. Často nechýba ďalší test, ale spojenie existujúcich výsledkov so spánkom, liekmi a záťažou do jedného celku.',
      },
      {
        q: 'Ako chránite moje údaje?',
        a: 'Odpovede o zdravotnom stave spracúvam len na prípravu predbežného záveru a len s vaším súhlasom, ktorý dáte v dotazníku. Viac v zásadách ochrany osobných údajov.',
      },
    ],
    finalTitle: 'Začnite tým, že zistíte, čo vašu únavu spôsobuje',
    finalText: '53 otázok, 10 – 15 minút. Predbežný záver dostanete osobne od lekára cez WhatsApp.',
    privacyNote: 'Dotazník sa otvorí v novej karte (Jotform). Údaje spracúvam len s vaším súhlasom.',
    bookLink: { label: 'Prečítajte si ukážku z knihy „Kam mizne energia?“', href: '/kam-mizne-energia' },
  },
  ru: {
    title: 'Хроническая усталость: бесплатная анкета | Др. Джаманбаев',
    description:
      'Постоянная усталость? Заполните бесплатную врачебную анкету. Я лично изучу ответы и пришлю в WhatsApp возможные причины и список обследований.',
    ogTitle: 'Хроническая усталость: откуда она и что обследовать',
    short: 'Усталость',
    eyebrow: 'Бесплатная врачебная оценка усталости',
    h1: 'Хроническая усталость: найдём, откуда она',
    lead:
      'Усталость, которая не проходит ни после сна, ни после отпуска, всегда имеет причину. Иногда одну, чаще несколько сразу. Заполните подробную врачебную анкету, и я лично напишу вам, что может стоять за вашей усталостью и какие обследования имеют смысл.',
    cta: 'Узнать, что стоит за усталостью — бесплатно',
    ctaSecondary: 'Как это работает',
    facts: ['53 коротких вопроса', '10–15 минут', 'Бесплатно', 'Ответ в WhatsApp'],
    recognizeTitle: 'Узнаёте себя?',
    recognize: [
      'Просыпаетесь уставшим, хотя спали достаточно',
      'Отдых и выходные помогают уже не так, как раньше',
      'Днём трудно сосредоточиться, мысли как в тумане',
      'После нагрузки восстанавливаетесь долго, иногда несколько дней',
      'Усталость длится недели и месяцы и мешает работе и семье',
      'Усталость остаётся, хотя вы уже прошли не одно обследование',
    ],
    recognizeNote: 'Если это про вас, усталость не нужно просто терпеть. Её причину стоит искать.',
    causesTitle: 'Усталость — это симптом, а не диагноз',
    causesIntro:
      'За длительной усталостью стоят несколько больших групп причин. Задача врача — понять, какие из них касаются именно вас, и не пропустить ничего важного.',
    causes: [
      { t: 'Кровь и железо', d: 'Анемия, дефицит железа, витамина B12 или фолиевой кислоты.' },
      { t: 'Гормоны и обмен веществ', d: 'Щитовидная железа, диабет и преддиабет, почки, печень.' },
      { t: 'Сон', d: 'Бессонница, апноэ сна, синдром беспокойных ног, сменная работа.' },
      { t: 'Психика и нагрузка', d: 'Хронический стресс, выгорание, тревога, депрессия.' },
      { t: 'После инфекции', d: 'Постковидный синдром и долгое восстановление после других инфекций, ME/CFS.' },
      { t: 'Лекарства и привычки', d: 'Побочные эффекты препаратов, алкоголь, кофеин, питание, малоподвижность.' },
      { t: 'Воспаление и иммунитет', d: 'Воспалительные и аутоиммунные заболевания, целиакия и другие болезни кишечника.' },
    ],
    stepsTitle: 'Как проходит бесплатная оценка',
    steps: [
      {
        t: 'Вы заполняете анкету',
        d: 'Онлайн, на русском языке, 10–15 минут. На большинство вопросов отвечают одним нажатием. Затем пишете мне в WhatsApp, что анкета готова.',
      },
      {
        t: 'Я лично её изучаю',
        d: 'Ответы читаю сам, как врач. Ищу связи между сном, питанием, нагрузкой, лекарствами и симптомами.',
      },
      {
        t: 'Вы получаете предварительное заключение',
        d: 'В WhatsApp я пришлю возможные причины вашей усталости и список обследований, которые стоит пройти.',
      },
    ],
    coversTitle: 'Что выясняет анкета',
    coversIntro: 'Вопросы основаны на международных рекомендациях по обследованию усталости у взрослых.',
    covers: [
      'Тревожные симптомы, при которых нужно обследоваться быстро',
      'Характер усталости: сколько длится, что её усиливает, как она реагирует на нагрузку и отдых',
      'Сон: продолжительность, качество, храп, остановки дыхания',
      'Настроение, стресс и длительная нагрузка',
      'Питание, пищеварение, кофе, алкоголь и курение',
      'Щитовидная железа, суставы, мышцы, кожа и перенесённые инфекции',
      'У женщин: менструации, беременность, менопауза',
      'Диагнозы, лекарства, добавки и болезни в семье',
    ],
    getTitle: 'Что вы получите',
    get: [
      'Возможные причины вашей усталости, по степени вероятности',
      'Что важно исключить в первую очередь',
      'Конкретный список анализов и других обследований',
      'Всё письменно, в WhatsApp, понятным языком',
    ],
    notTitle: 'Чем это не является',
    not:
      'Предварительное заключение основано на ваших ответах, без очного осмотра. Это не диагноз и не замена вашего лечащего врача. Но оно поможет понять, что обследовать и зачем.',
    redFlagsTitle: 'Когда не ждать ответа по анкете',
    redFlags: [
      'Боль или давление в груди, одышка в покое, обморок',
      'Внезапная слабость руки или ноги, перекошенное лицо, нарушение речи',
      'Чёрный стул, кровь в стуле или рвота кровью',
      'Необъяснимая потеря веса, длительная температура или ночная потливость',
      'Мысли о причинении себе вреда: в Словакии Linka dôvery Nezábudka 0800 800 566 (круглосуточно, бесплатно)',
      'При острых состояниях звоните 112.',
    ],
    faqTitle: 'Частые вопросы',
    faq: [
      {
        q: 'Анкета действительно бесплатная?',
        a: 'Да. Заполнение анкеты и предварительное заключение со списком рекомендуемых обследований бесплатны.',
      },
      {
        q: 'Кто читает мои ответы?',
        a: 'Я лично, др. Эркинбек Джаманбаев. Анкеты я читаю в рабочее время, не сразу, поэтому при острых состояниях звоните 112.',
      },
      {
        q: 'Сколько времени займёт заполнение?',
        a: 'Около 10–15 минут. В анкете 53 коротких вопроса, на большинство отвечают одним нажатием.',
      },
      {
        q: 'Предварительное заключение — это диагноз?',
        a: 'Нет. Это врачебный взгляд на ваши ответы: какие причины вероятны и что нужно обследовать. Диагноз ставит врач после обследований.',
      },
      {
        q: 'У меня уже много обследований. Есть ли смысл?',
        a: 'Да. Часто не хватает не нового анализа, а того, чтобы свести имеющиеся результаты вместе со сном, лекарствами и нагрузкой в одну картину.',
      },
      {
        q: 'Как защищены мои данные?',
        a: 'Ответы о здоровье я использую только для подготовки предварительного заключения и только с вашего согласия, которое вы даёте в анкете. Подробнее — в политике конфиденциальности.',
      },
    ],
    finalTitle: 'Начните с того, чтобы понять причину своей усталости',
    finalText: '53 вопроса, 10–15 минут. Предварительное заключение вы получите лично от врача в WhatsApp.',
    privacyNote: 'Анкета откроется в новой вкладке (Jotform). Данные обрабатываются только с вашего согласия.',
  },
};
