import { motion } from 'framer-motion';
import { Shield, Clock, Users, Globe, Award, BatteryLow, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isLang } from '@/i18n';
import { topicPath } from '@/content/slugs';
import { FATIGUE_HERO } from '@/content/fatigue';
import { PAIN_FORM_URL } from '@/content/pain';
import { complaintOptions } from '@/content/complaints';
import { WhatsAppNotice } from '@/components/WhatsAppNotice';
import { useTranslation } from 'react-i18next';

// 1. Обязательный интерфейс для TypeScript, чтобы Vercel не ругался
interface HeroSectionProps {
  onAssessmentClick: () => void;
}

export function HeroSection({ onAssessmentClick }: HeroSectionProps) {
  const { t, i18n } = useTranslation();
  const code = (i18n.language || 'sk').split('-')[0];
  const fatigue = code === 'sk' || code === 'ru' ? FATIGUE_HERO[code] : null;
  
  // Slovak first screen leads with back/joint pain and the pain questionnaire.
  // Russian offers the choice by main complaint; English keeps its only (6D) questionnaire.
  const painFirst = code === 'sk';
  const steps = painFirst ? (t('hero.steps', { returnObjects: true }) as { t: string; d: string }[]) : [];

  const trustBadges = [
    { icon: Shield, label: t('hero.badge1') },
    { icon: Clock, label: t('hero.badge2') },
    { icon: Users, label: t('hero.badge3') },
    { icon: Globe, label: t('hero.badge4') },
  ];

  return (
    <section id="hero" className="relative w-full lg:min-h-screen bg-gradient-to-br from-[#F7F9FC] via-white to-[#E6F0EA] overflow-hidden pt-36 sm:pt-32">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-20 right-20 w-96 h-96 border border-[#1A365D] rounded-full" />
        <div className="absolute bottom-40 left-10 w-64 h-64 border border-[#68A07C] rounded-full" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:min-h-[calc(100vh-96px)] flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full py-8 lg:py-0">
            
            {/* Left column - Text content */}
            <motion.div
              className="space-y-8"
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div>
                {fatigue && !painFirst && isLang(code) && (
                  <Link
                    to={topicPath('fatigue', code)}
                    className="group inline-flex items-center gap-2 mb-4 mr-2 pl-2 pr-4 py-1.5 rounded-full bg-[#4A7F5E] text-white text-[13px] font-sans font-semibold shadow-md hover:bg-[#3F7354] transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20">
                      <BatteryLow className="w-3.5 h-3.5" />
                    </span>
                    {fatigue}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
                <motion.div
                  className="inline-flex items-center gap-2 bg-[#1A365D]/5 text-[#1A365D]
                             px-4 py-2 rounded-full text-[12px] font-sans font-medium tracking-wider uppercase mb-4"
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Award className="w-4 h-4" />
                  {t('hero.credentials')}
                </motion.div>
                
                <h1 className="font-serif font-bold text-[#1A365D]">
                  <span className="block text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] mb-3">
                    {t('hero.title')}
                  </span><span className="sr-only"> — </span>
                  <span className="block text-[16px] lg:text-[18px] text-[#68A07C] font-sans font-semibold leading-snug">
                    {t('hero.specialty')}
                  </span>
                </h1>
              </div>

              <div>
                <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] font-serif font-semibold text-[#1A365D] leading-[1.2] mb-4">
                  {t('hero.headline')}
                </h2>
                
                <p className="text-[15px] lg:text-[16px] leading-[1.8] text-[#4A5568] max-w-xl font-sans">
                  {t('hero.subheadline')}
                </p>
              </div>
              
              {painFirst ? (
                <div className="space-y-6">
                  <a
                    href={PAIN_FORM_URL.sk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#4A7F5E] text-white px-8 py-4 rounded-xl font-bold text-[15px] inline-flex items-center justify-center gap-2 shadow-lg hover:bg-[#3F7354] transition-colors"
                  >
                    {t('hero.ctaPain')}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <ol className="grid gap-3 sm:grid-cols-3 max-w-[640px]">
                    {steps.map((step, i) => (
                      <li key={step.t} className="flex sm:block gap-3 rounded-xl border border-[#E2E8F0] bg-white/80 p-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 shrink-0 rounded-full bg-[#1A365D] text-white text-[13px] font-sans font-bold sm:mb-2">{i + 1}</span>
                        <span className="block">
                          <span className="block text-[14px] font-sans font-semibold text-[#1A365D] leading-snug">{step.t}</span>
                          <span className="block text-[13px] font-sans text-[#4A5568] leading-snug mt-0.5">{step.d}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="text-[14px] text-[#4A5568] font-sans">
                    {t('hero.alt6dText')}{' '}
                    <button type="button" onClick={onAssessmentClick} className="font-semibold text-[#3F7354] underline underline-offset-2 hover:text-[#1A365D] cursor-pointer">
                      {t('hero.alt6dLink')}
                    </button>
                  </p>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-4 lg:gap-6">
                {trustBadges.map((badge, index) => (
                  <motion.div
                    key={badge.label}
                    className="flex items-center gap-2 text-[#4A5568]"
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <badge.icon className="w-4 h-4 text-[#68A07C]" />
                    <span className="text-[13px] font-sans font-medium">{badge.label}</span>
                  </motion.div>
                ))}
              </div>
              
              {code === 'ru' && (
              <div className="grid gap-3 sm:grid-cols-3 max-w-[640px]">
                {complaintOptions('ru').map((o) => (
                  <a key={o.label} href={o.href} target="_blank" rel="noopener noreferrer" className="flex flex-col justify-between gap-1 rounded-xl bg-[#4A7F5E] hover:bg-[#3F7354] text-white px-5 py-4 shadow-lg transition-colors">
                    <span className="font-bold text-[15px] leading-snug">{o.label}</span>
                    <span className="text-[13px] text-white/85">{o.hint}</span>
                  </a>
                ))}
              </div>
              )}
              {code === 'en' && (
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  onClick={onAssessmentClick}
                  className="bg-[#4A7F5E] text-white px-8 py-4 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:bg-[#5a8c6b] transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t('hero.ctaAssessment')}
                </motion.button>
              </div>
              )}
              <WhatsAppNotice className="max-w-[560px] text-[#1A365D]" />
              <p className="text-[13px] text-[#718096] font-sans -mt-4">
                {t('hero.ctaNote')}
              </p>
            </motion.div>
            
            {/* Right column - Professional Portrait */}
            <motion.div
              className="flex justify-center lg:justify-end"
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            >
              <div className="relative">
                <div className="absolute -inset-4 border-2 border-[#68A07C]/30 rounded-2xl" />
                <div className="absolute -inset-8 border border-[#1A365D]/10 rounded-3xl" />
                
                <div className="relative w-[280px] h-[360px] sm:w-[360px] sm:h-[480px] lg:w-[420px] lg:h-[560px]
                                rounded-xl overflow-hidden border border-[#E2E8F0] bg-gray-200">
                  <img
                    src="/dr-erkin.webp"
                    srcSet="/dr-erkin-420.webp 420w, /dr-erkin.webp 638w"
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 360px, 280px"
                    width={420}
                    height={560}
                    fetchPriority="high"
                    alt={t('hero.title')}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 border border-[#E2E8F0]">
                    <div className="flex items-center justify-center gap-3">
                      <span className="px-3 py-1 bg-[#1A365D] text-white text-[11px] font-bold rounded ">Dr.</span>
                      <span className="px-3 py-1 bg-[#4A7F5E] text-white text-[11px] font-bold rounded ">PhD</span>
                      <span className="px-3 py-1 bg-[#C9A227] text-[#1A365D] text-[11px] font-bold rounded uppercase">MBA</span>
                    </div>
                  </div>
                </div>

                <motion.div
                  className="relative mt-8 mx-auto w-fit md:absolute md:-bottom-6 md:-right-6 bg-[#1A365D] rounded-xl shadow-xl p-4"
                  initial={false}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-[#68A07C]" />
                    <div>
                      <p className="text-[24px] font-serif font-bold text-white leading-none">30+</p>
                      <p className="text-[11px] text-white/70 font-sans uppercase tracking-tighter">{t('hero.yearsLabel')}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
