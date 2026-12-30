import { Fragment } from 'react';

/** An address that, when it does not fit, breaks after a slash or after its @. */
export function Address({ text }: { text: string }) {
  return text.match(/[^/@]*[/@]|[^/@]+/g)?.map((part, index) => (
    <Fragment key={index}>
      <wbr />
      <span className="nowrap">{part}</span>
    </Fragment>
  ));
}
