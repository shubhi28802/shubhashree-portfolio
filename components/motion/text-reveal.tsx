"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Fragment } from "react";

import { cn } from "@/lib/cn";
import { duration, easing } from "@/lib/motion";
import { groupTokens, type HeadlineToken } from "@/lib/tokens";

/**
 * Word-by-word headline entrance.
 *
 * The rendered text is the same string either way — the wrapping spans carry no
 * roles and no aria, so the heading is still read as one continuous sentence.
 * Under reduced motion the words are simply printed.
 */
export function TextReveal({
  tokens,
  delay = 0,
  step = 0.055,
  className,
}: {
  tokens: readonly HeadlineToken[];
  delay?: number;
  step?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const words = groupTokens(tokens);

  const renderWord = (word: HeadlineToken[]) =>
    word.map((token, tokenIndex) => (
      <span key={tokenIndex} className={token.className}>
        {token.text}
      </span>
    ));

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {words.map((word, index) => (
          <Fragment key={index}>
            {index > 0 ? " " : null}
            {renderWord(word)}
          </Fragment>
        ))}
      </span>
    );
  }

  return (
    <span className={cn("inline", className)}>
      {words.map((word, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: "0.35em" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: duration.slow,
              ease: easing.entrance,
              delay: delay + index * step,
            }}
          >
            {renderWord(word)}
          </motion.span>
        </Fragment>
      ))}
    </span>
  );
}
