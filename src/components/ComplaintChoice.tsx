import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { COMPLAINT_CHOICE } from '@/content/complaints';
import { PAIN_FORM_URL } from '@/content/pain';
import { FATIGUE_FORM_URL } from '@/content/fatigue';
import { WhatsAppNotice } from '@/components/WhatsAppNotice';

/** Third opinion: the main complaint decides which free questionnaire opens (SK / RU). */
export function ComplaintChoice({ lang, id }: { lang: 'sk' | 'ru'; id?: string }) {
  const { t } = useTranslation();
  const c = COMPLAINT_CHOICE[lang];
  const options = [
    { ...c.pain, href: PAIN_FORM_URL[lang] },
    { ...c.fatigue, href: FATIGUE_FORM_URL[lang] },
    { ...c.sixD, href: t('contact.form.url') },
  ];
  return (
    <div id={id} className="my-12 scroll-mt-40 rounded-2xl bg-[#1A365D] text-white p-6 sm:p-8">
      <h2 className="text-[22px] sm:text-[26px] font-serif font-bold mb-2 !text-white">{c.title}</h2>
      <p className="text-[15px] text-white/80 font-sans leading-relaxed mb-6">{c.text}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((o) => (
          <a
            key={o.label}
            href={o.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between gap-2 px-5 py-4 bg-[#4A7F5E] hover:bg-[#3F7354] rounded-xl transition-colors"
          >
            <span className="font-semibold text-[16px] leading-snug">{o.label}</span>
            <span className="flex items-center justify-between gap-2 text-[13px] text-white/85">
              {o.hint} <ArrowRight className="w-4 h-4 shrink-0" />
            </span>
          </a>
        ))}
      </div>
      <p className="mt-5 text-[15px] text-white font-sans leading-relaxed">{c.price}</p>
      <p className="mt-2 text-[15px] text-white font-sans leading-relaxed">{c.priceVisits}</p>
      <WhatsAppNotice className="mt-5 text-white" />
    </div>
  );
}
