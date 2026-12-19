import type { ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';

export interface TagProps {
  /** "neutral": outlined. "attention": filled in PrimaryForeground. Default "neutral". */
  tone?: 'neutral' | 'attention';
  /** One or two words. */
  children: ReactNode;
  className?: string;
}

/** A one- or two-word state, never interactive. The two tones differ in lightness, not hue. */
export function Tag({ tone = 'neutral', children, className }: TagProps): ReactElement {
  return (
    <span
      className={cx('tp-control tp-tag', tone === 'attention' && 'tp-tag--attention', className)}
    >
      {children}
    </span>
  );
}
