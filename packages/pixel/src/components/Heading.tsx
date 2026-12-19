import type { ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';

export interface HeadingProps {
  /** 1: screen title (h1, screen-title). 2: section heading (h2, section-title over a rule). Default 1. */
  level?: 1 | 2;
  children: ReactNode;
  id?: string;
  className?: string;
}

/** Screen titles (level 1) and section headings over a 1px rule (level 2). */
export function Heading({ level = 1, children, id, className }: HeadingProps): ReactElement {
  const H = level === 2 ? 'h2' : 'h1';
  return (
    <H
      id={id}
      className={cx(
        level === 2 ? 'tp-section-title' : 'tp-screen-title',
        `tp-heading tp-heading--${level === 2 ? 2 : 1}`,
        className,
      )}
    >
      {children}
    </H>
  );
}
