import type { ReactElement, SyntheticEvent } from 'react';
import { useControllableState } from '../internal/controllable';
import { cx } from '../internal/cx';
import { Button } from './Button';
import { controlAttrs, type TextControlProps } from './textControl';

export interface DateInputProps extends Omit<TextControlProps<HTMLInputElement>, 'placeholder'> {
  /** "YYYY-MM-DD", or "" for no date. */
  value?: string;
  defaultValue?: string;
  /** Called with "YYYY-MM-DD", or "" when emptied, by typing, picking or Clear. */
  onValueChange?: (value: string, event: SyntheticEvent) => void;
  /** Earliest and latest dates, "YYYY-MM-DD". */
  min?: string;
  max?: string;
  /** Adds a Clear button that empties the field. */
  clearable?: boolean;
  /** Default "Clear". */
  clearLabel?: string;
  clearAriaLabel?: string;
}

/** A day with no time in the TextInput box, 128px wide. Empty means no date. */
export function DateInput(props: DateInputProps): ReactElement {
  const [value, setValue] = useControllableState(props.value, props.defaultValue ?? '');
  const set = (next: string, event: SyntheticEvent) => {
    setValue(next);
    props.onValueChange?.(next, event);
  };
  const input = (
    <input
      {...controlAttrs(props)}
      type="date"
      value={value}
      defaultValue={undefined}
      placeholder={undefined}
      min={props.min}
      max={props.max}
      onChange={(event) => {
        set(event.target.value, event);
        props.onChange?.(event);
      }}
      className={cx(
        'tp-control tp-input tp-date',
        props.selected && 'is-selected',
        props.invalid && 'is-invalid',
        !value && 'is-empty',
        !props.clearable && props.className,
      )}
      style={props.width !== undefined ? { width: props.width } : undefined}
    />
  );
  if (!props.clearable) return input;
  return (
    <span className={cx('tp-date-group', props.className)}>
      {input}
      <Button
        disabled={props.disabled || props.readOnly || !value}
        ariaLabel={props.clearAriaLabel}
        onClick={(event) => set('', event)}
      >
        {props.clearLabel ?? 'Clear'}
      </Button>
    </span>
  );
}
