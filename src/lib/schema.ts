// schema.org entities shared by every page (JSON-LD @graph nodes).
// One Person (the doctor) + one MedicalBusiness (the practice), linked by @id,
// so search engines and AI assistants resolve them as the same two entities on all pages.
import { SITE_URL } from '@/i18n';
import { WHATSAPP_NUMBER } from '@/lib/contact';
import {
  ENTITY_NAME,
  ENTITY_ALTERNATE_NAMES,
  ENTITY_GIVEN_NAME,
  ENTITY_FAMILY_NAME,
  ENTITY_EMAIL,
  ENTITY_EDUCATION,
  ENTITY_LANGUAGES,
  PERSON_SAME_AS,
  BUSINESS_SAME_AS,
  RECEPTION_ADDRESS,
} from '@/lib/entity';

export const PERSON_ID = `${SITE_URL}/#person`;
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const ref = (id: string) => ({ '@id': id });

const PORTRAIT = `${SITE_URL}/dr-erkin.jpg`;

/** The doctor as a person: education and languages belong here, not on the business. */
export function personNode(extra: Record<string, unknown> = {}) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: ENTITY_NAME,
    alternateName: ENTITY_ALTERNATE_NAMES,
    givenName: ENTITY_GIVEN_NAME,
    familyName: ENTITY_FAMILY_NAME,
    url: `${SITE_URL}/`,
    image: PORTRAIT,
    alumniOf: ENTITY_EDUCATION.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    knowsLanguage: ENTITY_LANGUAGES,
    worksFor: ref(BUSINESS_ID),
    sameAs: PERSON_SAME_AS,
    ...extra,
  };
}

/**
 * The practice. Only properties valid for schema.org MedicalBusiness.
 * 'Organization' is listed explicitly (it is already a supertype of MedicalBusiness):
 * some crawlers, e.g. Ahrefs AI Discoverability, only recognise the literal Organization type.
 */
export function businessNode(extra: Record<string, unknown> = {}) {
  const telephone = `+${WHATSAPP_NUMBER}`;
  return {
    '@type': ['MedicalBusiness', 'Organization'],
    '@id': BUSINESS_ID,
    name: ENTITY_NAME,
    alternateName: ENTITY_ALTERNATE_NAMES,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: PORTRAIT,
    telephone,
    email: ENTITY_EMAIL,
    address: RECEPTION_ADDRESS,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'appointments',
      telephone,
      email: ENTITY_EMAIL,
      availableLanguage: ENTITY_LANGUAGES,
    },
    founder: ref(PERSON_ID),
    sameAs: BUSINESS_SAME_AS,
    ...extra,
  };
}
