import type { Lang } from '../content/types';
import { KeySymbol } from '../shared/KeySymbol';
import { commands } from './commands';
import { Run } from './run';

export function Menu({ lang }: { lang: Lang }) {
  const other: Lang = lang === 'en' ? 'es' : 'en';
  return (
    <ul className="menu">
      {commands.map(({ id, key, name, summary }) => (
        <li key={id}>
          <kbd>
            <KeySymbol symbol={key} />
          </kbd>{' '}
          <Run command={name[lang]} />{' '}
          <span lang={id === 'language' ? other : undefined}>
            {summary[lang]}
          </span>
        </li>
      ))}
    </ul>
  );
}
