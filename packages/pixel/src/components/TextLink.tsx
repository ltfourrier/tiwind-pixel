import type { MouseEvent, ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';

export interface TextLinkProps {
  /** Renders a link. Without it, a button that looks like a link. */
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Buttons only. */
  disabled?: boolean;
  /** aria-current, for a link to the page on show. */
  current?: 'page' | 'location' | 'true';
  ariaLabel?: string;
  children: ReactNode;
  id?: string;
  className?: string;
}

/** Underlined text in PrimaryAccentColor: a link, or a button that looks like one. */
export function TextLink({
  href,
  target,
  rel,
  onClick,
  disabled,
  current,
  ariaLabel,
  children,
  id,
  className,
}: TextLinkProps): ReactElement {
  const shared = {
    id,
    className: cx('tp-link', className),
    'aria-label': ariaLabel,
    'aria-current': current,
    onClick,
  };
  if (href != null) {
    return (
      <a {...shared} href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }
  return (
    <button {...shared} type="button" disabled={disabled}>
      {children}
    </button>
  );
}
