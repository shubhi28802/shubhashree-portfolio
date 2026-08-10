import { Fragment } from "react";

import { groupTokens, type HeadlineToken } from "@/lib/tokens";

/**
 * Renders emphasis tokens without motion, for headlines below the fold.
 *
 * The spans stay `inline` rather than `inline-block` — nothing here is
 * transformed, and atomic inlines break `text-wrap: balance`. Attached tokens
 * still hold to their word because there is no whitespace between them.
 *
 * The spans carry no roles or aria, so the heading is still announced as one
 * continuous sentence.
 */
export function RichText({ tokens }: { tokens: readonly HeadlineToken[] }) {
  return (
    <>
      {groupTokens(tokens).map((word, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <span>
            {word.map((token, tokenIndex) => (
              <span key={tokenIndex} className={token.className}>
                {token.text}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}
