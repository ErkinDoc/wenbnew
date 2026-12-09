// Single source of truth for the practitioner entity (name + reception address + profiles).
// Must match Google Business Profile, LinkedIn and Facebook exactly (NAP consistency).
export const ENTITY_NAME = 'Dr. Erkin Dzhamanbaev';
export const ENTITY_ALTERNATE_NAMES = [
  'Dr. Erkinbek Dzhamanbaev',
  'Dr. Erkinbek Džamanbajev',
  'Др. Эркинбек Джаманбаев',
  'Dr. Erkin Džamanbajev',
  'Dr. Erkinbek Dzhamanbayev',
  'Dr. Erkin Djamanbaev',
  'Эркин Джаманбаев',
  'Dr. Erkin',
];
export const RECEPTION_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Bananská 40',
  addressLocality: 'Banka',
  postalCode: '921 01',
  addressRegion: 'Trnavský kraj',
  addressCountry: 'SK',
} as const;
export const ENTITY_SAME_AS = [
  'https://www.facebook.com/profile.php?id=100091640542114',
  'https://www.facebook.com/drerkin.medicine/',
  'https://www.instagram.com/pain.therapy/',
  'https://www.youtube.com/@DoctorErkin',
  'https://www.linkedin.com/in/doctorerkin',
  'https://www.linkedin.com/company/dr-erkin',
];
