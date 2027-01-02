import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { COMPLAINT_CHOICE, PAIN_MAIL_EN } from '@/content/complaints';
import { PAIN_FORM_URL } from '@/content/pain';
import { FATIGUE_FORM_URL } from '@/content/fatigue';
import { WhatsAppNotice } from '@/components/WhatsAppNotice';

/** The main complaint decides which free first step opens. English: pain -> e-mail, not 6D. */
export function ComplaintChoice({ lang, id, notice = true }: { lang: 'sk' | 'ru' | 'en'; id?: string; notice?: boolean }) {
  const { t } = useTranslation();
  const c = COMPLAINT_CHOICE[lang];
  const sixD = { ...c.sixD, href: t('contact.form.url') };
  const options = lang === 'en'
    ? [{ ...COMPLAINT_CHOICE.en.pain, href: PAIN_MAIL_EN }, sixD]
    : [
        { ...COMPLAINT_CHOICE[lang].pain, href: PAIN_FORM_URL[lang] },
        { ...COMPLAINT_CHOICE[lang].fatigue, href: FATIGUE_FORM_URL[lang] },
        sixD,
      ];
  return (
    <div id={id} className="my-12 scroll-mt-10 rounded-2xl bg-[#1A365D] text-white p-6 sm:p-8">
      <h2 className="text-[22px] sm:text-[26px] font-serif font-bold mb-2 !text-white">{c.title}</h2>
      <p className="text-[15px] text-white/80 font-sans leading-relaxed mb-6">{c.text}</p>
      <div className={`grid gap-3 ${options.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
        {options.map((o) => (
          <a
            key={o.label}
            href={o.href}
            {...(o.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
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
      {notice && <WhatsAppNotice className="mt-5 text-white" />}
    </div>
  );
}
