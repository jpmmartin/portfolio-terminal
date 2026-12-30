import { describe, expect, it } from 'vitest';
import { texts } from '../test-texts';
import { experience } from './experience';
import { formatPeriod } from './format';
import * as profile from './profile';
import { pluginsNote, projects } from './projects';
import { descriptions } from './site';
import { leadershipOnPaper, skills } from './skills';
import { ui } from './ui';

describe('content', () => {
  const all = texts([
    experience,
    projects,
    pluginsNote,
    skills,
    leadershipOnPaper,
    descriptions,
    ui,
    ...Object.values(profile),
  ]);

  it('has no empty text in either language', () => {
    expect(all.length).toBeGreaterThan(80);
    for (const { en, es } of all) {
      expect(en.trim(), `next to "${es}"`).not.toBe('');
      expect(es.trim(), `next to "${en}"`).not.toBe('');
    }
  });

  it('makes the same things stand out in both languages', () => {
    for (const { en, es } of all) {
      const marks = en.split('**').length;
      expect(marks % 2, `unbalanced ** in "${en}"`).toBe(1);
      expect(es.split('**').length, es).toBe(marks);
    }
  });

  it('keeps every figure the same in both languages', () => {
    const figures = (text: string) =>
      (text.match(/\d[\d,.]*\d|\d/g) ?? []).sort();
    for (const { en, es } of all) expect(figures(es), en).toEqual(figures(en));
  });
});

describe('formatPeriod', () => {
  it('writes months when they are known, and the current job as present', () => {
    const current = { start: '2020-11' } as const;
    expect(formatPeriod(current, 'en')).toBe('Nov 2020 – Present');
    expect(formatPeriod(current, 'es')).toBe('nov 2020 – actualidad');
    expect(formatPeriod({ start: '2022', end: '2023' }, 'es')).toBe(
      '2022 – 2023',
    );
    expect(formatPeriod({ start: '2024-06', end: '2024-11' }, 'en')).toBe(
      'Jun 2024 – Nov 2024',
    );
  });
});
