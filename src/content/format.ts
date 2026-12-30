import type { CalendarDate, Job, Lang, Localized } from './types';

// Fixed tables instead of Intl: the abbreviations Intl gives vary between
// Node.js, which prerenders the pages, and each browser.
const MONTHS: Readonly<Record<Lang, readonly string[]>> = {
  en: 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),
  es: 'ene feb mar abr may jun jul ago sep oct nov dic'.split(' '),
};

/** A name that may or may not have a translation. */
export function inLang(name: string | Localized, lang: Lang): string {
  return typeof name === 'string' ? name : name[lang];
}

const PRESENT: Localized = { en: 'Present', es: 'actualidad' };

function formatDate(date: CalendarDate, lang: Lang): string {
  const [year = '', month] = date.split('-');
  return month ? `${MONTHS[lang][Number(month) - 1]} ${year}` : year;
}

/** `Nov 2020 – Present`. Both years, always: résumé parsers look for them. */
export function formatPeriod(
  { start, end }: Pick<Job, 'start' | 'end'>,
  lang: Lang,
): string {
  const until = end ? formatDate(end, lang) : PRESENT[lang];
  return `${formatDate(start, lang)} – ${until}`;
}
