import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { homePath, isLang } from '@/i18n';
import { TOPIC_IDS, topicPath, hasTopic } from '@/content/slugs';
import { TOPICS } from '@/content/topics';

export function Footer() {
  const { t, i18n } = useTranslation();
  const code = (i18n.language || 'sk').split('-')[0];
  const home = homePath(isLang(code) ? code : 'sk');

  const quickLinks = [
    { label: t('nav.method'), href: `${home}#method` },
    { label: t('nav.services'), href: `${home}#services` },
    { label: t('nav.global'), href: `${home}#global` },
    { label: t('nav.faq'), href: `${home}#faq` },
    ...TOPIC_IDS.filter((id) => hasTopic(id, isLang(code) ? code : 'sk')).map((id) => {
      const l = isLang(code) ? code : 'sk';
      return { label: TOPICS[id][l]!.short, href: topicPath(id, l) };
    }),
    { label: t('footer.publications'), href: '/publications' },
    { label: t('footer.book'), href: '/kniha' },
  ];

  return (
    <footer id="footer" className="w-full bg-[#1A365D] text-white/80">
      <div className="section-container py-16 lg:py-20">
        <div className="section-inner">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">

            {/* Brand */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-4">
                <h3 className="text-[20px] font-serif font-bold text-white mb-1">
                  Medicine of Coherence
                </h3>
                <p className="text-[12px] text-[#68A07C] font-sans tracking-wider uppercase">
                  Dr. Erkin Dzhamanbaev, PhD, MBA
                </p>
              </div>
              <p className="text-[13px] text-white/60 font-sans leading-relaxed">
                {t('footer.description')}
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="text-white font-semibold text-[14px] font-sans mb-5">
                {t('footer.quickLinks')}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-white/70 hover:text-[#68A07C] transition-colors font-sans"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Specializovane programy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <h4 className="text-white font-semibold text-[14px] font-sans mb-5">
                {t('footer.programs')}
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://rehabilitacia.drerkin.eu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-white/70 hover:text-[#68A07C] transition-colors font-sans flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {t('services.rehab.title')}
                  </a>
                </li>
                <li>
                  <a
                    href="https://chudnutie.drerkin.eu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-white/70 hover:text-[#68A07C] transition-colors font-sans flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {t('services.weight.title')}
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="text-white font-semibold text-[14px] font-sans mb-5">
                {t('footer.contact')}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#68A07C] mt-0.5 flex-shrink-0" />
                  <a
                    href="tel:+421940270511"
                    className="text-[13px] text-white/70 hover:text-[#68A07C] transition-colors font-sans"
                  >
                    +421 940 270 511
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#68A07C] mt-0.5 flex-shrink-0" />
                  <a
                    href="https://wa.me/421940270511"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-white/70 hover:text-[#68A07C] transition-colors font-sans"
                  >
                    WhatsApp: +421 940 270 511
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#68A07C] mt-0.5 flex-shrink-0" />
                  <a
                    href="mailto:erkinslovakia@gmail.com"
                    className="text-[13px] text-white/70 hover:text-[#68A07C] transition-colors font-sans"
                  >
                    erkinslovakia@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#68A07C] mt-0.5 flex-shrink-0" />
                  <span className="text-[13px] text-white/70 font-sans">
                    {t('footer.locationValue')}
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Language & Legal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className="text-white font-semibold text-[14px] font-sans mb-5">
                {t('footer.legal')}
              </h4>
              <ul className="space-y-3 mb-6">
                <li>
                  <a href="/privacy" className="text-[13px] text-white/70 hover:text-[#68A07C] transition-colors font-sans">
                    {t('footer.privacy')}
                  </a>
                </li>
              </ul>

              <div>
                <p className="text-[11px] text-white/40 mb-2 font-sans">{t('footer.language')}</p>
                <LanguageSwitcher variant="dark" />
              </div>
            </motion.div>
          </div>

          {/* Medical Disclaimer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 p-6 rounded-lg border border-white/5 bg-white/[0.02]"
          >
            <p className="text-[12px] leading-relaxed text-white/40 font-sans text-center max-w-4xl mx-auto">
              <span className="text-white/60 font-semibold uppercase tracking-wider block mb-2">
                {t('footer.disclaimerTitle')}
              </span>
              {t('footer.disclaimerText')}
            </p>
          </motion.div>

          {/* Provider identification */}
          <p className="mt-8 text-[12px] leading-relaxed text-white/60 font-sans text-center">
            {t('footer.reception')}
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-white/60 font-sans text-center">
            {t('footer.business')}
          </p>

          {/* Bottom Bar */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-[12px] text-white/70 font-sans">
                {t('footer.copyright')}
              </p>
              <p className="text-[12px] text-white/70 font-sans">
                {t('footer.license')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
