// Two languages: English at /, Greek at /el/. Every page is one view (src/views) that both
// src/pages/x and src/pages/el/x render; the view and its components read the language from the
// address and pick each text with L('English', 'Ελληνικά'), so both stay side by side.
//
// Which language a visitor gets: Greek browsers are sent from an English page to its Greek one
// (public/.htaccess, with public/js/site.js as a fallback) until they choose with the switch in
// the header, which remembers the choice in the td_lang cookie.

export const LANGS = ['en', 'el'];
export const langOf = (url) => (url.pathname === '/el' || url.pathname.startsWith('/el/') ? 'el' : 'en');
// The address of a page in a language: path('el', '/pricing/') = '/el/pricing/'.
export const path = (lang, p) => (lang === 'el' ? `/el${p}` : p);
// The same page in the other language.
export const twin = (url) => {
  const p = url.pathname;
  return langOf(url) === 'el' ? p.replace(/^\/el(?=\/|$)/, '') || '/' : `/el${p}`;
};
// The page's address without its language: '/el/pricing/' -> '/pricing/'.
export const bare = (url) => (langOf(url) === 'el' ? url.pathname.replace(/^\/el(?=\/|$)/, '') || '/' : url.pathname);
export const picker = (lang) => (en, el) => (lang === 'el' ? el : en);
