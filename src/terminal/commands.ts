import { experience } from '../content/experience';
import { projects } from '../content/projects';
import type { Lang, Localized } from '../content/types';

export type ScreenId =
  | 'menu'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'leadership'
  | 'education'
  | 'contact';

export type CommandId = ScreenId | 'page' | 'theme' | 'language' | 'clear';

export type Key =
  '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '*' | '0' | '#';

export interface Command {
  readonly id: CommandId;
  /** Its key on the dial pad, and what the pad says under it. */
  readonly key: Key;
  readonly label: Localized;
  /** What the visitor types. Both languages always work, whichever is active. */
  readonly name: Localized;
  readonly summary: Localized;
  /** Other words that work, without accents. */
  readonly aliases: Readonly<Record<Lang, readonly string[]>>;
}

/** In the order of a phone's keys. */
export const commands: readonly Command[] = [
  {
    id: 'about',
    key: '1',
    label: { en: 'About', es: 'Perfil' },
    name: { en: 'about', es: 'perfil' },
    summary: { en: 'Who I am and what I do', es: 'Quién soy y qué hago' },
    aliases: {
      en: ['whoami'],
      es: ['sobre', 'sobre-mi', 'sobremi', 'acerca', 'quien'],
    },
  },
  {
    id: 'experience',
    key: '2',
    label: { en: 'Experience', es: 'Experiencia' },
    name: { en: 'experience', es: 'experiencia' },
    summary: {
      en: 'Where I’ve worked since 2017',
      es: 'Dónde he trabajado desde 2017',
    },
    aliases: { en: ['exp', 'work', 'jobs'], es: ['trabajo', 'trabajos'] },
  },
  {
    id: 'leadership',
    key: '3',
    label: { en: 'Leadership', es: 'Liderazgo' },
    name: { en: 'leadership', es: 'liderazgo' },
    summary: { en: 'How I lead a team', es: 'Cómo lidero un equipo' },
    aliases: { en: ['lead'], es: ['lider'] },
  },
  {
    id: 'projects',
    key: '4',
    label: { en: 'Projects', es: 'Proyectos' },
    name: { en: 'projects', es: 'proyectos' },
    summary: {
      en: 'My public code on GitHub',
      es: 'Mi código público en GitHub',
    },
    aliases: { en: ['project'], es: ['proyecto'] },
  },
  {
    id: 'skills',
    key: '5',
    label: { en: 'Skills', es: 'Habilidades' },
    name: { en: 'skills', es: 'habilidades' },
    summary: { en: 'What I build with', es: 'Las tecnologías que uso' },
    aliases: { en: ['skill', 'stack'], es: ['tecnologias'] },
  },
  {
    id: 'education',
    key: '6',
    label: { en: 'Education', es: 'Educación' },
    name: { en: 'education', es: 'educación' },
    summary: { en: 'Degree and languages', es: 'Carrera e idiomas' },
    aliases: {
      en: ['degree', 'languages'],
      es: ['formacion', 'estudios', 'carrera', 'idiomas'],
    },
  },
  {
    id: 'page',
    key: '7',
    label: { en: 'Résumé', es: 'Currículum' },
    name: { en: 'resume', es: 'currículum' },
    summary: {
      en: 'Everything on one page, to read or print',
      es: 'Todo en una sola página, para leer o imprimir',
    },
    aliases: {
      en: ['page', 'website', 'web', 'site', 'cv', 'pdf', 'print'],
      es: ['pagina', 'sitio', 'curriculo', 'imprimir'],
    },
  },
  {
    id: 'theme',
    key: '8',
    label: { en: 'Theme', es: 'Tema' },
    name: { en: 'theme', es: 'tema' },
    summary: { en: 'Light or dark', es: 'Claro u oscuro' },
    aliases: { en: ['mode'], es: ['modo'] },
  },
  {
    id: 'language',
    key: '9',
    label: { en: 'Español', es: 'English' },
    name: { en: 'language', es: 'idioma' },
    summary: { en: 'Pasar a español', es: 'Switch to English' },
    aliases: { en: ['lang'], es: [] },
  },
  {
    id: 'menu',
    key: '*',
    label: { en: 'Menu', es: 'Menú' },
    name: { en: 'menu', es: 'menú' },
    summary: { en: 'Repeat these options', es: 'Repetir estas opciones' },
    aliases: { en: ['help', '?', 'ls'], es: ['ayuda'] },
  },
  {
    id: 'contact',
    key: '0',
    label: { en: 'Contact', es: 'Contacto' },
    name: { en: 'contact', es: 'contacto' },
    summary: { en: 'Reach a human: me', es: 'Hablar con una persona: conmigo' },
    aliases: {
      en: ['email', 'phone', 'call', 'hire', 'github', 'linkedin'],
      es: ['correo', 'telefono', 'llamar', 'contratar'],
    },
  },
  {
    id: 'clear',
    key: '#',
    label: { en: 'Clear', es: 'Limpiar' },
    name: { en: 'clear', es: 'limpiar' },
    summary: { en: 'Clear the screen', es: 'Limpiar la pantalla' },
    aliases: { en: ['cls'], es: ['borrar'] },
  },
];

/** A job or a project, with the extension that reaches it, as in an office. */
export interface Extension {
  readonly number: string;
  readonly id: string;
  /** As the list shows it: `La Subasta Cubana`. */
  readonly name: string;
  readonly screen: ScreenId;
}

/** 201, 202… for the jobs, which are on key 2; 401, 402… for the projects. */
export const extensions: readonly Extension[] = [
  ...extensionsOf(
    'experience',
    experience.map(({ id, company }) => ({ id, name: company })),
  ),
  ...extensionsOf('projects', projects),
];

/**
 * How long the key just pressed can still be part of an extension, in
 * milliseconds. The display shows it for as long.
 */
export const KEY_TIME = 1500;

function extensionsOf(
  screen: ScreenId,
  items: readonly { id: string; name: string }[],
): Extension[] {
  const key = commands.find(({ id }) => id === screen)?.key ?? '';
  return items.map(({ id, name }, index) => ({
    number: `${key}${String(index + 1).padStart(2, '0')}`,
    id,
    name,
    screen,
  }));
}
