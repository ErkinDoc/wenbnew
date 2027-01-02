import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';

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
import { Footer } from '../sections/Footer';

import { WhatsAppButton } from '../components/WhatsAppButton';
import { LanguageSuggestion } from '../components/LanguageSuggestion';
import { SeoHead } from '../components/SeoHead';
import { ComplaintChoice } from '@/components/ComplaintChoice';
import { CHOICE_ID, scrollToChoice } from '@/lib/choice';
import { isLang, homePath, type Lang } from '@/i18n';

export function Home({ lang }: { lang: Lang }) {
  const { i18n } = useTranslation();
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

  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <SeoHead lang={lang} />
      <LanguageSuggestion lang={lang} />
      <Navigation onAssessmentClick={scrollToChoice} />

      <main>
        <HeroSection onAssessmentClick={scrollToChoice} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ComplaintChoice lang={lang} id={CHOICE_ID} notice={false} />
        </div>
        <PainTeaser />
        <FatigueTeaser />
        <Conditions />
        <Services onAssessmentClick={scrollToChoice} />
        <Method6D />
        <GlobalExperience />
        <SuccessStories />
        <TrustAuthority />
        <FAQ />
        <FinalCTA onAssessmentClick={scrollToChoice} />
      </main>

      <Footer />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </div>
  );
}
