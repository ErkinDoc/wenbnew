// Single source of truth for the practitioner entity (name + reception address + profiles).
// Must match Google Business Profile, LinkedIn and Facebook exactly (NAP consistency).
export const ENTITY_NAME = 'Dr. Erkin Dzhamanbaev';
export const ENTITY_ALTERNATE_NAMES = [
  'Dr. Erkinbek Dzhamanbaev',
  'Dr. Erkinbek Džamanbajev',
  'Др. Эркинбек Джаманбаев',
  'Dr. Erkin',
];
export const ENTITY_GIVEN_NAME = 'Erkinbek';
export const ENTITY_FAMILY_NAME = 'Dzhamanbaev';
export const ENTITY_EMAIL = 'erkinslovakia@gmail.com';
export const ENTITY_EDUCATION = ['Kyrgyz State Medical University', 'Military Medical Academy, Saint Petersburg', 'University of Groningen'];
export const ENTITY_LANGUAGES = ['sk', 'ru', 'en'];
export const RECEPTION_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Bananská 40',
  addressLocality: 'Banka',
  postalCode: '921 01',
  addressRegion: 'Trnavský kraj',
  addressCountry: 'SK',
} as const;
// Personal profiles of the doctor (schema.org Person).
export const PERSON_SAME_AS = [
  'https://www.facebook.com/profile.php?id=100091640542114',
  'https://www.linkedin.com/in/doctorerkin',
  'https://www.youtube.com/@DoctorErkin',
];
// Profiles of the practice (schema.org MedicalBusiness).
export const BUSINESS_SAME_AS = [
  'https://www.facebook.com/drerkin.medicine/',
  'https://www.instagram.com/pain.therapy/',
];
