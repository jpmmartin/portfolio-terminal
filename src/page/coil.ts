interface CoilOptions {
  x: number;
  /** Of the line that the loops rest on. */
  y: number;
  radius: number;
  /** The width of each loop: a stretched cord has them wider at its ends. */
  pitches: readonly number[];
}

/** Curves per loop. With fewer, the loops stop looking round. */
const STEPS = 6;

/** A telephone cord, as an SVG path that starts and ends on a straight line. */
export function coil({ x, y, radius, pitches }: CoilOptions) {
  const step = (2 * Math.PI) / STEPS;
  const lean = radius * 0.85;
  let path = `M${x} ${y}`;
  let start = x;
  for (const pitch of pitches) {
    // The point of the cord at an angle of the loop, and where it is heading.
    const advance = pitch / (2 * Math.PI);
    const at = (angle: number) => ({
      x: start + advance * angle + lean * Math.sin(angle),
      y: y - radius + radius * Math.cos(angle),
      dx: ((advance + lean * Math.cos(angle)) * step) / 3,
      dy: (-radius * Math.sin(angle) * step) / 3,
    });
    for (let index = 0; index < STEPS; index++) {
      const from = at(index * step);
      const to = at((index + 1) * step);
      path += `C${[
        from.x + from.dx,
        from.y + from.dy,
        to.x - to.dx,
        to.y - to.dy,
        to.x,
        to.y,
      ]
        .map((value) => Math.round(value * 10) / 10)
        .join(' ')}`;
    }
    start += pitch;
  }
  return { path, end: start };
}
