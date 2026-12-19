import type { FormEvent, ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';

export interface FormProps {
  /** Fields, checkbox groups, a Notice. */
  children?: ReactNode;
  /** Buttons at the end, right-aligned; the primary one last, with type="submit". */
  actions?: ReactNode;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  noValidate?: boolean;
  /** Maximum width in px or a string. Default: the container's width. */
  width?: number | string;
  /** Accessible name, when no visible heading is linked with labelledBy. */
  label?: string;
  labelledBy?: string;
  id?: string;
  className?: string;
}

/** Fields stacked space-16 apart, with an optional row of buttons at the end, right-aligned. */
export function Form({
  children,
  actions,
  onSubmit,
  noValidate,
  width,
  label,
  labelledBy,
  id,
  className,
}: FormProps): ReactElement {
  return (
    <form
      id={id}
      className={cx('tp-form', className)}
      onSubmit={onSubmit}
      noValidate={noValidate}
      aria-label={label}
      aria-labelledby={labelledBy}
      style={width !== undefined ? { maxWidth: width } : undefined}
    >
      {children}
      {actions ? <div className="tp-form__actions">{actions}</div> : null}
    </form>
  );
}
