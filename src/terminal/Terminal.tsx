import { useEffect, useId, useRef, useState } from 'react';
import { pagePath, titleOf } from '../content/site';
import type { Lang } from '../content/types';
import { ui } from '../content/ui';
import { KeySymbol } from '../shared/KeySymbol';
import { Name } from '../shared/Name';
import {
  currentTheme,
  saveLang,
  setTheme,
  type Theme,
} from '../shared/preferences';
import { Bar } from './Bar';
import { Caller } from './Caller';
import {
  commands,
  extensions,
  KEY_TIME,
  type Command,
  type Key,
  type ScreenId,
} from './commands';
import { DialPad } from './DialPad';
import { Greeting, Option } from './Greeting';
import { interpret } from './interpret';
import { Prompt } from './Prompt';
import { Run, RunContext } from './run';
import { screens } from './screens';

type Reply =
  | {
      readonly type: 'show';
      readonly screen: ScreenId;
      readonly detail?: string | undefined;
    }
  | {
      readonly type: 'unknown';
      readonly input: string;
      readonly suggestion?: Command | undefined;
    }
  | { readonly type: 'language' }
  | { readonly type: 'theme'; readonly theme: Theme };

interface Entry {
  readonly id: number;
  readonly input: string;
  /** The key that was pressed instead of typing the command. */
  readonly key?: Key | undefined;
  readonly reply: Reply;
  /** The text keeps its place: a new language or theme is seen on it. */
  readonly stays?: boolean;
}

export function Terminal({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState(initialLang);
  // It opens with the experience on screen: what most visitors come for.
  const [entries, setEntries] = useState<readonly Entry[]>(() => {
    const input = initialLang === 'en' ? 'experience' : 'experiencia';
    const reply = { type: 'show', screen: 'experience' } as const;
    return [{ id: 0, input, key: '2', reply }];
  });
  const [message, setMessage] = useState<string>();
  const [padOpen, setPadOpen] = useState(true);
  const padId = useId();
  const nextId = useRef(1);
  const screenRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lastEntryRef = useRef<HTMLElement>(null);
  const lastEntry = entries.at(-1);
  const dialed = useRef('');
  const dialing = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = titleOf(lang);
  }, [lang]);

  // Whatever is typed goes to the prompt, wherever the focus is. And as the text
  // is all that scrolls, the page keys and the wheel move it from anywhere.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const { key, ctrlKey, metaKey, altKey } = event;
      if (ctrlKey || metaKey || altKey) return;
      if (key.length === 1 && key !== ' ') {
        inputRef.current?.focus({ preventScroll: true });
      } else if (key === 'PageUp' || key === 'PageDown') {
        const text = screenRef.current;
        // Enlarged a lot, what scrolls is the whole page.
        if (!text || text.scrollHeight <= text.clientHeight) return;
        const page = 0.9 * text.clientHeight;
        // Smooth, a second press would cut the first one short.
        const top = key === 'PageUp' ? -page : page;
        text.scrollBy({ top, behavior: 'instant' });
        event.preventDefault();
      }
    }
    function handleWheel({ target, deltaY, ctrlKey }: WheelEvent) {
      const text = screenRef.current;
      if (!text || ctrlKey || text.contains(target as Node)) return;
      text.scrollBy({ top: deltaY, behavior: 'instant' });
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('wheel', handleWheel, { passive: true });
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('wheel', handleWheel);
    };
  }, []);

  useEffect(() => {
    if (!lastEntry || lastEntry.id === 0) return;
    // On a phone the reply takes the focus, which puts the keyboard away and may
    // bring the keys back: only then is it known what is left for the text.
    if (toggleRef.current?.offsetParent) {
      lastEntryRef.current?.focus({ preventScroll: true });
    }
    // A reply is read from its first line, so that is what comes into view.
    if (!lastEntry.stays) {
      lastEntryRef.current?.scrollIntoView({ block: 'start' });
    }
  }, [lastEntry]);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(undefined), KEY_TIME);
    return () => clearTimeout(timer);
  }, [message]);

  useEffect(() => () => clearTimeout(dialing.current), []);

  // A key acts at once. But a 0 right after a 2 waits for a third one: it can be
  // the one of 201, or the key that shows how to reach me.
  function dial(number: string) {
    const digits = dialed.current + number;
    if (/^\d{3}$/.test(digits)) {
      setMessage(digits);
      return run(digits);
    }

    const waits =
      digits.length === 2 &&
      extensions.some((each) => each.number.startsWith(digits));
    if (waits) setMessage(digits);
    else run(number);

    clearTimeout(dialing.current);
    dialed.current = waits ? digits : number;
    dialing.current = setTimeout(() => {
      dialed.current = '';
      if (waits) run(number);
    }, KEY_TIME);
  }

  function run(line: string) {
    // Whatever was being dialed is left there.
    clearTimeout(dialing.current);
    dialed.current = '';

    const pressed = commands.find(({ key }) => key === line.trim());
    // A key shows the command it stands for: that is how one learns them.
    const input = pressed ? pressed.name[lang] : line.trim();
    if (pressed) setMessage(`${pressed.key} ${pressed.label[lang]}`);

    const request = interpret(input);
    const other = lang === 'en' ? 'es' : 'en';
    const next = request.lang ?? (request.type === 'language' ? other : lang);
    if (next !== lang) {
      saveLang(next);
      setLang(next);
    }

    // Asking the same again moves the answer to the end; it is not repeated.
    function print(reply: Reply, stays = false) {
      const id = nextId.current++;
      const entry = { id, input, key: pressed?.key, reply, stays };
      const same = JSON.stringify(reply);
      setEntries((previous) => [
        ...previous.filter((each) => JSON.stringify(each.reply) !== same),
        entry,
      ]);
    }

    switch (request.type) {
      case 'nothing':
        return;
      case 'clear':
        setPadOpen(true);
        return setEntries([]);
      case 'page':
        return location.assign(`./${pagePath(next)}`);
      case 'language':
        return print({ type: 'language' }, next !== lang);
      case 'theme': {
        const before = currentTheme();
        const theme = request.theme ?? (before === 'dark' ? 'light' : 'dark');
        setTheme(theme);
        const stays = theme !== before || next !== lang;
        return print({ type: 'theme', theme }, stays);
      }
      case 'show': {
        const { type, screen, detail } = request;
        setPadOpen(false);
        return print({ type, screen, detail });
      }
      case 'unknown':
        return print(request);
    }
  }

  return (
    <RunContext value={run}>
      <header>
        <Name />
      </header>
      <main className="screen" ref={screenRef}>
        <Greeting lang={lang} />
        <div role="log" aria-label={ui.output[lang]} aria-relevant="additions">
          {entries.map(({ id, input, key, reply }) => (
            <section
              key={id}
              className="entry"
              ref={id === lastEntry?.id ? lastEntryRef : null}
              tabIndex={-1}
            >
              <h2 className="echo">
                <Caller />{' '}
                {key && (
                  <kbd aria-hidden="true">
                    <KeySymbol symbol={key} />
                  </kbd>
                )}{' '}
                <span>{input}</span>
              </h2>
              <ReplyText reply={reply} lang={lang} />
            </section>
          ))}
        </div>
      </main>
      <Bar
        lang={lang}
        padId={padId}
        padOpen={padOpen}
        toggleRef={toggleRef}
        onToggle={() => setPadOpen(!padOpen)}
      >
        <Prompt lang={lang} inputRef={inputRef} onRun={run} onDial={dial} />
      </Bar>
      <DialPad
        id={padId}
        lang={lang}
        open={padOpen}
        current={
          lastEntry?.reply.type === 'show' ? lastEntry.reply.screen : undefined
        }
        message={message}
        onPress={dial}
      />
    </RunContext>
  );
}

function ReplyText({ reply, lang }: { reply: Reply; lang: Lang }) {
  switch (reply.type) {
    case 'show': {
      const Screen = screens[reply.screen];
      return (
        <>
          <Screen lang={lang} detail={reply.detail} />
          <Next after={reply.screen} lang={lang} />
        </>
      );
    }
    case 'language':
      return <p>{ui.languageChanged[lang]}</p>;
    case 'theme':
      return <p>{ui.themeChanged[reply.theme][lang]}</p>;
    case 'unknown':
      return (
        <>
          <p>
            {ui.notAnOption[lang]} {reply.input}
          </p>
          <p>
            {reply.suggestion && (
              <>
                {ui.didYouMean[lang]}{' '}
                <Run command={reply.suggestion.name[lang]} />?
              </>
            )}{' '}
            <Option text={ui.repeatMenu[lang]}>
              <Run command="*" />
            </Option>
          </p>
        </>
      );
  }
}

/** The sections, in the order they are offered. The menu is not one of them. */
const sections = commands.filter(({ id }) => id in screens && id !== 'menu');

/** The way on, as a phone menu puts it: `For projects, press 4.` */
function Next({ after, lang }: { after: ScreenId; lang: Lang }) {
  const index = sections.findIndex(({ id }) => id === after);
  const next = sections[index + 1];
  if (index < 0 || !next) return null;
  const text =
    next.id === 'contact'
      ? ui.reachMe[lang]
      : ui.next[lang].replace('{section}', next.name[lang]);
  return (
    <p>
      <Option text={text}>
        <Run command={next.key} />
      </Option>
    </p>
  );
}
