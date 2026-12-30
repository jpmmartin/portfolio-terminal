import { LANGS, type Lang } from '../content/types';
import type { Theme } from '../shared/preferences';
import {
  commands,
  extensions,
  type Command,
  type Extension,
  type ScreenId,
} from './commands';

/** What a line typed by the visitor asks for. */
export type Request = {
  /** The language to go on in, when the line asks for one. */
  readonly lang?: Lang;
} & (
  | { readonly type: 'nothing' }
  | {
      readonly type: 'show';
      readonly screen: ScreenId;
      /** The one job or project asked for. */
      readonly detail?: string;
    }
  | { readonly type: 'page' }
  | { readonly type: 'clear' }
  /** Without a value, these two switch to the other one. */
  | { readonly type: 'language' }
  | { readonly type: 'theme'; readonly theme?: Theme }
  | {
      readonly type: 'unknown';
      readonly input: string;
      readonly suggestion?: Command;
    }
);

const LANG_WORDS = new Map<string, Lang>([
  ['en', 'en'],
  ['english', 'en'],
  ['ingles', 'en'],
  ['es', 'es'],
  ['spanish', 'es'],
  ['espanol', 'es'],
]);

const THEME_WORDS = new Map<string, Theme>([
  ['dark', 'dark'],
  ['oscuro', 'dark'],
  ['light', 'light'],
  ['claro', 'light'],
]);

/** `Educación` is `educacion`. */
function withoutAccents(input: string): string {
  return input
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

/**
 * `¿Quién eres?` is `quien eres`; a `?` on its own is still a command. Without a
 * lookbehind: Safari before 16.4 cannot read a script that has one.
 */
function normalize(input: string): string {
  return withoutAccents(input)
    .replace(/[¿¡]/g, '')
    .replace(/(\w)[?!.,;:]+(?=\s|$)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function interpret(input: string): Request {
  const line = normalize(input);
  const [word = '', argument] = line.split(' ');
  if (!word) return { type: 'nothing' };

  // The language is also a command by itself: `es`, `español`, `english`.
  const asked = LANG_WORDS.get(word);
  if (asked) return { type: 'language', lang: asked };

  // So is each job and project, by its name or its extension.
  const extension = extensions.find(
    (each) => reaches(each, word) || normalize(each.name) === line,
  );
  if (extension) {
    return { type: 'show', screen: extension.screen, detail: extension.id };
  }

  const unknown = { type: 'unknown', input: input.trim() } as const;
  const command = find(word);
  if (!command) {
    const suggestion = closest(word);
    return { ...unknown, ...(suggestion && { suggestion }) };
  }

  // Whoever asks in Spanish gets the answer in Spanish. English does not switch
  // back: as in any terminal, its words are the usual ones in every language.
  // With its accent, `menú` is only Spanish.
  const accented = withoutAccents(input) !== input.toLowerCase();
  const inSpanish =
    wordsOf(command, 'es').includes(word) &&
    (accented || !wordsOf(command, 'en').includes(word));
  const lang = inSpanish ? { lang: 'es' as const } : {};

  switch (command.id) {
    case 'page':
    case 'clear':
      return { type: command.id, ...lang };
    case 'language': {
      if (!argument) return { type: 'language' };
      const value = LANG_WORDS.get(argument);
      return value ? { type: 'language', lang: value } : unknown;
    }
    case 'theme': {
      if (!argument) return { type: 'theme', ...lang };
      const theme = THEME_WORDS.get(argument);
      return theme ? { type: 'theme', ...lang, theme } : unknown;
    }
    default: {
      const detail = extensions.find(
        (each) => each.screen === command.id && reaches(each, argument),
      )?.id;
      return {
        type: 'show',
        screen: command.id,
        ...lang,
        ...(detail && { detail }),
      };
    }
  }
}

function reaches({ number, id }: Extension, word: string | undefined): boolean {
  return word === number || word === id;
}

function find(word: string): Command | undefined {
  return commands.find(
    (command) =>
      command.key === word ||
      LANGS.some((lang) => wordsOf(command, lang).includes(word)),
  );
}

function wordsOf({ name, aliases }: Command, lang: Lang): readonly string[] {
  return [normalize(name[lang]), ...aliases[lang]];
}

/** The rest of the word being typed, to offer it before the visitor finishes. */
export function complete(input: string, lang: Lang): string {
  const words = withoutAccents(input).trimStart().split(/\s+/);
  const typed = words.at(-1);
  if (!typed || words.length > 2) return '';

  const match = candidates(words, lang).find((candidate) =>
    withoutAccents(candidate).startsWith(typed),
  );
  return match?.slice(typed.length) ?? '';
}

/** What the last word can be: a command, or a job or project after its command. */
function candidates(words: readonly string[], lang: Lang): string[] {
  const [first = ''] = words;
  if (words.length === 2) {
    const command = find(first);
    return extensions
      .filter(({ screen }) => screen === command?.id)
      .map(({ id }) => id);
  }
  const names = [lang, ...LANGS].flatMap((each) =>
    commands.map(({ name }) => name[each]),
  );
  return [...names, ...extensions.map(({ id }) => id)];
}

/** The command the visitor probably meant, if the typo is small. */
function closest(word: string): Command | undefined {
  let best: { command: Command; distance: number } | undefined;
  for (const command of commands) {
    for (const name of LANGS.flatMap((lang) => wordsOf(command, lang))) {
      const distance = editDistance(word, name);
      const tolerated = Math.min(2, Math.floor(name.length / 3));
      if (distance <= tolerated && distance < (best?.distance ?? Infinity)) {
        best = { command, distance };
      }
    }
  }
  return best?.command;
}

/** Letters to add, remove or change to turn one word into the other. */
function editDistance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        (previous[j] ?? 0) + 1,
        (current[j - 1] ?? 0) + 1,
        (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length] ?? 0;
}
