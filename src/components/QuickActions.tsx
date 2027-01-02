import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Activity, BatteryLow, Scale, Zap } from 'lucide-react';
import { topicPath } from '@/content/slugs';
import { isPainPath } from '@/content/routing';
import { QUICK_LABELS, WEIGHT_FORM_URL } from '@/content/weight';
import { PAIN_FORM_URL } from '@/content/pain';

const PILL =
  'flex-auto sm:flex-none inline-flex items-center justify-center gap-1.5 min-w-0 rounded-full px-2 sm:px-3 py-2 text-[12px] sm:text-[14px] font-sans font-semibold leading-none whitespace-nowrap shadow-sm transition-colors';

/**
 * Always-visible buttons (SK and RU only): 6D diagnostics, pain, fatigue, weight.
 * Pain pages do not show the 6D button.
 * On phones they share one row (widths follow the labels), so the header height does not change.
 * Sits in the fixed header, so it shows on every page, on phone and desktop.
 */
export function QuickActions() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const code = (i18n.language || 'sk').split('-')[0];
  if (code !== 'sk' && code !== 'ru') return null;
  const labels = QUICK_LABELS[code];
  const sixDUrl = t('contact.form.url');
  const fatiguePath = topicPath('fatigue', code);

  return (
    <div className="mt-3 flex gap-1.5 sm:justify-center sm:gap-3" role="navigation" aria-label="quick actions">
      {!isPainPath(pathname) && <a
        href={sixDUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${PILL} bg-[#1A365D] text-white hover:bg-[#2C5282]`}
      >
        <Activity className="hidden sm:block w-4 h-4 shrink-0" aria-hidden />
        {labels.sixD}
      </a>}
      <a
        href={PAIN_FORM_URL[code]}
        target="_blank"
        rel="noopener noreferrer"
        className={`${PILL} bg-[#EBF4FF] text-[#1A365D] ring-1 ring-[#1A365D]/30 hover:bg-[#1A365D] hover:text-white`}
      >
        <Zap className="hidden sm:block w-4 h-4 shrink-0" aria-hidden />
        {labels.pain}
      </a>
      <a
        href={fatiguePath}
        onClick={(e) => {
          e.preventDefault();
          navigate(fatiguePath);
        }}
        className={`${PILL} bg-[#4A7F5E] text-white hover:bg-[#3F7354]`}
      >
        <BatteryLow className="hidden sm:block w-4 h-4 shrink-0" aria-hidden />
        {labels.fatigue}
      </a>
      <a
        href={WEIGHT_FORM_URL[code]}
        target="_blank"
        rel="noopener noreferrer"
        className={`${PILL} bg-[#E6F0EA] text-[#2F6B47] ring-1 ring-[#4A7F5E]/40 hover:bg-[#4A7F5E] hover:text-white`}
      >
        <Scale className="hidden sm:block w-4 h-4 shrink-0" aria-hidden />
        {labels.weight}
      </a>
    </div>
  );
}
