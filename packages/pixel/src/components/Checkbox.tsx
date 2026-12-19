import type { ChangeEvent, ReactElement, ReactNode, Ref } from 'react';
import { cx } from '../internal/cx';

export interface CheckboxProps {
  /** Text beside the box; part of the click area. */
  label?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  /** Shows the focus outline, for documentation. */
  selected?: boolean;
  /** Box border in ErrorColor, and aria-invalid. */
  invalid?: boolean;
  required?: boolean;
  autoFocus?: boolean;
  name?: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  describedBy?: string;
  ref?: Ref<HTMLInputElement>;
  className?: string;
}

/**
 * A 16px checkbox with a 1px tick on the pixel grid, and its label beside it as part of the click
 * area. The native input sits over the box, invisible, so the browser keeps the behaviour.
 */
export function Checkbox({
  label,
  disabled,
  selected,
  invalid,
  describedBy,
  className,
  autoFocus,
  ...input
}: CheckboxProps): ReactElement {
  return (
    <label
      className={cx(
        'tp-control tp-checkbox',
        disabled && 'is-disabled',
        selected && 'is-selected',
        className,
      )}
    >
      <input
        {...input}
        // biome-ignore lint/a11y/noAutofocus: opt-in, such as an acknowledgement in a Dialog.
        autoFocus={autoFocus}
        type="checkbox"
        className="tp-checkbox__input"
        disabled={disabled}
        aria-describedby={describedBy}
        aria-invalid={invalid ? true : undefined}
      />
      <span className="tp-checkbox__box" aria-hidden="true">
        {/* biome-ignore lint/a11y/noSvgWithoutTitle: decorative, inside an aria-hidden box. */}
        <svg
          className="tp-checkbox__tick"
          width={16}
          height={16}
          viewBox="0 0 16 16"
          focusable="false"
        >
          <path d="M4 8L7 11L12 6" transform="translate(0.5 0.5)" />
        </svg>
      </span>
      {label != null ? <span className="tp-checkbox__label">{label}</span> : null}
    </label>
  );
}
