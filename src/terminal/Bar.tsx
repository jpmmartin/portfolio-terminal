import type { ReactNode, RefObject } from 'react';
import { contact } from '../content/profile';
import type { Lang } from '../content/types';
import { ui } from '../content/ui';
import { Icon } from '../shared/Icon';

interface BarProps {
  lang: Lang;
  /** The id of the dial pad, and whether it is open. */
  padId: string;
  padOpen: boolean;
  toggleRef: RefObject<HTMLButtonElement | null>;
  onToggle: () => void;
  /** The prompt. */
  children: ReactNode;
}

/**
 * On a computer, only the prompt. On a phone it is what stays in sight while
 * reading: the button that brings the keys back, the prompt, and both ways to
 * reach the person.
 */
export function Bar({
  lang,
  padId,
  padOpen,
  toggleRef,
  onToggle,
  children,
}: BarProps) {
  return (
    <section className="bar" aria-label={ui.commandLine[lang]}>
      <button
        ref={toggleRef}
        type="button"
        className="toggle"
        aria-expanded={padOpen}
        aria-controls={padId}
        onClick={onToggle}
      >
        <Icon name="keypad" /> {ui.keys[lang]}
      </button>
      {children}
      <a href={`mailto:${contact.email}`} aria-label={ui.email[lang]}>
        <Icon name="email" />
      </a>
      <a href={contact.phone.href} aria-label={ui.phone[lang]}>
        <Icon name="phone" />
      </a>
    </section>
  );
}
