export const LANGS = ['en', 'es'] as const;

export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'en';

/**
 * A text in every language of the site. A missing translation does not compile.
 * What goes between `**` stands out: the few figures worth remembering.
 */
export type Localized = Readonly<Record<Lang, string>>;

/** A month (`2024-11`) or, when the month is not known, only the year (`2022`). */
export type CalendarDate = `${number}-${number}` | `${number}`;

/** What a number says about a job: `200+` and `tenants`. */
export interface Figure {
  readonly value: Localized;
  readonly label: Localized;
}

export interface Job {
  /** What the visitor types to see this one: `zonitel`. */
  readonly id: string;
  readonly company: string;
  readonly url?: string;
  readonly role: Localized;
  readonly location?: string;
  readonly contract?: true;
  readonly start: CalendarDate;
  /** Left out while the job is current. */
  readonly end?: CalendarDate;
  /** Something the dates alone do not tell. */
  readonly note?: Localized;
  readonly summary: Localized;
  /** The size of the work, in sight even before the job is opened. */
  readonly figures?: readonly Figure[];
  readonly highlights: readonly Localized[];
  readonly stack: readonly string[];
}

export interface Project {
  /** What the visitor types to see this one: `merchantflow`. */
  readonly id: string;
  readonly name: string;
  readonly summary: Localized;
  readonly highlights: readonly Localized[];
  readonly stack: readonly string[];
  readonly repo: string;
  /** Composer package, for the projects published on Packagist. */
  readonly composer?: string;
  readonly license?: Localized;
  /** What a visitor has to know before trying it. */
  readonly caveat?: Localized;
}

export interface SkillGroup {
  readonly id: string;
  readonly name: Localized;
  /** Most are proper names, the same in every language. */
  readonly skills: readonly (string | Localized)[];
}

export interface LeadershipArea {
  readonly name: Localized;
  readonly text: Localized;
}
