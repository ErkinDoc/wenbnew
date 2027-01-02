import { PAIN_FORM_URL } from './pain';
import { FATIGUE_FORM_URL } from './fatigue';

// Texts of the questionnaire blocks on pain pages and on the homepage and the second / third opinion pages (SK / RU).
// Price rule: one amount, 50 €, covers the consultation, the written plan
// and the treatment at the first visit; every further visit costs 50 €.
/** Further-visit price without the in-person treatment note (homepage, second opinion). */
export const PRICE_NEXT_VISIT = {
  sk: 'Ďalšia návšteva stojí 50 €.',
  ru: 'Повторный визит стоит 50 €.',
} as const;

const PRICE_VISITS = {
  sk: 'Ošetrenie pri prvej návšteve je zahrnuté v cene 50 €. Ďalšia návšteva stojí 50 €.',
  ru: 'Лечение на первом визите входит в эти 50 €. Повторный визит стоит 50 €.',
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
} as const;

/** English pain page: no English pain questionnaire yet, so the first step is a message or a call. */
export const PAIN_CONTACT_EN = {
  title: 'First step: write or call',
  text: 'Tell me in two sentences where it hurts and how long it has lasted. I will reply personally and tell you which records to prepare.',
  price: 'If you decide to continue, the consultation and written plan cost €50 together. It is one payment, not two.',
  priceVisits: 'Each further visit costs €50.',
} as const;

const SIX_D_FORM_URL = {
  sk: 'https://form.jotform.com/263442095744057',
  ru: 'https://form.jotform.com/263441604215045',
} as const;

/** The three questionnaires a visitor can choose from, by main complaint. */
export const complaintOptions = (lang: 'sk' | 'ru') => {
  const c = COMPLAINT_CHOICE[lang];
  return [
    { ...c.pain, href: PAIN_FORM_URL[lang] },
    { ...c.fatigue, href: FATIGUE_FORM_URL[lang] },
    { ...c.sixD, href: SIX_D_FORM_URL[lang] },
  ];
};
