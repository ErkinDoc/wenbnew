// Lead attribution without cookies: remembers utm_source for the visit (sessionStorage)
// and, at click time (no hydration impact), tells the form or message which page it came from.
// Jotform: ?zdroj=<page · source> fills the hidden field "zdroj" of the questionnaire.
// Until that field exists in a form, Jotform ignores the parameter.
const KEY = 'lead_src';
export const FORM_SOURCE_PARAM = 'zdroj';

function sourceTag(): string {
  let src = '';
  try { src = sessionStorage.getItem(KEY) || ''; } catch { /* storage unavailable */ }
  const page = window.location.pathname.replace(/\/+$/, '') || '/';
  return `${page}${src ? ' · ' + src : ''}`;
}

/** Adds the page and the visit source to a Jotform link; other links stay unchanged. */
export function withFormSource(href: string): string {
  try {
    const url = new URL(href);
    if (url.hostname !== 'form.jotform.com') return href;
    url.searchParams.set(FORM_SOURCE_PARAM, sourceTag());
    return url.toString();
  } catch {
    return href;
  }
}

function onLinkClick(e: MouseEvent) {
  const a = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a) return;
  if (a.hostname === 'form.jotform.com') {
    a.href = withFormSource(a.href);
    return;
  }
  if (a.hostname !== 'wa.me' || a.dataset.tagged) return;
  try {
    const url = new URL(a.href);
    const text = (url.searchParams.get('text') || '') + `\n\n[${sourceTag()}]`;
    a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(text)}`;
    a.dataset.tagged = '1';
  } catch { /* leave link unchanged */ }
}

export function initLeadSource() {
  try {
    const p = new URLSearchParams(window.location.search);
    const src = p.get('utm_source') || p.get('src');
    if (src) sessionStorage.setItem(KEY, [src, p.get('utm_campaign')].filter(Boolean).join('/'));
  } catch { /* storage unavailable */ }

  document.addEventListener('click', onLinkClick, true);
  document.addEventListener('auxclick', onLinkClick, true); // middle click
}
