import { describe, expect, it } from 'vitest';
import { commands, extensions } from './commands';
import { complete, interpret } from './interpret';

describe('interpret', () => {
  it('runs a command by its name, an alias or its key', () => {
    const expected = { type: 'show', screen: 'experience' };
    expect(interpret('experience')).toEqual(expected);
    expect(interpret('exp')).toEqual(expected);
    expect(interpret('2')).toEqual(expected);
    expect(interpret('github')).toMatchObject({ screen: 'contact' });
  });

  it('goes on in Spanish after a word that is only Spanish', () => {
    for (const word of [
      'experiencia',
      'ayuda',
      'sobre mí',
      'teléfono',
      '¿quién eres?',
      'modo oscuro',
      'currículum',
      'limpiar',
      'menú',
    ]) {
      expect(interpret(word), word).toHaveProperty('lang', 'es');
    }
  });

  it('keeps the language after a word that works in both', () => {
    for (const word of ['help', 'skills', 'menu', 'résumé', 'cv', '2']) {
      expect(interpret(word), word).not.toHaveProperty('lang');
    }
  });

  it('ignores case, accents and extra spaces', () => {
    const expected = { type: 'show', screen: 'education' };
    expect(interpret('  EDUCATION ')).toMatchObject(expected);
    expect(interpret('Educación')).toMatchObject(expected);
    expect(interpret('formacion')).toMatchObject(expected);
    expect(interpret('¡Formación!')).toMatchObject(expected);
  });

  it('switches to the other language, or to the one asked for', () => {
    expect(interpret('9')).toEqual({ type: 'language' });
    expect(interpret('lang')).toEqual({ type: 'language' });
    expect(interpret('lang es')).toEqual({ type: 'language', lang: 'es' });
    expect(interpret('idioma  inglés')).toEqual({
      type: 'language',
      lang: 'en',
    });
    expect(interpret('Español')).toEqual({ type: 'language', lang: 'es' });
  });

  it('switches the theme, or sets the one asked for', () => {
    expect(interpret('theme')).toEqual({ type: 'theme' });
    expect(interpret('tema claro')).toMatchObject({ theme: 'light' });
    expect(interpret('modo oscuro')).toMatchObject({ theme: 'dark' });
    expect(interpret('theme dark')).toEqual({ type: 'theme', theme: 'dark' });
  });

  it('shows one job or project, and the whole list if it does not exist', () => {
    const job = { screen: 'experience', detail: 'zonitel' };
    expect(interpret('experience zonitel')).toMatchObject(job);
    expect(interpret('Zonitel')).toMatchObject(job);
    expect(interpret('201')).toMatchObject(job);
    expect(interpret('experience 201')).toMatchObject(job);
    expect(interpret('proyectos MerchantFlow')).toMatchObject({
      screen: 'projects',
      detail: 'merchantflow',
    });
    expect(interpret('experience nowhere')).not.toHaveProperty('detail');
    expect(interpret('experience merchantflow')).not.toHaveProperty('detail');
    expect(interpret('299')).toMatchObject({ type: 'unknown' });
  });

  it('does not guess a language or a theme that it does not have', () => {
    for (const line of ['lang fr', 'theme blue', 'tema azul']) {
      expect(interpret(line)).toEqual({ type: 'unknown', input: line });
    }
  });

  it('does not take what every object has for a command', () => {
    for (const word of [
      '__proto__',
      'constructor',
      'lang constructor',
      'theme constructor',
    ]) {
      expect(interpret(word)).toMatchObject({ type: 'unknown', input: word });
    }
  });

  it('does nothing on an empty line', () => {
    expect(interpret('   ')).toEqual({ type: 'nothing' });
  });

  it('suggests the closest command after a small typo, and only then', () => {
    expect(interpret('experince')).toMatchObject({
      type: 'unknown',
      input: 'experince',
      suggestion: { id: 'experience' },
    });
    expect(interpret('proyetos')).toMatchObject({
      suggestion: { id: 'projects' },
    });
    expect(interpret('make coffee')).toEqual({
      type: 'unknown',
      input: 'make coffee',
    });
  });

  it('gives every word to exactly one command, job or project', () => {
    const words = [
      ...commands.flatMap(({ key, name, aliases }) => [
        ...new Set([key, name.en, name.es, ...aliases.en, ...aliases.es]),
      ]),
      ...extensions.flatMap(({ number, id }) => [number, id]),
    ];
    expect(new Set(words).size).toBe(words.length);
    for (const word of words) {
      expect(interpret(word).type, word).not.toBe('unknown');
    }
  });
});

describe('complete', () => {
  it('offers the rest of the name, in the active language first', () => {
    expect(complete('exp', 'en')).toBe('erience');
    expect(complete('exp', 'es')).toBe('eriencia');
    expect(complete('pro', 'es')).toBe('yectos');
    expect(complete('educacio', 'es')).toBe('n');
    expect(complete('educació', 'es')).toBe('n');
  });

  it('still knows the names of the other language', () => {
    expect(complete('habi', 'en')).toBe('lidades');
  });

  it('completes the job or project, by itself or after its command', () => {
    expect(complete('zon', 'en')).toBe('itel');
    expect(complete('experience zo', 'en')).toBe('nitel');
    expect(complete('proyectos mer', 'en')).toBe('chantflow');
    expect(complete('skills zo', 'en')).toBe('');
    expect(complete('nothing zo', 'en')).toBe('');
  });

  it('offers nothing for an empty, finished or unknown word', () => {
    expect(complete('', 'en')).toBe('');
    expect(complete('skills', 'en')).toBe('');
    expect(complete('skills ', 'en')).toBe('');
    expect(complete('xyz', 'en')).toBe('');
  });
});
