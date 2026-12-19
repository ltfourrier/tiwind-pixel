import type { CSSProperties } from 'react';

/** Inline style that may set CSS custom properties. */
export type StyleWithVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

/** A CSS length from a number of pixels or any CSS string. */
export function cssLength(value: number | string | undefined): string | undefined {
  return typeof value === 'number' ? `${value}px` : value;
}
