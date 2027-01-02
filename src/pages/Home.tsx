import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Toaster, toast } from 'sonner';

import { Navigation } from '../sections/Navigation';
import { HeroSection } from '../sections/HeroSection';
import { Conditions } from '../sections/Conditions';
import { FatigueTeaser } from '../sections/FatigueTeaser';
import { PainTeaser } from '../sections/PainTeaser';
import { Method6D } from '../sections/Method6D';
import { GlobalExperience } from '../sections/GlobalExperience';
import { Services } from '../sections/Services';
import { SuccessStories } from '../sections/SuccessStories';
import { TrustAuthority } from '../sections/TrustAuthority';
import { FAQ } from '../sections/FAQ';
import { FinalCTA } from '../sections/FinalCTA';
import { ComplaintChoice } from '../components/ComplaintChoice';
import { COMPLAINT_CHOICE } from '@/content/complaints';
import { Footer } from '../sections/Footer';

import { WhatsAppButton } from '../components/WhatsAppButton';
import { LanguageSuggestion } from '../components/LanguageSuggestion';
import { SeoHead } from '../components/SeoHead';
import { withFormSource } from '@/lib/leadSource';
import { isLang, homePath, type Lang } from '@/i18n';

const TOAST = { title: 'Opening the 6D questionnaire', desc: 'It opens in a new tab.' };

export function Home({ lang }: { lang: Lang }) {
  const { i18n, t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [, force] = useState(0);

  // Keep i18n in sync with the URL (/, /ru, /en)
  useEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang).then(() => force((n) => n + 1));
    }
  }, [lang, i18n]);

  // Old links like /?lang=ru -> /ru
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (isLang(q) && q !== lang) {
      navigate(homePath(q) + location.hash, { replace: true });
    }
  }, [location.search, location.hash, lang, navigate]);

  const choiceLang = lang === 'en' ? null : lang;

  // SK / RU: the first step is the choice of a questionnaire by the main complaint.
  const handleAssessmentClick = () => {
    if (choiceLang) {
      document.getElementById('vyber')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const formLink = t('contact.form.url');
    if (!formLink) return;
    window.open(withFormSource(formLink), '_blank', 'noopener,noreferrer');
    toast.success(TOAST.title, { description: TOAST.desc, duration: 3000 });
  };

  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <SeoHead lang={lang} />
      <LanguageSuggestion lang={lang} />
      <Navigation onAssessmentClick={handleAssessmentClick} ctaLabel={choiceLang ? COMPLAINT_CHOICE[choiceLang].nav : undefined} />

      <main>
        <HeroSection onAssessmentClick={handleAssessmentClick} />
        <FatigueTeaser />
        <PainTeaser />
        <Conditions />
        <Services onAssessmentClick={handleAssessmentClick} />
        <Method6D />
        <GlobalExperience />
        <SuccessStories />
        <TrustAuthority />
        <FAQ />
        {choiceLang ? (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <ComplaintChoice lang={choiceLang} id="vyber" />
          </div>
        ) : (
          <FinalCTA onAssessmentClick={handleAssessmentClick} />
        )}
      </main>

      <Footer />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </div>
  );
}
