// Draws the pictures of the links that are shared, from the cover of the page in
// each language. It needs a browser, which the project does not install: see
// `Changing the content` in the README.
import { chromium } from 'playwright';
import { build, preview } from 'vite';

const PICTURES = { en: 'public/og.png', es: 'public/og-es.png' };

// Only the name, the title and the tagline, as large as they fit.
const STYLES = `
  :root {
    --margin: 64px !important;
    --name: 91px !important;
    --edge: calc(64px + 7.576 * 91px) !important;
  }
  nav, .intro ul, .intro p:nth-child(n + 3) {
    display: none !important;
  }
  html, body, header {
    height: 630px;
    overflow: hidden;
  }
  .top {
    padding-top: 74px !important;
  }
  .intro {
    padding-top: 46px !important;
  }
  .role {
    font-size: 41.5px !important;
    line-height: 1.1 !important;
    white-space: nowrap;
  }
  .intro > .tagline {
    margin-top: 14px !important;
    font-size: 37px !important;
    line-height: 1.25 !important;
  }
`;

await build({ logLevel: 'error' });
const server = await preview({ logLevel: 'error' });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  for (const [lang, path] of Object.entries(PICTURES)) {
    await page.goto(`${server.resolvedUrls.local[0]}${lang}/`);
    await page.addStyleTag({ content: STYLES });
    await page.evaluate('document.fonts.ready');
    await page.screenshot({ path });
  }
} finally {
  await browser.close();
  await server.close();
}
