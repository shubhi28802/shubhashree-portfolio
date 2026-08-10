import type { Transition } from "framer-motion";

/**
 * Motion tokens.
 *
 * CSS mirrors live in `app/globals.css` (ms). Framer consumers use seconds.
 * Keep the two declarations in sync.
 */

export const durationMs = {
  /** Immediate feedback: presses, toggles, small state flips. */
  fast: 150,
  /** Hover and focus affordances. */
  hover: 200,
  /** Default UI transition. */
  standard: 300,
  /** Route/page-level transitions. */
  page: 400,
  /** Slow editorial movement. */
  slow: 600,
  /** Scroll-triggered content reveals. */
  reveal: 800,
  /** Large editorial headings / system visuals. */
  editorial: 900,
  /** Theme swap crossfade. */
  theme: 240,
} as const;

export type DurationToken = keyof typeof durationMs;

/** Seconds, for Framer Motion. Derived so no value is written twice. */
export const duration = Object.fromEntries(
  Object.entries(durationMs).map(([token, ms]) => [token, ms / 1000])
) as Record<DurationToken, number>;

type CubicBezier = [number, number, number, number];

export const easing = {
  /** Primary curve: decisive start, long settle. Reveals, hovers, exits. */
  standard: [0.22, 1, 0.36, 1],
  /** Symmetric curve for things that move in and back out again. */
  emphasized: [0.65, 0, 0.35, 1],
  /** Softest entrance, for large editorial elements. */
  entrance: [0.16, 1, 0.3, 1],
} satisfies Record<string, CubicBezier>;

export type EasingToken = keyof typeof easing;

/**
 * Travel distances in pixels. Deliberately small — large travel reads as a
 * template, small travel with long easing reads as considered.
 */
export const distance = {
  /** Vertical offset for scroll reveals. */
  rise: 16,
  /** Horizontal offset for directional transitions. */
  slide: 12,
  /** Arrow/icon shift on hover. */
  nudge: 4,
  /** Maximum pointer-follow displacement for Magnetic. */
  magnet: 8,
  /** Maximum scroll parallax offset — keep usage well below this. */
  parallax: 24,
} as const;

/** Ready-made transitions so durations and curves are paired consistently. */
export const transition = {
  fast: { duration: duration.fast, ease: easing.standard },
  hover: { duration: duration.hover, ease: easing.standard },
  standard: { duration: duration.standard, ease: easing.standard },
  page: { duration: duration.page, ease: easing.emphasized },
  slow: { duration: duration.slow, ease: easing.entrance },
  reveal: { duration: duration.reveal, ease: easing.entrance },
  editorial: { duration: duration.editorial, ease: easing.entrance },
} satisfies Record<string, Transition>;

/**
 * Scroll-reveal rhythms. Pages pick a personality; components pick a rhythm.
 * Avoid inventing ad-hoc durations at call sites.
 */
export const revealRhythm = {
  /** Quiet headings — About, Experience, case-study section titles. */
  editorial: { y: distance.rise, duration: duration.editorial },
  /** Supporting copy — fast fade, little or no travel. */
  body: { y: 0, duration: duration.slow },
  /** Large media / covers. */
  visual: { y: 24, duration: duration.editorial },
  /** Metric tiles — pair with a tight RevealGroup step. */
  metrics: { y: 8, duration: duration.slow },
} as const;

export type RevealRhythm = keyof typeof revealRhythm;

/** Spring for Magnetic recovery — fast settle, no bounce. */
export const magneticSpring = {
  stiffness: 280,
  damping: 28,
  mass: 0.45,
} as const;
