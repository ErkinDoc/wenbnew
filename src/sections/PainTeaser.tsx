import { useTranslation } from 'react-i18next';
import { ArrowRight, Clock, ListChecks, MessageCircle, UserCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PAIN_FORM_URL, PAIN_TEXT } from '@/content/pain';
import { topicPath } from '@/content/slugs';

// Local Slovak pages linked from the homepage.
const LOCAL = [
  { id: 'chiropractic', label: 'Chiropraktik Piešťany' },
  { id: 'acupuncture', label: 'Akupunktúra Piešťany' },
] as const;

const ICONS = [ListChecks, Clock, MessageCircle];

/**
 * Block that leads to the free chronic-pain questionnaire (SK and RU only).
 * `inline` drops the page-width wrapper so it can sit inside an article.
 */
export function PainTeaser({ inline = false }: { inline?: boolean }) {
  const { i18n } = useTranslation();
  const code = (i18n.language || 'sk').split('-')[0];
  if (code !== 'sk' && code !== 'ru') return null;
  const c = PAIN_TEXT[code];

  const card = (
    <div className="relative overflow-hidden rounded-3xl border-2 border-[#1A365D]/15 bg-gradient-to-br from-[#F0F7F4] to-[#EBF4FF] p-7 sm:p-10 lg:p-12 shadow-sm">
      <div className={`relative grid ${inline ? '' : 'lg:grid-cols-[1.4fr_1fr]'} gap-8 items-center`}>
        <div>
          <p className="inline-flex items-center gap-2 text-[12px] uppercase tracking-wider font-sans font-semibold text-[#2F6B47] mb-3">
            <Zap className="w-4 h-4" /> {c.kicker}
          </p>
          <h2 id={inline ? undefined : 'pain-teaser-title'} className="text-[26px] sm:text-[34px] leading-tight font-serif font-bold text-[#1A365D] mb-3">
            {c.title}
          </h2>
          <p className="text-[16px] leading-relaxed text-[#4A5568] font-sans max-w-2xl mb-4">{c.text}</p>
          <p className="flex items-start gap-2 text-[15px] leading-relaxed text-[#1A365D] font-sans max-w-2xl">
            <UserCheck className="w-5 h-5 mt-0.5 shrink-0 text-[#4A7F5E]" aria-hidden />
            {c.forWhom}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <ul className="flex flex-wrap gap-2">
            {c.facts.map((f, i) => {
              const Icon = ICONS[i];
              return (
                <li key={f} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-sans text-[#1A365D] ring-1 ring-[#1A365D]/10">
                  <Icon className="w-3.5 h-3.5 text-[#4A7F5E]" /> {f}
                </li>
              );
            })}
          </ul>
          <a
            href={PAIN_FORM_URL[code]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#1A365D] hover:bg-[#2C5282] !text-white font-semibold text-[16px] shadow-lg transition-all hover:-translate-y-0.5"
          >
            {c.cta} <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-[13px] text-[#4A5568] font-sans text-center">{c.note}</p>
        </div>
      </div>
    </div>
  );

  if (inline) return <div className="my-12">{card}</div>;

  return (
    <section id="bolest" aria-labelledby="pain-teaser-title" className="w-full bg-white pt-6 pb-4 lg:pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {card}
        {code === 'sk' && (
          <div className="mt-6 flex flex-wrap items-center gap-3 font-sans">
            <p className="text-[15px] text-[#4A5568]">Osobne v Banke pri Piešťanoch:</p>
            {LOCAL.map((l) => (
              <Link
                key={l.id}
                to={topicPath(l.id, 'sk')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1A365D]/20 text-[14px] font-semibold text-[#1A365D] hover:bg-[#1A365D] hover:text-white transition-colors"
              >
                {l.label} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
