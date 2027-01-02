import { ABOUT_PHOTOS } from '@/content/aboutPhotos';
import { useEffect, useState } from 'react';
import { PainTeaser } from '@/sections/PainTeaser';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Toaster } from 'sonner';
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronRight, UserRound } from 'lucide-react';

import { Navigation } from '../sections/Navigation';
import { Footer } from '../sections/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SITE_URL, homePath, type Lang } from '@/i18n';
import { TOPICS, TOPIC_UI, TOPIC_SOURCES, LAST_REVIEWED } from '@/content/topics';
import { topicPath, topicLangs, hasTopic, type TopicId } from '@/content/slugs';
import { WhatsAppNotice } from '@/components/WhatsAppNotice';
import { personNode, businessNode, ref, PERSON_ID, BUSINESS_ID, WEBSITE_ID } from '@/lib/schema';
import { isPainTopic, isComplaintChoice } from '@/content/routing';
import { PAIN_CTA, PAIN_CONTACT_EN, COMPLAINT_CHOICE } from '@/content/complaints';
import { PAIN_FORM_URL } from '@/content/pain';
import { ComplaintChoice } from '@/components/ComplaintChoice';
import { withFormSource } from '@/lib/leadSource';
import PAGE_DATES from '@/content/page-dates.json';

const OG_LOCALE: Record<Lang, string> = { sk: 'sk_SK', ru: 'ru_RU', en: 'en_GB' };
const abs = (p: string) => `${SITE_URL}${p === '/' ? '/' : p}`;
const DATE_LOCALE: Record<Lang, string> = { sk: 'sk', ru: 'ru', en: 'en-GB' };
const DATE_STYLE: Record<Lang, Intl.DateTimeFormatOptions> = {
  sk: { day: 'numeric', month: 'numeric', year: 'numeric' },
  ru: { day: '2-digit', month: '2-digit', year: 'numeric' },
  en: { day: 'numeric', month: 'short', year: 'numeric' },
};
const fmtDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(DATE_LOCALE[lang], { ...DATE_STYLE[lang], timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
const maxDate = (a: string, b: string) => (a > b ? a : b);

export function TopicPage({ id, lang }: { id: TopicId; lang: Lang }) {
  const { i18n, t } = useTranslation();
  const [, force] = useState(0);
  const c = TOPICS[id][lang]!;
  const ui = TOPIC_UI[lang];
  const path = topicPath(id, lang);
  const url = abs(path);
  const dates = (PAGE_DATES as Record<string, { published: string; modified: string }>)[path];
  // A page published after the global review date was reviewed when it was written.
  const reviewed = maxDate(LAST_REVIEWED, dates.published);
  const image = `${SITE_URL}/og-${lang}.jpg`;
  // Pain pages (SK/RU) lead only to the pain questionnaire; third opinion lets the visitor choose.
  const painLang = lang !== 'en' && isPainTopic(id, lang) ? lang : null;
  const choiceLang = lang !== 'en' && isComplaintChoice(id, lang) ? lang : null;
  const contactOnly = id === 'back-pain' && lang === 'en';
  const formUrl = painLang ? PAIN_FORM_URL[painLang] : t('contact.form.url');
  const ctaText = painLang
    ? { title: PAIN_CTA[painLang].title, text: PAIN_CTA[painLang].text, price: PAIN_CTA[painLang].price, priceVisits: PAIN_CTA[painLang].priceVisits, button: PAIN_CTA[painLang].button }
    : contactOnly
    ? { ...PAIN_CONTACT_EN, button: '' }
    : { title: ui.ctaTitle, text: ui.ctaText, price: '', priceVisits: '', button: ui.ctaForm };
  const navLabel = painLang ? PAIN_CTA[painLang].nav : choiceLang ? COMPLAINT_CHOICE[choiceLang].nav : contactOnly ? PAIN_CONTACT_EN.title : undefined;

  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang).then(() => force((n) => n + 1));
  }, [lang, i18n]);

  const openForm = () => {
    if (choiceLang || contactOnly) {
      document.getElementById('vyber')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (formUrl) window.open(withFormSource(formUrl), '_blank', 'noopener,noreferrer');
  };

  // The page about the doctor describes a person, not a medical topic.
  const isAbout = id === 'about';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      personNode(),
      businessNode(),
      isAbout ? {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: lang,
        dateCreated: dates.published,
        dateModified: dates.modified,
        isPartOf: ref(WEBSITE_ID),
        mainEntity: ref(PERSON_ID),
      } : {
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
        ...(c.condition ? { about: { '@type': 'MedicalCondition', name: c.condition } } : {}),
      },
      ...(isAbout ? [] : [{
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
        citation: TOPIC_SOURCES[id].map((src) => ({ '@type': 'CreativeWork', name: src.title, url: src.url })),
      }]),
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

  const cta = choiceLang ? <ComplaintChoice lang={choiceLang} treatmentNote={id === 'third-opinion'} /> : (
    <div id={contactOnly ? 'vyber' : undefined} className="my-12 scroll-mt-40 rounded-2xl bg-[#1A365D] text-white p-6 sm:p-8">
      <h2 className="text-[22px] sm:text-[26px] font-serif font-bold mb-2 !text-white">{ctaText.title}</h2>
      <p className="text-[15px] text-white/80 font-sans leading-relaxed mb-6">{ctaText.text}</p>
      {ctaText.price && <p className="text-[15px] text-white font-sans leading-relaxed -mt-3 mb-2">{ctaText.price}</p>}
      {ctaText.priceVisits && <p className="text-[15px] text-white font-sans leading-relaxed mb-6">{ctaText.priceVisits}</p>}
      {!contactOnly && <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4A7F5E] hover:bg-[#3F7354] rounded-xl font-semibold text-[15px] transition-colors"
        >
          {ctaText.button} <ArrowRight className="w-4 h-4" />
        </a>
      </div>}
      <WhatsAppNotice className="mt-5 text-white" />
    </div>
  );

  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <Helmet>
        <html lang={lang} />
        <title>{c.title}</title>
        <meta name="description" content={c.description} />
        <link rel="canonical" href={url} />
        {topicLangs(id).map((l) => (
          <link key={l} rel="alternate" hrefLang={l} href={abs(topicPath(id, l))} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={abs(topicPath(id, 'sk'))} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Medicine of Coherence — Dr. Erkin" />
        <meta property="og:locale" content={OG_LOCALE[lang]} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={c.h1} />
        <meta property="og:description" content={c.description} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="article:published_time" content={dates.published} />
        <meta property="article:modified_time" content={dates.modified} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Navigation onAssessmentClick={openForm} ctaLabel={navLabel} />

      <main className="pt-40 sm:pt-36 pb-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav aria-label="breadcrumb" className="mb-6 text-[13px] font-sans text-[#5A6577]">
            <ol className="flex items-center gap-1 flex-wrap">
              <li>
                <Link to={homePath(lang)} className="hover:text-[#1A365D]">{ui.home}</Link>
              </li>
              <li aria-hidden><ChevronRight className="w-3.5 h-3.5" /></li>
              <li aria-current="page" className="text-[#1A365D]">{c.short}</li>
            </ol>
          </nav>

          <h1 className="text-[32px] sm:text-[42px] leading-tight font-serif font-bold text-[#1A365D] mb-5">{c.h1}</h1>
          <p className="text-[18px] sm:text-[20px] leading-relaxed text-[#2D3748] font-sans mb-4">{c.lead}</p>
          <p className="text-[13px] text-[#5A6577] font-sans mb-10">
            {ui.authorName} · {ui.reviewed}: <time dateTime={reviewed}>{fmtDate(reviewed, lang)}</time>
            {dates.modified !== reviewed && (
              <> · {ui.updated}: <time dateTime={dates.modified}>{fmtDate(dates.modified, lang)}</time></>
            )}
          </p>

          {isAbout && (
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-10">
              {ABOUT_PHOTOS.map((ph) => (
                <img key={ph.src} src={ph.src} alt={ph.alt[lang]} width={640} height={640} className="w-full aspect-square object-cover rounded-xl border border-[#E2E8F0]" />
              ))}
            </div>
          )}

          {c.sections.map((s, i) => (
            <section key={s.h} className="mb-10">
              <h2 className="text-[24px] sm:text-[28px] font-serif font-bold text-[#1A365D] mb-4">{s.h}</h2>
              {s.p?.map((p) => (
                <p key={p.slice(0, 24)} className="text-[16px] leading-relaxed text-[#4A5568] font-sans mb-4">{p}</p>
              ))}
              {s.list && (
                <ul className="space-y-3">
                  {s.list.map((li) => (
                    <li key={li} className="flex gap-3 text-[16px] leading-relaxed text-[#4A5568] font-sans">
                      <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#68A07C]" />
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}
              {i === (isAbout ? 2 : 1) && (painLang ? <PainTeaser inline /> : choiceLang ? <ComplaintChoice lang={choiceLang} id="vyber" treatmentNote={id === 'third-opinion'} /> : cta)}
            </section>
          ))}

          {c.redFlags.length > 0 && <aside className="mb-12 rounded-2xl border border-amber-300 bg-amber-50 p-6">
            <h2 className="flex items-center gap-2 text-[20px] font-serif font-bold text-amber-900 mb-3">
              <AlertTriangle className="w-5 h-5" /> {c.redFlagsTitle}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-amber-900 font-sans">
              {c.redFlags.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </aside>}

          <section className="mb-12">
            <h2 className="text-[24px] sm:text-[28px] font-serif font-bold text-[#1A365D] mb-4">{ui.faq}</h2>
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
          </section>

          {id !== 'diagnostics' && !isAbout && !contactOnly && cta}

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
              <Link to="/publications" className="inline-flex items-center gap-1 mt-2 text-[14px] font-medium text-[#3F7354] hover:text-[#1A365D] font-sans underline underline-offset-2">
                {ui.books} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {!isAbout && (
                <Link to={topicPath('about', lang)} className="inline-flex items-center gap-1 mt-2 ml-4 text-[14px] font-medium text-[#3F7354] hover:text-[#1A365D] font-sans underline underline-offset-2">
                  {ui.about} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </section>

          <nav className="mb-10">
            <h2 className="text-[20px] font-serif font-bold text-[#1A365D] mb-3">{ui.related}</h2>
            <ul className="flex flex-wrap gap-3">
              {c.related.filter((r) => hasTopic(r, lang) && !((painLang || contactOnly) && r === 'diagnostics')).map((r) => (
                <li key={r}>
                  <Link
                    to={topicPath(r, lang)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1A365D]/20 text-[14px] text-[#1A365D] hover:bg-[#1A365D] hover:text-white transition-colors font-sans"
                  >
                    {TOPICS[r][lang]!.short} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {TOPIC_SOURCES[id].length > 0 && <section className="mb-8">
            <h2 className="text-[18px] font-serif font-bold text-[#1A365D] mb-2">{ui.sources}</h2>
            <ul className="list-disc pl-5 space-y-1 text-[14px] text-[#4A5568] font-sans">
              {TOPIC_SOURCES[id].map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#1A365D]">{src.title}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-[#5A6577] font-sans">
              {ui.reviewed}: {fmtDate(reviewed, lang)} · {ui.nextReview}
            </p>
          </section>}

          <p className="text-[13px] text-[#5A6577] font-sans leading-relaxed">{t('footer.disclaimerText')}</p>
        </article>
      </main>

      <Footer />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </div>
  );
}
