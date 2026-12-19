import { Children, cloneElement, type ReactElement, type ReactNode, useId } from 'react';
import { cx } from '../internal/cx';
import { Icon } from './Icon';

/** Props a Field gives the control inside it. */
export interface FieldControlProps {
  id?: string;
  describedBy?: string;
  invalid?: boolean;
  labelled?: boolean;
}

/** The hint and error lines under a control. The error line is always there, so it is announced. */
export function FieldNotes({
  hintId,
  hint,
  errorId,
  error,
}: {
  hintId: string;
  hint?: ReactNode;
  errorId: string;
  error?: ReactNode;
}): ReactElement {
  return (
    <>
      {hint ? (
        <p id={hintId} className="tp-control tp-field__hint">
          {hint}
        </p>
      ) : null}
      <p id={errorId} className="tp-control tp-field__error" aria-live="polite">
        {error ? <Icon name="error" /> : null}
        {error ? <span>{error}</span> : null}
      </p>
    </>
  );
}

export interface FieldProps {
  /** Label above the control. Leave it out around a Checkbox, which has its own. */
  label?: ReactNode;
  /** Help below the control, in MutedForeground. */
  hint?: ReactNode;
  /** Error below the control, in ErrorColor with the error icon; also marks the control invalid. */
  error?: ReactNode;
  /** One control: TextInput, TextArea, DateInput or Checkbox. */
  children: ReactElement<FieldControlProps>;
  /** id given to the control when it has none. Generated when omitted. */
  id?: string;
  className?: string;
}

/**
 * A label above one control, an optional hint and an error line below. It gives the control its
 * id, links the hint and the error, and marks the control invalid.
 */
export function Field({ label, hint, error, children, id, className }: FieldProps): ReactElement {
  const auto = useId();
  const child = Children.only(children);
  const controlId = child.props.id ?? id ?? `${auto}control`;
  const hintId = `${auto}hint`;
  const errorId = `${auto}error`;
  const describedBy =
    cx(child.props.describedBy, Boolean(error) && errorId, Boolean(hint) && hintId) || undefined;
  const control = cloneElement(child, {
    id: controlId,
    describedBy,
    invalid: child.props.invalid || Boolean(error),
    labelled: Boolean(label) || child.props.labelled,
  });
  return (
    <div className={cx('tp-field', className)}>
      {label ? (
        <label className="tp-control tp-field__label" htmlFor={controlId}>
          {label}
        </label>
      ) : null}
      {control}
      <FieldNotes hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}

export interface CheckboxGroupProps {
  /** Shown as the fieldset legend. */
  label: ReactNode;
  hint?: ReactNode;
  /** Error line in ErrorColor with the error icon. */
  error?: ReactNode;
  disabled?: boolean;
  /** Checkbox elements. */
  children?: ReactNode;
  id?: string;
  className?: string;
}

/** Several checkboxes under one label, with the same hint and error lines as a Field. */
export function CheckboxGroup({
  label,
  hint,
  error,
  disabled,
  children,
  id,
  className,
}: CheckboxGroupProps): ReactElement {
  const auto = useId();
  const hintId = `${auto}hint`;
  const errorId = `${auto}error`;
  return (
    <fieldset
      id={id}
      className={cx('tp-field tp-checkgroup', className)}
      disabled={disabled}
      aria-describedby={cx(Boolean(error) && errorId, Boolean(hint) && hintId) || undefined}
    >
      <legend className="tp-control tp-field__label">{label}</legend>
      <div className="tp-checkgroup__list">{children}</div>
      <FieldNotes hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </fieldset>
  );
}
