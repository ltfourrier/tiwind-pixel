import type { ChangeEvent, FocusEvent, KeyboardEvent, Ref } from 'react';

/** The DOM attributes controlAttrs produces. */
export interface ControlAttrs<E extends HTMLElement> {
  id: string | undefined;
  name: string | undefined;
  value: string | undefined;
  defaultValue: string | undefined;
  placeholder: string | undefined;
  disabled: boolean | undefined;
  readOnly: boolean | undefined;
  required: boolean | undefined;
  autoComplete: string | undefined;
  autoFocus: boolean | undefined;
  onChange: ((event: ChangeEvent<E>) => void) | undefined;
  onBlur: ((event: FocusEvent<E>) => void) | undefined;
  onKeyDown: ((event: KeyboardEvent<E>) => void) | undefined;
  ref: Ref<E> | undefined;
  'aria-label': string | undefined;
  'aria-describedby': string | undefined;
  'aria-invalid': true | undefined;
}

/** Props shared by TextInput, TextArea and DateInput. Field sets id, describedBy, invalid and labelled. */
export interface TextControlProps<E extends HTMLElement> {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  /** Grey fill; text stays black. */
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  autoComplete?: string;
  autoFocus?: boolean;
  /** Shows the 2px blue border, as when the control has focus. */
  selected?: boolean;
  /** Border in ErrorColor until focused, and aria-invalid. Field sets it from its error. */
  invalid?: boolean;
  /** CSS width in px or a string. */
  width?: number | string;
  /** Needed when there is no placeholder or visible label. */
  ariaLabel?: string;
  /** ids of the elements that describe the control (hint, error). Field sets it. */
  describedBy?: string;
  /** True when a visible label names the control, so the placeholder is not used as its name. Field sets it. */
  labelled?: boolean;
  onChange?: (event: ChangeEvent<E>) => void;
  onBlur?: (event: FocusEvent<E>) => void;
  onKeyDown?: (event: KeyboardEvent<E>) => void;
  ref?: Ref<E>;
  className?: string;
}

/**
 * Attributes shared by every text control. A control inside a Field is named by the Field's label
 * (`labelled`), so the placeholder must not become its aria-label.
 */
export function controlAttrs<E extends HTMLElement>(props: TextControlProps<E>): ControlAttrs<E> {
  return {
    id: props.id,
    name: props.name,
    value: props.value,
    defaultValue: props.defaultValue,
    placeholder: props.placeholder,
    disabled: props.disabled,
    readOnly: props.readOnly,
    required: props.required,
    autoComplete: props.autoComplete,
    autoFocus: props.autoFocus,
    onChange: props.onChange,
    onBlur: props.onBlur,
    onKeyDown: props.onKeyDown,
    ref: props.ref,
    'aria-label': props.ariaLabel ?? (props.labelled ? undefined : props.placeholder),
    'aria-describedby': props.describedBy,
    'aria-invalid': props.invalid ? true : undefined,
  };
}
