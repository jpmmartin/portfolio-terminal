import { HANDSET } from '../shared/Icon';
import { KeySymbol } from '../shared/KeySymbol';
import { dots } from '../terminal/dots';
import { coil } from './coil';

// The drawings of the cover of the GitHub profile: white, with a thick outline.
// All of them are decorative, and hidden from screen readers.

/** The waves over the handset, from Lucide, which goes on from Feather. ISC. */
const RINGING = 'M14.05 2a9 9 0 0 1 8 7.94M14.05 6A5 5 0 0 1 18 10';

const WIDE = coil({
  x: 0,
  y: 332,
  radius: 15,
  pitches: [30, 27, 25, 24, 24, 25, 27, 30],
});
const NARROW = coil({
  x: 0,
  y: 84,
  radius: 12,
  pitches: [22, 19, 17, 17, 17, 19, 22],
});

/**
 * The handset, off the hook. Its cord goes on down the page as the line that
 * joins the jobs, and ends in the telephone at the bottom.
 */
export function Handset() {
  return (
    <div className="handset" aria-hidden="true">
      <svg className="when-wide" viewBox="0 0 300 335">
        <path d={`${WIDE.path}C284 332 300 268 224 209`} />
        <g transform="scale(10.4)" strokeWidth={6 / 10.4}>
          <path className="filled" d={HANDSET} />
          <path d={RINGING} />
        </g>
      </svg>
      <svg className="when-narrow" viewBox="0 0 250 96">
        <path d={`${NARROW.path}C190 84 214 84 214 70`} />
        <g transform="translate(150 -2) scale(3.7)" strokeWidth={5 / 3.7}>
          <path className="filled" d={HANDSET} />
          <path d={RINGING} />
        </g>
      </svg>
    </div>
  );
}

export function People() {
  return (
    <svg className="people" viewBox="-116 -68 232 160" aria-hidden="true">
      <circle cx="-62" cy="-38" r="25" />
      <path d="M-108 88V64a46 46 0 0 1 92 0v24Z" />
      <circle cx="62" cy="-38" r="25" />
      <path d="M16 88V64a46 46 0 0 1 92 0v24Z" />
      <circle cy="-28" r="33" />
      <path d="M-60 88V74a60 60 0 0 1 120 0v14Z" />
    </svg>
  );
}

/** The keys of the terminal, on the telephone where the cord ends. */
export function Telephone() {
  return (
    <span className="telephone" aria-hidden="true">
      <svg viewBox="0 0 47 7">
        <path d={dots('TERMINAL')} />
      </svg>
      {[...'123456789*0#'].map((key) => (
        <span key={key}>
          <KeySymbol symbol={key} />
        </span>
      ))}
    </span>
  );
}
