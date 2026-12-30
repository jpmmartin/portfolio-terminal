import { renderToStaticMarkup } from 'react-dom/server';
import { contact, education, profile } from './content/profile';
import {
  CONTACT_FILE,
  descriptions,
  LANG_NAMES,
  pagePath,
  SITE_URL,
  titleOf,
} from './content/site';
import { DEFAULT_LANG, LANGS, type Lang } from './content/types';
import { ui } from './content/ui';
import { vcard } from './content/vcard';
import { NotFound } from './NotFound';
import { Page } from './page/Page';
import {
  LANG_SCRIPT,
  PRESS_SCRIPT,
  THEME_SCRIPT,
  ZOOM_SCRIPT,
} from './shared/preferences';
import { Terminal } from './terminal/Terminal';

/** The lettering of what is seen first, asked for before the styles arrive. */
const HEADING_FONTS = [400, 600, 700].map(
  (weight) =>
    `/node_modules/@fontsource/barlow-semi-condensed/files/barlow-semi-condensed-latin-${weight}-normal.woff2`,
);
const FONTS = {
  terminal: [
    ...HEADING_FONTS,
    '/node_modules/@fontsource-variable/overpass-mono/files/overpass-mono-latin-wght-normal.woff2',
  ],
  page: [
    ...HEADING_FONTS,
    '/node_modules/@fontsource/barlow/files/barlow-latin-400-normal.woff2',
  ],
};

/** What goes next to the pages, written from the same content. */
export const files = [
  { fileName: CONTACT_FILE, type: 'text/vcard', source: vcard() },
  {
    fileName: '404.html',
    type: 'text/html',
    source: `<!doctype html>${renderToStaticMarkup(<NotFound />)}`,
  },
];

interface HtmlDocument {
  readonly lang: Lang;
  readonly head: string;
  readonly body: string;
}

/** `path` is the one of the HTML file: `/index.html`, `/es/index.html`. */
export function renderDocument(path: string): HtmlDocument {
  const lang = LANGS.find((each) => path.startsWith(`/${pagePath(each)}`));
  return lang ? renderPage(lang) : renderTerminal();
}

function renderTerminal(): HtmlDocument {
  const lang = DEFAULT_LANG;
  return {
    lang,
    head: renderToStaticMarkup(
      <Head
        lang={lang}
        title={titleOf(lang)}
        path=""
        description={descriptions.terminal}
        script={THEME_SCRIPT + ZOOM_SCRIPT + LANG_SCRIPT + PRESS_SCRIPT}
        fonts={FONTS.terminal}
      />,
    ),
    body: renderToStaticMarkup(
      <>
        <noscript>
          {LANGS.map((each) => (
            <p key={each} lang={each}>
              {ui.needsScript[each]}{' '}
              <a href={`./${pagePath(each)}`} hrefLang={each}>
                {LANG_NAMES[each]}
              </a>
            </p>
          ))}
        </noscript>
        {/* The browser is not to translate it: it would replace the texts that
            React has to find later. And it is already in two languages. */}
        <div id="root" translate="no">
          {/* Until the script replaces it: see main.tsx. */}
          <div className="prerendered">
            <Terminal initialLang={lang} />
          </div>
        </div>
      </>,
    ),
  };
}

function renderPage(lang: Lang): HtmlDocument {
  return {
    lang,
    head: renderToStaticMarkup(
      <Head
        lang={lang}
        title={`${profile.name} · ${ui.resume[lang]} · ${profile.title[lang]}`}
        path={pagePath(lang)}
        description={descriptions.page[lang]}
        script={THEME_SCRIPT + ZOOM_SCRIPT}
        fonts={FONTS.page}
      />,
    ),
    body: renderToStaticMarkup(<Page lang={lang} />),
  };
}

interface HeadProps {
  lang: Lang;
  title: string;
  path: string;
  description: string;
  /** Runs before anything is painted. */
  script: string;
  fonts: readonly string[];
}

function Head({ lang, title, path, description, script, fonts }: HeadProps) {
  const url = SITE_URL + path;
  // The title and the tagline are drawn on it, so there is one per language.
  const picture = lang === DEFAULT_LANG ? 'og.png' : `og-${lang}.png`;
  return (
    <>
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, interactive-widget=resizes-content"
      />
      <title>{title}</title>
      <meta name="description" content={description} />
      {fonts.map((font) => (
        <link
          key={font}
          rel="preload"
          href={font}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      ))}
      <meta name="theme-color" content="#0f3b4c" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="canonical" href={url} />
      {path ? (
        LANGS.map((each) => (
          <link
            key={each}
            rel="alternate"
            hrefLang={each}
            href={SITE_URL + pagePath(each)}
          />
        ))
      ) : (
        // Nor to offer it: see `translate`, in the terminal.
        <meta name="google" content="notranslate" />
      )}
      <meta property="og:type" content="profile" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SITE_URL + picture} />
      {/* Without its size, Facebook leaves it out the first time. */}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJson(lang) }}
      />
    </>
  );
}

/** Who the site is about, for search engines. */
function personJson(lang: Lang): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: profile.title[lang],
    description: profile.tagline[lang],
    url: SITE_URL,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Miami',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: education.school[lang],
    },
    knowsLanguage: LANGS,
    sameAs: [contact.linkedin.href, contact.github.href],
  }).replaceAll('<', '\\u003c');
}
