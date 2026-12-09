// The app screenshots, in the page's language: src/assets/screens/x.png is the English one and
// src/assets/screens/el/x.png the Greek one (same name). A screen without a Greek twin stays English.
const all = import.meta.glob('./assets/screens/**/*.png', { eager: true, import: 'default' });
export const screen = (name, lang) => (lang === 'el' && all[`./assets/screens/el/${name}.png`]) || all[`./assets/screens/${name}.png`];
