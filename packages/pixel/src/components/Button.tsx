import type { MouseEvent, ReactElement, ReactNode, Ref } from 'react';
import { cx } from '../internal/cx';

export interface ButtonProps {
  id?: string;
  /** Focuses the button on mount, and is where a Dialog puts focus when it opens. */
  autoFocus?: boolean;
  /** "default": light fill, black text. "primary": blue fill, light text. Default "default". */
  variant?: 'default' | 'primary';
  /** Native button type. Default "button". */
  type?: 'button' | 'submit' | 'reset';
  /** Grey fill; text stays black in both variants. */
  disabled?: boolean;
  /** Shows the 2px blue border, as when the button has keyboard focus. */
  selected?: boolean;
  /** Shows the pressed fill without a click, for documentation. */
  pressed?: boolean;
  /** CSS width in px or a string. Default: fits the label. */
  width?: number | string;
  /** Needed when the label is not text. */
  ariaLabel?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** The label: a short sentence-case verb, e.g. "Save". */
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
  className?: string;
}

/** Push button in the text input's box: 24px tall, 1px black hairline, 2px corners. */
export function Button({
  variant = 'default',
  type = 'button',
  selected,
  pressed,
  width,
  ariaLabel,
  autoFocus,
  className,
  children,
  ...rest
}: ButtonProps): ReactElement {
  return (
    <button
      {...rest}
      // biome-ignore lint/a11y/noAutofocus: opt-in, as a Dialog's Cancel button.
      autoFocus={autoFocus}
      data-tp-autofocus={autoFocus ? '' : undefined}
      type={type}
      aria-label={ariaLabel}
      className={cx(
        'tp-control tp-button',
        `tp-button--${variant === 'primary' ? 'primary' : 'default'}`,
        selected && 'is-selected',
        pressed && 'is-pressed',
        className,
      )}
      style={width !== undefined ? { width } : undefined}
    >
      {children}
    </button>
  );
}
