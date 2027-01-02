// Texts of the questionnaire blocks on the home page, pain pages and opinion pages.
// English has no pain questionnaire: pain goes to e-mail, never to 6D.
// Price rule: one amount, 50 €, covers the consultation, the written plan
// and the treatment at the first visit; every further visit costs 50 €.
const PRICE_VISITS = {
  sk: 'Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €.',
  ru: 'Лечение на первом визите входит в эти 50 €. Повторный визит стоит 50 €.',
  en: 'Treatment at the first in-person visit is included in the €50. Each further visit costs €50.',
} as const;

export const PAIN_CTA = {
  sk: {
    nav: 'Bezplatný dotazník bolesti',
    title: 'Prvý krok: bezplatný dotazník bolesti',
    text: 'Vyplníte ho online za 12 – 15 minút. Do 48 hodín si ho osobne prečítam a pošlem vám bezplatný predbežný záver.',
    price: 'Ak budete chcieť pokračovať: konzultácia a písomný plán stoja spolu 50 €. Je to jedna platba, nie dve.',
    priceVisits: PRICE_VISITS.sk,
    button: 'Vyplniť dotazník bolesti',
  },
  ru: {
    nav: 'Бесплатная анкета о боли',
    title: 'Первый шаг: бесплатная анкета о боли',
    text: 'Заполняется онлайн за 12–15 минут. В течение 48 часов я лично прочитаю её и пришлю бесплатное предварительное заключение.',
    price: 'Если захотите продолжить: консультация и письменный план стоят вместе 50 €. Это один платёж, а не два.',
    priceVisits: PRICE_VISITS.ru,
    button: 'Заполнить анкету о боли',
  },
  en: {
    nav: 'Write about your pain',
    title: 'First step: write to me about your pain',
    text: 'Tell me where it hurts, how long it has lasted and what has already been tried. I read every e-mail personally and reply within 48 hours with a free preliminary conclusion.',
    price: 'If you want to continue: the consultation and the written plan cost €50 together. It is one payment, not two.',
    priceVisits: PRICE_VISITS.en,
    button: 'Write an e-mail',
  },
} as const;

export const COMPLAINT_CHOICE = {
  sk: {
    nav: 'Vybrať bezplatný dotazník',
    title: 'Čo vás trápi najviac?',
    text: 'Vyberte hlavnú ťažkosť. Otvorí sa bezplatný dotazník, ktorý sa jej týka. Do 48 hodín vám osobne pošlem predbežný záver.',
    pain: { label: 'Bolesť', hint: 'chrbát, krk, kĺby, hlava' },
    fatigue: { label: 'Únava', hint: 'dotazník „Prečo cítim únavu“' },
    sixD: { label: 'Nemám síl a mám viac diagnóz', hint: '6D dotazník' },
    price: 'Dotazník a predbežný záver sú zadarmo. Konzultácia a písomný záver s plánom stoja spolu 50 €. Je to jedna platba, nie dve.',
    priceVisits: PRICE_VISITS.sk,
  },
  ru: {
    nav: 'Выбрать бесплатную анкету',
    title: 'Что беспокоит вас больше всего?',
    text: 'Выберите главную жалобу. Откроется бесплатная анкета именно о ней. В течение 48 часов я лично пришлю предварительное заключение.',
    pain: { label: 'Боль', hint: 'спина, шея, суставы, голова' },
    fatigue: { label: 'Усталость', hint: 'анкета «Почему я устаю»' },
    sixD: { label: 'Нет сил и много диагнозов', hint: '6D-анкета' },
    price: 'Анкета и предварительное заключение бесплатны. Консультация и письменное заключение с планом стоят вместе 50 €. Это один платёж, а не два.',
    priceVisits: PRICE_VISITS.ru,
  },
  en: {
    nav: 'Choose where to start',
    title: 'What troubles you most?',
    text: 'Choose your main complaint. I read everything personally and send a free preliminary conclusion within 48 hours.',
    pain: { label: 'Pain', hint: 'write to me by e-mail' },
    sixD: { label: 'Exhaustion or several diagnoses', hint: '6D questionnaire' },
    price: 'The first step and the preliminary conclusion are free. The consultation and the written conclusion with a plan cost €50 together. It is one payment, not two.',
    priceVisits: PRICE_VISITS.en,
  },
} as const;

/** English pain enquiry by e-mail (no English pain questionnaire yet). */
export const PAIN_MAIL_EN =
  'mailto:erkinslovakia@gmail.com?subject=' + encodeURIComponent('Pain – first step') +
  '&body=' + encodeURIComponent('Where does it hurt?\n\nHow long has it lasted?\n\nWhat has already been tried?\n\n');
