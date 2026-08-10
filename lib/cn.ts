type ClassValue = string | false | null | undefined;

/**
 * Joins conditional class names. No dependency — composition is controlled.
 * Accepts one level of nesting so a variant can group related classes.
 */
export function cn(...values: (ClassValue | ClassValue[])[]): string {
  return values
    .flat()
    .filter((value): value is string => Boolean(value))
    .join(" ");
}
