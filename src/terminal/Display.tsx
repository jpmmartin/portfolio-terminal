import { contact } from '../content/profile';
import { COLUMNS, dots } from './dots';

/** The one of a desk phone: the number and, for a moment, the key pressed. */
export function Display({ message }: { message: string | undefined }) {
  const { href, label } = contact.phone;
  return (
    <a className="display" href={href} aria-label={label}>
      <svg viewBox={`0 0 ${COLUMNS * 6 - 1} 7`} aria-hidden="true">
        <path key={message} d={dots(message ?? label)} />
      </svg>
    </a>
  );
}
