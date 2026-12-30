import { currentTheme, setTheme } from '../shared/preferences';

onPress('theme', () => {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});
onPress('print', () => {
  print();
});

/** The buttons come hidden in the HTML, because without this they do nothing. */
function onPress(id: string, action: () => void) {
  const button = document.getElementById(id);
  if (!button) return;
  button.hidden = false;
  button.addEventListener('click', action);
}
