/**
 * Headlines that need typographic emphasis inside them.
 *
 * Copy stays in `content/` as data even when one word is set in a different
 * face — the alternative is a sentence split across JSX, which puts the wording
 * in one place and the decision about which word carries emphasis in another.
 */

export interface HeadlineToken {
  text: string;
  className?: string;
  /** Joins the previous word instead of starting a new one, e.g. punctuation. */
  attached?: boolean;
}

/**
 * Groups tokens into words so punctuation marked `attached` stays with the word
 * it belongs to — it should never wrap onto its own line or, in the animated
 * case, fly in separately.
 */
export function groupTokens(
  tokens: readonly HeadlineToken[]
): HeadlineToken[][] {
  const words: HeadlineToken[][] = [];

  for (const token of tokens) {
    if (token.attached && words.length > 0) {
      words[words.length - 1].push(token);
    } else {
      words.push([token]);
    }
  }

  return words;
}

/** The plain sentence, for metadata and for reduced-motion rendering. */
export function tokensToText(tokens: readonly HeadlineToken[]): string {
  return groupTokens(tokens)
    .map((word) => word.map((token) => token.text).join(""))
    .join(" ");
}
