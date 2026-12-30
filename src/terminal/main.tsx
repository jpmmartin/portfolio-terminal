import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { pagePath } from '../content/site';
import { DEFAULT_LANG } from '../content/types';
import { initialLang, saveLang } from '../shared/preferences';
import { Terminal } from './Terminal';

// It replaces the English copy that comes in the HTML, which is there for search
// engines and for whoever arrives before the script does.
const root = document.getElementById('root');
if (root) {
  const lang = initialLang(location.search);
  if (lang !== DEFAULT_LANG) saveLang(lang);

  // What the visitor has already scrolled and pressed on that copy.
  const top = root.querySelector('main')?.scrollTop ?? 0;
  const pressed = root.dataset['pressed']?.match(/\d+/g);

  const app = createRoot(root, {
    // React then leaves the screen empty, so the visitor goes on in the page,
    // which says the same and needs no script.
    onUncaughtError(error) {
      reportError(error);
      if (import.meta.env.DEV) return;
      location.replace(`./${pagePath(initialLang(location.search))}`);
    },
  });
  flushSync(() => {
    app.render(
      <StrictMode>
        <Terminal initialLang={lang} />
      </StrictMode>,
    );
  });
  root.querySelector('main')?.scrollTo({ top, behavior: 'instant' });
  // What does nothing is often pressed twice: it counts as once.
  const buttons = root.querySelectorAll('button');
  pressed?.forEach((index, position) => {
    if (index === pressed[position - 1]) return;
    flushSync(() => buttons[Number(index)]?.click());
  });
}
