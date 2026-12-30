import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import type { Lang } from '../content/types';
import { ui } from '../content/ui';
import { Caller } from './Caller';
import { commands, extensions, KEY_TIME } from './commands';
import { complete } from './interpret';

/** How long a typed key waits for the rest of an extension, in milliseconds. */
const DIALING_TIME = 600;

/** Whether these digits can go on until they are an extension. */
const starts = (digits: string) =>
  extensions.some(({ number }) => number.startsWith(digits));

const isKey = (text: string) => commands.some(({ key }) => key === text);

interface PromptProps {
  lang: Lang;
  inputRef: RefObject<HTMLInputElement | null>;
  /** A line that ends in Enter. */
  onRun: (input: string) => void;
  /** A key or an extension, which acts by itself. */
  onDial: (number: string) => void;
}

export function Prompt({ lang, inputRef, onRun, onDial }: PromptProps) {
  const [value, setValue] = useState('');
  // The lines already run, and which of them the arrow keys are showing.
  const history = useRef<string[]>([]);
  const position = useRef(0);
  /** What was being written when the arrow keys left it. */
  const draft = useRef('');
  const dialing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dialedAt = useRef(-KEY_TIME);
  const completion = complete(value, lang);

  useEffect(() => () => clearTimeout(dialing.current), []);

  function submit(line: string, send = onRun) {
    clearTimeout(dialing.current);
    if (line.trim()) history.current.push(line.trim());
    position.current = history.current.length;
    setValue('');
    send(line);
  }

  function dial(number: string) {
    dialedAt.current = performance.now();
    submit(number, onDial);
  }

  function change(before: string, next: string) {
    clearTimeout(dialing.current);

    // On a phone, # ends a number: `203#` is 203, even if 203 has already run.
    const ended = /^(\d+)#$/.exec(next)?.[1];
    if (ended) return dial(ended);
    const sinceDialed = performance.now() - dialedAt.current;
    if (next === '#' && sinceDialed < KEY_TIME) return;

    if (extensions.some(({ number }) => number === next)) return dial(next);

    // A 4 was waiting and no extension starts with 45: they are two keys.
    const added = next.startsWith(before) ? next.slice(before.length) : '';
    if (before && starts(before) && isKey(added) && !starts(next)) {
      for (const digit of before) dial(digit);
      return change('', added);
    }

    // As in a phone menu, a key on an empty line acts by itself. Right after a 0
    // it can also be the end of an extension: the terminal waits for it.
    const ends = history.current.at(-1) === '0' && sinceDialed < KEY_TIME;
    if (!before && isKey(next) && (ends || !starts(next))) return dial(next);

    // What can go on until it is an extension waits a moment for the rest. With
    // only one digit left, as long as on the pad.
    if (next.length > before.length && starts(next)) {
      const time = next.length === 1 ? DIALING_TIME : KEY_TIME;
      dialing.current = setTimeout(() => {
        for (const digit of next) dial(digit);
      }, time);
    }
    setValue(next);
  }

  function recall(step: -1 | 1) {
    const last = history.current.length;
    const next = Math.min(last, Math.max(0, position.current + step));
    if (next === position.current) return;
    clearTimeout(dialing.current);
    if (position.current === last) draft.current = value;
    position.current = next;
    setValue(history.current[next] ?? draft.current);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Enter while composing accepts the text of an input method.
    if (event.nativeEvent.isComposing) return;
    if (event.ctrlKey && event.key === 'l') onRun('clear');
    else if (event.ctrlKey || event.metaKey || event.altKey) return;
    else if (event.key === 'Enter') submit(value);
    else if (event.key === 'ArrowUp') recall(-1);
    else if (event.key === 'ArrowDown') recall(1);
    // On an empty line, Tab keeps moving the focus.
    else if (event.key === 'Tab' && !event.shiftKey && value) {
      setValue(value + completion);
    } else return;
    event.preventDefault();
  }

  return (
    <label className="prompt">
      <Caller />
      <span className={value ? 'line typing' : 'line'}>
        <input
          ref={inputRef}
          value={value}
          aria-label={ui.promptLabel[lang]}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="go"
          maxLength={60}
          spellCheck={false}
          onChange={(event) => change(value, event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <span className="completion" aria-hidden="true">
          <span className="typed">{value}</span>
          <span className="cursor" />
          {value ? (
            completion
          ) : (
            <span className="hint">
              <span className="wide">{ui.typeCommand[lang]}</span>
              <span className="narrow">{ui.typeHere[lang]}</span>
            </span>
          )}
        </span>
      </span>
    </label>
  );
}
