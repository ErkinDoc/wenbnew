import { Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const TEXT: Record<string, { title: string; body: string; email: string; phone: string }> = {
  sk: {
    title: 'WhatsApp je dočasne nedostupný.',
    body: 'Napíšte mi e-mail alebo zavolajte. Odpoviem vám osobne.',
    email: 'Napísať e-mail',
    phone: 'Zavolať',
  },
  ru: {
    title: 'WhatsApp временно недоступен.',
    body: 'Напишите мне на e-mail или позвоните. Отвечу лично.',
    email: 'Написать на e-mail',
    phone: 'Позвонить',
  },
  en: {
    title: 'WhatsApp is temporarily unavailable.',
    body: 'Please e-mail or call me. I will reply personally.',
    email: 'Send e-mail',
    phone: 'Call',
  },
};

export function WhatsAppNotice({ className = '' }: { className?: string }) {
  const { i18n } = useTranslation();
  const lang = (i18n.language || 'sk').split('-')[0];
  const t = TEXT[lang] ?? TEXT.sk;

  return (
    <div className={`rounded-xl border border-current/20 p-4 text-left ${className}`}>
      <p className="font-semibold text-[15px] mb-1">{t.title}</p>
      <p className="text-[14px] opacity-80 mb-3">{t.body}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a href="mailto:erkinslovakia@gmail.com" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#4A7F5E] text-white font-semibold text-[14px]">
          <Mail className="w-4 h-4" /> {t.email}
        </a>
        <a href="tel:+421940270511" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border-2 border-current font-semibold text-[14px]">
          <Phone className="w-4 h-4" /> {t.phone}: +421 940 270 511
        </a>
      </div>
    </div>
  );
}
