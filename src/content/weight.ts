// Weight questionnaire (SK / RU): free first step, opens the Jotform form in a new tab.
// Rules: neutral wording ("hmotnosť / вес"), no promises of results, no prices.
export type WeightLang = 'sk' | 'ru';

/** Jotform questionnaires "Mapa vašej hmotnosti" / "Карта вашего веса". */
export const WEIGHT_FORM_URL: Record<WeightLang, string> = {
  sk: 'https://form.jotform.com/263464068488066',
  ru: 'https://form.jotform.com/263463852274059',
};

/** Labels of the four quick buttons (6D diagnostics, pain, fatigue, weight). */
export const QUICK_LABELS: Record<WeightLang, { sixD: string; pain: string; fatigue: string; weight: string }> = {
  sk: { sixD: '6D diagnostika', pain: 'Bolesť', fatigue: 'Únava', weight: 'Hmotnosť' },
  ru: { sixD: '6D-диагностика', pain: 'Боль', fatigue: 'Усталость', weight: 'Вес' },
};
