import { currentTheme, setTheme } from '../shared/preferences';

onPress('theme', () => {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});
onPress('print', () => {
  // The browsers inside other apps, such as LinkedIn's, do nothing with it. On
  // a phone that does print, it can take longer than this to begin.
  const notice = document.getElementById('no-print');
  const timer = setTimeout(() => notice?.removeAttribute('hidden'), 1000);
  const begin = () => {
    clearTimeout(timer);
    notice?.setAttribute('hidden', '');
  };
  addEventListener('beforeprint', begin, { once: true });
  print();
});

/** The buttons come hidden in the HTML, because without this they do nothing. */
function onPress(id: string, action: () => void) {
  const button = document.getElementById(id);
  if (!button) return;
  button.hidden = false;
  button.addEventListener('click', action);
}
