import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Toaster } from 'sonner';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Droplet,
  FlaskConical,
  Moon,
  Pill,
  ShieldPlus,
  Stethoscope,
  Thermometer,
  UserRound,
  MessageCircle,
  Clock,
  BadgeCheck,
  ListChecks,
} from 'lucide-react';

import { Navigation } from '../sections/Navigation';
import { Footer } from '../sections/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SITE_URL, homePath } from '@/i18n';
import { TOPIC_UI, TOPIC_SOURCES, LAST_REVIEWED } from '@/content/topics';
import { topicPath, topicLangs } from '@/content/slugs';
import { FATIGUE, FATIGUE_FORM_URL, type FatigueLang } from '@/content/fatigue';
import { withFormSource } from '@/lib/leadSource';
import { personNode, businessNode, ref, PERSON_ID, BUSINESS_ID, WEBSITE_ID } from '@/lib/schema';
import PAGE_DATES from '@/content/page-dates.json';

const OG_LOCALE: Record<FatigueLang, string> = { sk: 'sk_SK', ru: 'ru_RU' };
const abs = (p: string) => `${SITE_URL}${p === '/' ? '/' : p}`;
const fmtDate = (iso: string, lang: FatigueLang) =>
  new Intl.DateTimeFormat(lang, {
    day: lang === 'ru' ? '2-digit' : 'numeric',
    month: lang === 'ru' ? '2-digit' : 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
const maxDate = (a: string, b: string) => (a > b ? a : b);

const CAUSE_ICONS = [Droplet, FlaskConical, Moon, Brain, Thermometer, Pill, ShieldPlus];
const STEP_ICONS = [ClipboardList, Stethoscope, MessageCircle];
const FACT_ICONS = [ListChecks, Clock, BadgeCheck, MessageCircle];

export function FatigueLanding({ lang }: { lang: FatigueLang }) {
  const { i18n, t } = useTranslation();
  const [, force] = useState(0);
  const c = FATIGUE[lang];
  const ui = TOPIC_UI[lang];
  const path = topicPath('fatigue', lang);
  const url = abs(path);
  const formUrl = FATIGUE_FORM_URL[lang];
  const dates = (PAGE_DATES as Record<string, { published: string; modified: string }>)[path];
  const reviewed = maxDate(LAST_REVIEWED, dates.modified);
  const image = `${SITE_URL}/og-${lang}.jpg`;

  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang).then(() => force((n) => n + 1));
  }, [lang, i18n]);

  const openForm = () => window.open(withFormSource(formUrl), '_blank', 'noopener,noreferrer');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      personNode(),
      businessNode(),
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: lang,
        datePublished: dates.published,
        dateModified: dates.modified,
        lastReviewed: reviewed,
        reviewedBy: ref(PERSON_ID),
        isPartOf: ref(WEBSITE_ID),
        mainEntity: ref(`${url}#article`),
        about: { '@type': 'MedicalCondition', name: 'Fatigue' },
        audience: { '@type': 'Patient' },
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: c.h1,
        description: c.description,
        image,
        inLanguage: lang,
        datePublished: dates.published,
        dateModified: dates.modified,
        author: ref(PERSON_ID),
        publisher: ref(BUSINESS_ID),
        mainEntityOfPage: ref(`${url}#webpage`),
        citation: TOPIC_SOURCES.fatigue.map((src) => ({ '@type': 'CreativeWork', name: src.title, url: src.url })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.home, item: abs(homePath(lang)) },
          { '@type': 'ListItem', position: 2, name: c.short, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: lang,
        mainEntity: c.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const primaryBtn = (label: string, big = false) => (
    <a
      href={formUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-[#4A7F5E] hover:bg-[#3F7354] text-white font-semibold rounded-xl shadow-lg transition-all hover:-translate-y-0.5 ${
        big ? 'px-8 py-4 text-[16px]' : 'px-6 py-3.5 text-[15px]'
      }`}
    >
      {label} <ArrowRight className="w-4 h-4" />
    </a>
  );

  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <Helmet>
        <html lang={lang} />
        <title>{c.title}</title>
        <meta name="description" content={c.description} />
        <link rel="canonical" href={url} />
        {topicLangs('fatigue').map((l) => (
          <link key={l} rel="alternate" hrefLang={l} href={abs(topicPath('fatigue', l))} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={abs(topicPath('fatigue', 'sk'))} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Medicine of Coherence — Dr. Erkin" />
        <meta property="og:locale" content={OG_LOCALE[lang]} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={c.ogTitle} />
        <meta property="og:description" content={c.description} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="article:published_time" content={dates.published} />
        <meta property="article:modified_time" content={dates.modified} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Navigation onAssessmentClick={openForm} ctaLabel={c.cta} />

      <main>
        {/* ── Hero ── */}
        <section className="relative bg-gradient-to-br from-[#F7F9FC] via-white to-[#E6F0EA] pt-40 pb-14 sm:pt-36 lg:pt-44 lg:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="breadcrumb" className="mb-6 text-[13px] font-sans text-[#5A6577]">
              <ol className="flex items-center gap-1 flex-wrap">
                <li>
                  <Link to={homePath(lang)} className="hover:text-[#1A365D]">{ui.home}</Link>
                </li>
                <li aria-hidden><ChevronRight className="w-3.5 h-3.5" /></li>
                <li aria-current="page" className="text-[#1A365D]">{c.short}</li>
              </ol>
            </nav>

            <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
              <div>
                <p className="inline-flex items-center gap-2 bg-[#1A365D]/5 text-[#1A365D] px-4 py-2 rounded-full text-[12px] font-sans font-semibold tracking-wider uppercase mb-5">
                  <Stethoscope className="w-4 h-4" /> {c.eyebrow}
                </p>
                <h1 className="text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.08] font-serif font-bold text-[#1A365D] mb-5">
                  {c.h1}
                </h1>
                <p className="text-[17px] sm:text-[19px] leading-relaxed text-[#2D3748] font-sans mb-8 max-w-2xl">{c.lead}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  {primaryBtn(c.cta, true)}
                  <a
                    href="#ako"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-[#1A365D] text-[#1A365D] font-semibold text-[16px] hover:bg-[#1A365D] hover:text-white transition-colors"
                  >
                    {c.ctaSecondary}
                  </a>
                </div>
                <p className="mt-4 text-[13px] text-[#5A6577] font-sans">{c.privacyNote}</p>
              </div>

              <div className="rounded-3xl bg-white border border-[#E2E8F0] shadow-xl p-6 sm:p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src="/dr-erkin-420.webp"
                    alt={ui.authorName}
                    width={64}
                    height={64}
                    fetchPriority="high"
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#E6F0EA]"
                  />
                  <div>
                    <p className="text-[16px] font-serif font-bold text-[#1A365D] leading-tight">{ui.authorName}</p>
                    <p className="text-[13px] text-[#4A7F5E] font-sans">Medicine of Coherence</p>
                  </div>
                </div>
                <ul className="grid grid-cols-2 gap-3 mb-6">
                  {c.facts.map((f, i) => {
                    const Icon = FACT_ICONS[i % FACT_ICONS.length];
                    return (
                      <li key={f} className="flex items-center gap-2 rounded-xl bg-[#F7F9FC] px-3 py-3 text-[14px] font-sans font-medium text-[#1A365D]">
                        <Icon className="w-4 h-4 shrink-0 text-[#4A7F5E]" /> {f}
                      </li>
                    );
                  })}
                </ul>
                <ol className="space-y-3">
                  {c.steps.map((s, i) => (
                    <li key={s.t} className="flex gap-3 text-[14px] font-sans text-[#4A5568]">
                      <span className="w-6 h-6 shrink-0 rounded-full bg-[#1A365D] text-white text-[12px] font-bold flex items-center justify-center">{i + 1}</span>
                      <span className="pt-0.5"><strong className="text-[#1A365D]">{s.t}</strong></span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ── Recognize ── */}
        <section className="py-14 lg:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-[28px] sm:text-[36px] font-serif font-bold text-[#1A365D] mb-8 text-center">{c.recognizeTitle}</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {c.recognize.map((r) => (
                <li key={r} className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-[16px] leading-relaxed text-[#2D3748] font-sans">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#68A07C]" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-[17px] text-[#1A365D] font-sans font-medium">{c.recognizeNote}</p>
          </div>
        </section>

        {/* ── Causes ── */}
        <section className="py-14 lg:py-20 bg-[#F7F9FC]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-[28px] sm:text-[36px] font-serif font-bold text-[#1A365D] mb-4">{c.causesTitle}</h2>
              <p className="text-[17px] leading-relaxed text-[#4A5568] font-sans">{c.causesIntro}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {c.causes.map((cause, i) => {
                const Icon = CAUSE_ICONS[i % CAUSE_ICONS.length];
                return (
                  <div key={cause.t} className="rounded-2xl bg-white border border-[#E2E8F0] p-5">
                    <div className="w-11 h-11 rounded-xl bg-[#E6F0EA] text-[#4A7F5E] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[17px] font-serif font-bold text-[#1A365D] mb-1">{cause.t}</h3>
                    <p className="text-[15px] leading-relaxed text-[#4A5568] font-sans">{cause.d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="ako" className="py-14 lg:py-20 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-[28px] sm:text-[36px] font-serif font-bold text-[#1A365D] mb-10 text-center">{c.stepsTitle}</h2>
            <ol className="grid md:grid-cols-3 gap-6">
              {c.steps.map((s, i) => {
                const Icon = STEP_ICONS[i % STEP_ICONS.length];
                return (
                  <li key={s.t} className="relative rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                    <span className="absolute -top-4 left-6 w-9 h-9 rounded-full bg-[#1A365D] text-white font-bold flex items-center justify-center">{i + 1}</span>
                    <Icon className="w-7 h-7 text-[#4A7F5E] mt-3 mb-3" />
                    <h3 className="text-[19px] font-serif font-bold text-[#1A365D] mb-2">{s.t}</h3>
                    <p className="text-[15px] leading-relaxed text-[#4A5568] font-sans">{s.d}</p>
                  </li>
                );
              })}
            </ol>
            <div className="mt-10 text-center">{primaryBtn(c.cta, true)}</div>
          </div>
        </section>

        {/* ── What it covers / what you get ── */}
        <section className="py-14 lg:py-20 bg-[#1A365D] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-[26px] sm:text-[32px] font-serif font-bold !text-white mb-3">{c.coversTitle}</h2>
              <p className="text-[16px] text-white/75 font-sans mb-6">{c.coversIntro}</p>
              <ul className="space-y-3">
                {c.covers.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-white/90 font-sans">
                    <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#8CC5A1]" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8">
              <h2 className="text-[26px] sm:text-[32px] font-serif font-bold !text-white mb-5">{c.getTitle}</h2>
              <ul className="space-y-3 mb-8">
                {c.get.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-white/90 font-sans">
                    <ArrowRight className="w-5 h-5 mt-0.5 shrink-0 text-[#8CC5A1]" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <h3 className="text-[18px] font-serif font-bold !text-white mb-2">{c.notTitle}</h3>
              <p className="text-[14px] leading-relaxed text-white/70 font-sans">{c.not}</p>
            </div>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          {/* ── Red flags ── */}
          <aside className="mb-14 rounded-2xl border border-amber-300 bg-amber-50 p-6">
            <h2 className="flex items-center gap-2 text-[20px] font-serif font-bold text-amber-900 mb-3">
              <AlertTriangle className="w-5 h-5" /> {c.redFlagsTitle}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-amber-900 font-sans">
              {c.redFlags.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </aside>

          {/* ── FAQ ── */}
          <section className="mb-14">
            <h2 className="text-[26px] sm:text-[30px] font-serif font-bold text-[#1A365D] mb-4">{c.faqTitle}</h2>
            <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {c.faq.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="cursor-pointer list-none flex justify-between gap-4 text-[17px] font-semibold text-[#1A365D] font-sans">
                    {f.q}
                    <ChevronRight className="w-5 h-5 shrink-0 transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#4A5568] font-sans">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-4 text-[14px] font-sans">
              <Link to="/privacy" className="text-[#3F7354] underline underline-offset-2 hover:text-[#1A365D]">
                {lang === 'sk' ? 'Zásady ochrany osobných údajov' : 'Политика конфиденциальности'}
              </Link>
            </p>
          </section>

          {/* ── Final CTA ── */}
          <section className="mb-14 rounded-3xl bg-gradient-to-br from-[#1A365D] to-[#2C5282] text-white p-8 sm:p-10 text-center shadow-xl">
            <h2 className="text-[24px] sm:text-[30px] font-serif font-bold !text-white mb-3">{c.finalTitle}</h2>
            <p className="text-[16px] text-white/80 font-sans mb-7 max-w-xl mx-auto">{c.finalText}</p>
            {primaryBtn(c.cta, true)}
          </section>

          {/* ── Author ── */}
          <section className="mb-12 flex gap-4 rounded-2xl bg-[#F7F9FC] border border-[#E2E8F0] p-6">
            <img
              src="/dr-erkin.webp"
              alt={ui.authorName}
              width={72}
              height={72}
              loading="lazy"
              className="w-[72px] h-[72px] rounded-full object-cover shrink-0"
            />
            <div>
              <p className="flex items-center gap-1.5 text-[12px] uppercase tracking-wider text-[#3F7354] font-sans font-medium mb-1">
                <UserRound className="w-3.5 h-3.5" /> {ui.author}
              </p>
              <p className="text-[17px] font-serif font-bold text-[#1A365D] mb-1">{ui.authorName}</p>
              <p className="text-[14px] leading-relaxed text-[#4A5568] font-sans">{ui.authorBio}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2">
                <Link to="/publications" className="inline-flex items-center gap-1 text-[14px] font-medium text-[#3F7354] hover:text-[#1A365D] font-sans underline underline-offset-2">
                  {ui.books} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {c.bookLink && (
                  <a href={c.bookLink.href} className="inline-flex items-center gap-1 text-[14px] font-medium text-[#3F7354] hover:text-[#1A365D] font-sans underline underline-offset-2">
                    <BookOpen className="w-3.5 h-3.5" /> {c.bookLink.label}
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* ── Sources ── */}
          <section className="mb-8">
            <h2 className="text-[18px] font-serif font-bold text-[#1A365D] mb-2">{ui.sources}</h2>
            <ul className="list-disc pl-5 space-y-1 text-[14px] text-[#4A5568] font-sans">
              {TOPIC_SOURCES.fatigue.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#1A365D]">{src.title}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-[#5A6577] font-sans">
              {ui.authorName} · {ui.reviewed}: <time dateTime={reviewed}>{fmtDate(reviewed, lang)}</time>
            </p>
          </section>

          <p className="text-[13px] text-[#5A6577] font-sans leading-relaxed">{t('footer.disclaimerText')}</p>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </div>
  );
}
