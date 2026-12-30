import { Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function WhatsAppButton() {
  const { t } = useTranslation();

  const href = 'mailto:erkinslovakia@gmail.com';

  return (
    <a
      href={href}
      
      className="fixed bottom-6 right-6 z-50 bg-[#4A7F5E] text-white w-16 h-16 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      aria-label={t('whatsapp.ariaLabel', { defaultValue: 'Write to Dr. Erkin by e-mail' })}
    >
      <Mail className="w-7 h-7" />
      
      
    </a>
  );
}
