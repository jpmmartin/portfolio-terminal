import { pagePath } from '../content/site';
import type { Lang } from '../content/types';
import { ui } from '../content/ui';
import { KeySymbol } from '../shared/KeySymbol';
import { commands, type CommandId, type Key, type ScreenId } from './commands';
import { Display } from './Display';

/** These keys do something to the terminal. The rest open a section. */
const TOOLS = new Set<CommandId>([
  'page',
  'theme',
  'language',
  'menu',
  'clear',
]);

interface DialPadProps {
  id: string;
  lang: Lang;
  /** Only matters on a phone, where the pad and the text share the screen. */
  open: boolean;
  /** The section on screen. */
  current: ScreenId | undefined;
  message: string | undefined;
  onPress: (key: Key) => void;
}

export function DialPad({
  id,
  lang,
  open,
  current,
  message,
  onPress,
}: DialPadProps) {
  const other: Lang = lang === 'en' ? 'es' : 'en';
  return (
    <nav
      id={id}
      className={open ? 'pad open' : 'pad'}
      aria-label={ui.menu[lang]}
    >
      <Display message={message} />
      <div className="keys">
        {commands.map((command) => {
          const face = (
            <>
              <span className="symbol">
                <KeySymbol symbol={command.key} />
              </span>{' '}
              <span>{command.label[lang]}</span>
            </>
          );
          // The one that leaves is a link: it can be copied or opened in a tab.
          return command.id === 'page' ? (
            <a
              key={command.id}
              className="key tool"
              href={`./${pagePath(lang)}`}
              onClick={(event) => {
                const { ctrlKey, metaKey, shiftKey, altKey } = event;
                if (ctrlKey || metaKey || shiftKey || altKey) return;
                // Pressed like the others, it can also be the end of 207.
                event.preventDefault();
                onPress(command.key);
              }}
            >
              {face}
            </a>
          ) : (
            <button
              key={command.id}
              type="button"
              className={TOOLS.has(command.id) ? 'key tool' : 'key'}
              aria-current={command.id === current}
              lang={command.id === 'language' ? other : undefined}
              onClick={() => onPress(command.key)}
            >
              {face}
            </button>
          );
        })}
      </div>
      <p>{ui.pressAKey[lang]}</p>
    </nav>
  );
}
