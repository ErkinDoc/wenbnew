import { Helmet } from 'react-helmet-async';

const ROWS = [
  { lang: 'sk', text: 'Táto stránka neexistuje.', link: 'Na úvodnú stránku', href: '/' },
  { lang: 'ru', text: 'Такой страницы нет.', link: 'На главную', href: '/ru' },
  { lang: 'en', text: 'This page does not exist.', link: 'To the home page', href: '/en' },
];

/** Prerendered to dist/404.html; Vercel serves it with status 404 for unknown URLs. */
export function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <Helmet>
        <html lang="sk" />
        <title>404 | Dr. Erkin</title>
      </Helmet>
      <div className="max-w-md w-full text-center font-sans">
        <h1 className="text-[48px] font-serif font-bold text-[#1A365D] mb-6">404</h1>
        {ROWS.map((r) => (
          <p key={r.lang} lang={r.lang} className="text-[16px] text-[#4A5568] mb-4">
            {r.text}{' '}
            <a href={r.href} className="font-semibold text-[#3F7354] underline underline-offset-2">{r.link}</a>
          </p>
        ))}
      </div>
    </main>
  );
}
