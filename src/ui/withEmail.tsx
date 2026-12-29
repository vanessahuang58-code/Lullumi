import { Fragment } from 'react';
import { Text as PlainText } from 'react-native';

/**
 * Splits text at each "@" into its own piece, so our host doesn't rewrite the
 * email address in the served page (it hides addresses it finds behind a
 * script, which breaks reading the page without one). Readers see it whole.
 */
export function withEmail(text: string) {
  const [first, ...rest] = text.split('@');
  return (
    <>
      {first}
      {rest.map((after, i) => (
        <Fragment key={i}>
          <PlainText>@</PlainText>
          {after}
        </Fragment>
      ))}
    </>
  );
}
