import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { DEFAULT_LANG } from '../content/types';
import { initialLang, saveLang } from '../shared/preferences';
import { Terminal } from './Terminal';

// It replaces the English copy that comes in the HTML, which is there for search
// engines and for whoever arrives before the script does.
const root = document.getElementById('root');
if (root) {
  const lang = initialLang(location.search);
  if (lang !== DEFAULT_LANG) saveLang(lang);
  createRoot(root).render(
    <StrictMode>
      <Terminal initialLang={lang} />
    </StrictMode>,
  );
}
