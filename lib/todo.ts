/**
 * Marker for content that has not been supplied yet.
 *
 * Nothing about the work is invented. Where a real value is missing, the data
 * carries a TODO instead of a plausible-looking placeholder, and the UI renders
 * it as a visible marker so an unfilled field cannot quietly ship looking like
 * real content.
 */

export interface Todo {
  readonly __todo: string;
}

export type Provided<T> = T | Todo;

export function TODO(note: string): Todo {
  return { __todo: note };
}

export function isTodo(value: unknown): value is Todo {
  return typeof value === "object" && value !== null && "__todo" in value;
}
