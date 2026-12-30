import type { Localized } from './content/types';

/** Every bilingual text of a tree of data, for the tests that go over them. */
export function texts(value: unknown): Localized[] {
  if (typeof value !== 'object' || value === null) return [];
  if ('en' in value && 'es' in value) return [value as Localized];
  return Object.values(value).flatMap(texts);
}
