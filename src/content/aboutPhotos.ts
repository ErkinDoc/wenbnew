// Photos of the doctor at work on the profile page (public/foto). Patients are not recognisable.
import type { Lang } from '@/i18n';

export const ABOUT_PHOTOS: { src: string; alt: Record<Lang, string> }[] = [
  {
    src: '/foto/dr-erkin-konzultacia-640.webp',
    alt: {
      sk: 'Dr. Erkin s fonendoskopom',
      ru: 'Др. Эркин с фонендоскопом',
      en: 'Dr. Erkin with a stethoscope',
    },
  },
  {
    src: '/foto/vysetrenie-chrbta-640.webp',
    alt: {
      sk: 'Dr. Erkin vyšetruje rukami chrbát pacienta počas akupunktúry',
      ru: 'Др. Эркин осматривает руками спину пациента во время иглоукалывания',
      en: 'Dr. Erkin examining a patient’s back by hand during acupuncture',
    },
  },
  {
    src: '/foto/manualne-vysetrenie-640.webp',
    alt: {
      sk: 'Dr. Erkin pri manuálnej práci s ležiacim pacientom',
      ru: 'Др. Эркин во время мануальной работы с лежащим пациентом',
      en: 'Dr. Erkin doing manual work with a patient lying down',
    },
  },
];
