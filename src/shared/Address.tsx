import { Fragment } from 'react';

/**
 * An address that, when it does not fit, breaks after a slash or after its @.
 * Those places are hidden, or Chrome would read a space in them.
 */
export function Address({ text }: { text: string }) {
  return text.match(/[^/@]*[/@]|[^/@]+/g)?.map((part, index) => (
    <Fragment key={index}>
      <wbr aria-hidden="true" />
      <span className="nowrap" translate="no">
        {part}
      </span>
    </Fragment>
  ));
}
