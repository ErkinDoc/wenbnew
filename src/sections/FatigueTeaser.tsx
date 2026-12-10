import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, BatteryLow, Clock, ListChecks, MessageCircle } from 'lucide-react';
import { topicPath } from '@/content/slugs';

const TEXT = {
  sk: {
    kicker: 'Chronická únava',
    title: 'Ste stále unavení a neviete prečo?',
    text: 'Vyplňte bezplatný lekársky dotazník. Osobne ho preštudujem a cez WhatsApp vám pošlem možné príčiny vašej únavy a zoznam vyšetrení, ktoré majú zmysel.',
    facts: ['53 krátkych otázok', '10 – 15 minút', 'Odpoveď cez WhatsApp'],
    cta: 'Zistiť príčinu únavy',
  },
  ru: {
    kicker: 'Хроническая усталость',
    title: 'Постоянно устаёте и не понимаете почему?',
    text: 'Заполните бесплатную врачебную анкету. Я лично изучу её и пришлю в WhatsApp возможные причины вашей усталости и список обследований, которые имеют смысл.',
    facts: ['53 коротких вопроса', '10–15 минут', 'Ответ в WhatsApp'],
    cta: 'Узнать причину усталости',
  },
} as const;

const ICONS = [ListChecks, Clock, MessageCircle];

/** Home page block that leads to the fatigue questionnaire page (SK and RU only). */
export function FatigueTeaser() {
  const { i18n } = useTranslation();
  const code = (i18n.language || 'sk').split('-')[0];
  if (code !== 'sk' && code !== 'ru') return null;
  const c = TEXT[code];

  return (
    <section id="unava" aria-labelledby="fatigue-teaser-title" className="w-full bg-white pt-10 pb-4 lg:pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A365D] to-[#2C5282] text-white p-7 sm:p-10 lg:p-12 shadow-xl">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-white/10" aria-hidden />
          <div className="absolute -right-4 -bottom-24 w-72 h-72 rounded-full border border-white/10" aria-hidden />
          <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-[12px] uppercase tracking-wider font-sans font-semibold text-[#8CC5A1] mb-3">
                <BatteryLow className="w-4 h-4" /> {c.kicker}
              </p>
              <h2 id="fatigue-teaser-title" className="text-[26px] sm:text-[34px] leading-tight font-serif font-bold !text-white mb-3">
                {c.title}
              </h2>
              <p className="text-[16px] leading-relaxed text-white/80 font-sans max-w-2xl">{c.text}</p>
            </div>
            <div className="flex flex-col gap-4">
              <ul className="flex flex-wrap gap-2">
                {c.facts.map((f, i) => {
                  const Icon = ICONS[i];
                  return (
                    <li key={f} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-sans">
                      <Icon className="w-3.5 h-3.5 text-[#8CC5A1]" /> {f}
                    </li>
                  );
                })}
              </ul>
              <Link
                to={topicPath('fatigue', code)}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#4A7F5E] hover:bg-[#3F7354] text-white font-semibold text-[16px] shadow-lg transition-all hover:-translate-y-0.5"
              >
                {c.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
