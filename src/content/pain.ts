// Chronic pain questionnaire (SK / RU): free first step, opens the Jotform form in a new tab.
// Rules: no prices, no promises of results, first person ("prečítam", "изучу").
export type PainLang = 'sk' | 'ru';

/** Jotform questionnaires "Mapa vašej bolesti" / "Карта вашей боли". */
export const PAIN_FORM_URL: Record<PainLang, string> = {
  sk: 'https://form.jotform.com/263513846637061',
  ru: 'https://form.jotform.com/263514535101043',
};

export const PAIN_TEXT = {
  sk: {
    kicker: 'Chronická bolesť',
    title: 'Bolesť trvá týždne, mesiace alebo roky?',
    text: 'Chrbát, krk, kĺby, hlava, pálenie a necitlivosť v rukách či chodidlách, bolesť po celom tele alebo po operácii. Vyplňte bezplatný lekársky dotazník – vaše odpovede si osobne prečítam a cez WhatsApp vám pošlem možné príčiny bolesti a zoznam vyšetrení, ktoré majú zmysel.',
    forWhom: 'Pre dospelých, ktorých bolesť trvá dlhšie ako niekoľko týždňov a liečba doteraz nepomohla dostatočne alebo sa nenašla príčina.',
    facts: ['55 otázok', '12 – 15 minút', 'Odpoveď cez WhatsApp'],
    cta: 'Vyplniť dotazník bolesti',
    note: 'Bezplatne · otvorí sa v novej karte',
  },
  ru: {
    kicker: 'Хроническая боль',
    title: 'Боль длится неделями, месяцами или годами?',
    text: 'Спина, шея, суставы, голова, жжение и онемение в кистях или стопах, боль по всему телу или после операции. Заполните бесплатную врачебную анкету — я лично изучу ваши ответы и пришлю в WhatsApp возможные причины боли и список обследований, которые имеют смысл.',
    forWhom: 'Для взрослых, у которых боль длится дольше нескольких недель, а лечение помогло мало или причина так и не найдена.',
    facts: ['55 вопросов', '12–15 минут', 'Ответ в WhatsApp'],
    cta: 'Заполнить анкету о боли',
    note: 'Бесплатно · откроется в новой вкладке',
  },
} as const;
