import { DEFAULT_LANG, LANGS, type Lang } from '../content/types';

export type Theme = 'dark' | 'light';

const KEYS = { lang: 'lang', theme: 'theme' } as const;

/**
 * Run inside the HTML, before anything is painted: the site never flashes in a
 * theme or a language that the visitor did not choose. The theme, also when the
 * browser goes back to a page as it was before the choice.
 */
export const THEME_SCRIPT = `(f=>{f();addEventListener('pageshow',f)})(()=>{try{const t=localStorage.getItem('${KEYS.theme}');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}});`;
/**
 * How much the browser enlarges the text and nothing else, as those inside other
 * apps do on Android with the letter size of the phone. See `.name`. Firefox can
 * also do it later, so it is measured again when the name changes size.
 */
export const ZOOM_SCRIPT = `{const r=document.documentElement,f=()=>{r.style.fontSize='100px';const z=parseFloat(getComputedStyle(r).fontSize)/100;r.style.fontSize='';r.style.setProperty('--text-zoom',z===1?'':z)};f();addEventListener('load',()=>new ResizeObserver(()=>requestAnimationFrame(f)).observe(document.querySelector('h1')))}`;
export const LANG_SCRIPT = `try{const l=new URLSearchParams(location.search).get('lang')??localStorage.getItem('${KEYS.lang}');if(l==='es')document.documentElement.lang=l}catch{}`;

/**
 * Which buttons of the terminal have been pressed, by their position, before the
 * ones that work arrive. See `main.tsx`. That copy is always in English, so its
 * button for Spanish does not count when the terminal starts in Spanish: there it
 * is the one for English.
 */
export const PRESS_SCRIPT = `addEventListener('click',e=>{const b=e.target.closest('button'),i=[...document.querySelectorAll('.prerendered button')].indexOf(b),d=document.getElementById('root').dataset;if(i>=0&&b.closest('#root [lang]')?.lang!==document.documentElement.lang)d.pressed=(d.pressed??'')+' '+i});`;

// Storage throws when the browser blocks it. The site then works the same and
// only forgets the choice.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do: see above.
  }
}

function isLang(value: string | null): value is Lang {
  return LANGS.some((lang) => lang === value);
}

/** `?lang=es` wins, then the last choice, then English. */
export function initialLang(search: string): Lang {
  const candidates = [new URLSearchParams(search).get('lang'), read(KEYS.lang)];
  return candidates.find(isLang) ?? DEFAULT_LANG;
}

/** Also in the address, so that a copied link opens in the same language. */
export function saveLang(lang: Lang): void {
  write(KEYS.lang, lang);
  const search = lang === DEFAULT_LANG ? '' : `?lang=${lang}`;
  history.replaceState(null, '', location.pathname + search);
}

/** Dark unless the visitor chooses otherwise: it is how the site was drawn. */
export function currentTheme(): Theme {
  return document.documentElement.dataset['theme'] === 'light'
    ? 'light'
    : 'dark';
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset['theme'] = theme;
  write(KEYS.theme, theme);
}
