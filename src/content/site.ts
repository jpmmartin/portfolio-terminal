import { profile } from './profile';
import type { Lang, Localized } from './types';

/** Where the site is published. Change it here if it moves to another domain. */
export const SITE_URL = 'https://jpmmartin.github.io/portfolio-terminal/';

export const SOURCE_URL = 'https://github.com/jpmmartin/portfolio-terminal';

/** The contact card to save on a phone. The build writes it: see `vcard.ts`. */
export const CONTACT_FILE = 'juan-pablo-moreno-martin.vcf';

/** What the tab of the browser says. */
export const titleOf = (lang: Lang) =>
  `${profile.name} · ${profile.title[lang]}`;

/** The normal page of each language, from the root of the site. */
export const pagePath = (lang: Lang) => `${lang}/`;

export const LANG_NAMES: Readonly<Record<Lang, string>> = {
  en: 'English',
  es: 'Español',
};

/** What search engines and shared links say. The terminal opens in English. */
export const descriptions: {
  readonly terminal: string;
  readonly page: Localized;
} = {
  terminal:
    'Juan Pablo Moreno Martín’s portfolio, in a terminal that works like a phone menu. Press a key for experience, projects or contact details, in English or Spanish.',
  page: {
    en: 'Technical lead and full-stack engineer in Miami. Payments and telephony platforms, from architecture to production. Experience, projects and contact details.',
    es: 'Líder técnico e ingeniero full-stack en Miami. Plataformas de pagos y telefonía, de la arquitectura a producción. Experiencia, proyectos y contacto.',
  },
};
