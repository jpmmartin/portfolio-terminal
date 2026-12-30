import { Fragment } from 'react';

/** A web address that, when it does not fit, breaks after a slash. */
export function Address({ text }: { text: string }) {
  return text.split('/').map((part, index) => (
    <Fragment key={index}>
      {index > 0 && '/'}
      <wbr />
      <span className="nowrap">{part}</span>
    </Fragment>
  ));
}
