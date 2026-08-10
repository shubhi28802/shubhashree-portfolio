"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/cn";
import { transition } from "@/lib/motion";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm text-body-sm font-medium whitespace-nowrap [transition-property:background-color,border-color,color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]";

const variants: Record<Variant, string> = {
  // Ember fill. `--accent-hover` raises contrast against the label rather than
  // washing it out, which an opacity-based hover would do in light mode.
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover",
  // `--border-strong` at rest: a bordered control needs a 3:1 boundary.
  secondary:
    "border border-border-strong bg-surface text-foreground hover:border-foreground-muted hover:bg-surface-elevated",
  ghost: "text-foreground-secondary hover:bg-surface hover:text-foreground",
};

/**
 * Disabled has to subtract from each variant, not replace it. A single shared
 * treatment gave the ghost button a background it never has at rest, making the
 * disabled one louder than the enabled one.
 */
const disabledVariants: Record<Variant, string> = {
  primary: "disabled:bg-surface-elevated disabled:text-foreground-muted",
  secondary:
    "disabled:border-border disabled:bg-transparent disabled:text-foreground-muted",
  ghost: "disabled:bg-transparent disabled:text-foreground-muted",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-4",
  lg: "h-11 px-5 text-body",
};

const MotionLink = motion.create(Link);

interface SharedProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = SharedProps & {
  href?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  "aria-label"?: string;
};

type LinkProps = SharedProps & {
  href: Route;
  external?: false;
  download?: never;
  disabled?: never;
  "aria-label"?: string;
};

type ExternalLinkProps = SharedProps & {
  href: string;
  external: true;
  download?: boolean | string;
  disabled?: never;
  "aria-label"?: string;
};

/**
 * Renders a `<button>`, a Next `Link`, or an external/`mailto`/`download`
 * anchor when `external` is set — never a div.
 *
 * The only motion is a 2% press. `whileTap` is used rather than CSS `:active`
 * because it fires reliably on touch, and it is dropped entirely under reduced
 * motion — `reducedMotion="user"` alone would remove the tween but still snap
 * the scale.
 */
export function Button(props: ButtonProps | LinkProps | ExternalLinkProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const prefersReducedMotion = useReducedMotion();
  const press = prefersReducedMotion ? undefined : { scale: 0.98 };
  // Primary gets a touch of lift on hover; secondary/ghost stay flatter.
  const hover =
    prefersReducedMotion || variant !== "primary"
      ? undefined
      : { scale: 1.015 };
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    if ("external" in props && props.external) {
      const isMailOrTel =
        props.href.startsWith("mailto:") || props.href.startsWith("tel:");
      const isDownload = Boolean(props.download);

      return (
        <motion.a
          href={props.href}
          download={props.download}
          target={isMailOrTel || isDownload ? undefined : "_blank"}
          rel={isMailOrTel || isDownload ? undefined : "noreferrer"}
          aria-label={props["aria-label"]}
          className={classes}
          whileHover={hover}
          whileTap={press}
          transition={transition.fast}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <MotionLink
        href={props.href}
        aria-label={props["aria-label"]}
        className={classes}
        whileHover={hover}
        whileTap={press}
        transition={transition.fast}
      >
        {children}
      </MotionLink>
    );
  }

  const { type = "button", onClick } = props as ButtonProps;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
      className={cn(
        classes,
        "disabled:pointer-events-none",
        disabledVariants[variant]
      )}
      whileHover={props.disabled ? undefined : hover}
      whileTap={props.disabled ? undefined : press}
      transition={transition.fast}
    >
      {children}
    </motion.button>
  );
}
