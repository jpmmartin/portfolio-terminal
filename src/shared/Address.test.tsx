import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Address } from './Address';

it('shows the whole address, in pieces that end in a slash or an @', () => {
  const { container } = render(<Address text="@me/you@site.com//a" />);
  const pieces = [...container.querySelectorAll('.nowrap')];
  expect(pieces.map((piece) => piece.textContent)).toEqual([
    '@',
    'me/',
    'you@',
    'site.com/',
    '/',
    'a',
  ]);
});
