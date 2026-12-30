import { pagePath, SITE_URL } from './content/site';
import { DEFAULT_LANG, LANGS, type Lang } from './content/types';
import { ui } from './content/ui';

/**
 * What GitHub Pages shows at any address that does not exist, however deep. So
 * every link is a whole one, and the styles come with it.
 */
export function NotFound() {
  return (
    <html lang={DEFAULT_LANG}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{`404 · ${ui.notFound[DEFAULT_LANG]}`}</title>
        <meta name="robots" content="noindex" />
        <link rel="icon" href={`${SITE_URL}favicon.svg`} type="image/svg+xml" />
        <style>{STYLES}</style>
      </head>
      <body>
        <main>
          {LANGS.map((lang) => (
            <section key={lang} lang={lang}>
              {lang === DEFAULT_LANG ? (
                <h1>{ui.notFound[lang]}</h1>
              ) : (
                <h2>{ui.notFound[lang]}</h2>
              )}
              <p>
                <a href={terminalUrl(lang)}>{ui.openTerminal[lang]}</a>
                <a href={SITE_URL + pagePath(lang)}>{ui.resume[lang]}</a>
              </p>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}

/** With its language, or it would open in the one that the visitor used last. */
const terminalUrl = (lang: Lang) => `${SITE_URL}?lang=${lang}`;

/** The colors of the site, with the edge that its name goes across. */
const STYLES = `
body {
  min-height: 100vh;
  margin: 0;
  background: linear-gradient(90deg, #0f3b4c 78%, #f4b942 78%);
  color: #fff;
  font: 18px/1.5 'Arial Narrow', system-ui, sans-serif;
}
main {
  box-sizing: border-box;
  width: 78%;
  padding: 14vh 16px 40px max(16px, 12vw);
}
section + section {
  margin-top: 56px;
}
h1,
h2 {
  margin: 0 0 12px;
  font-size: clamp(22px, 4vw, 34px);
  line-height: 1.2;
}
p {
  display: flex;
  flex-wrap: wrap;
  gap: 0 28px;
  margin: 0;
}
a {
  padding-block: 10px;
  color: #f4b942;
  text-underline-offset: 5px;
}
`;
