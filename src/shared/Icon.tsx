/** From Feather, MIT. The cover of the page has it too, much larger. */
export const HANDSET =
  'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z';

/** The GitHub mark comes from Octicons, MIT. */
const ICONS = {
  phone: { size: 24, path: HANDSET },
  email: {
    size: 24,
    path: 'M4 4.5h16A2.5 2.5 0 0 1 22.5 7v.4L12 13.6 1.5 7.4V7A2.5 2.5 0 0 1 4 4.5ZM1.5 10.2 12 16.4l10.5-6.2V17a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 17Z',
  },
  linkedin: {
    size: 24,
    path: 'M4.5 1.5h15a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3v-15a3 3 0 0 1 3-3ZM5.4 9.8v8.8h2.9V9.8ZM6.85 5.2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM10.3 9.8v8.8h2.9v-4.7c0-1.3.7-2 1.7-2s1.5.7 1.5 2v4.7h2.9v-5.3c0-2.5-1.3-3.8-3.3-3.8-1.3 0-2.2.6-2.8 1.5V9.8Z',
  },
  github: {
    size: 16,
    path: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z',
  },
  /** One of the people of the cover of the GitHub profile. */
  person: {
    size: 24,
    path: 'M12 1.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2.5 22.5a9.5 8.5 0 0 1 19 0Z',
  },
  contrast: {
    size: 24,
    path: 'M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm0 3v15a7.5 7.5 0 0 0 0-15Z',
  },
  printer: {
    size: 24,
    path: 'M6 2h12v5H6ZM3.5 8.5h17a2 2 0 0 1 2 2V18h-4v-4h-13v4h-4v-7.5a2 2 0 0 1 2-2ZM7.5 16h9v6h-9Z',
  },
  /** The twelve keys of a phone. */
  keypad: {
    size: 24,
    path: [1, 7, 13, 19]
      .flatMap((y) => [3, 10, 17].map((x) => `M${x} ${y}h4v4h-4z`))
      .join(''),
  },
} as const;

export type IconName = keyof typeof ICONS;

/** Decorative: whatever holds it says in words what it is. */
export function Icon({ name }: { name: IconName }) {
  const { size, path } = ICONS[name];
  return (
    <svg className="icon" viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <path fillRule="evenodd" d={path} />
    </svg>
  );
}
