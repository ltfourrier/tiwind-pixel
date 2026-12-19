import type { ReactElement } from 'react';
import { cx } from '../internal/cx';
import { controlAttrs, type TextControlProps } from './textControl';

export interface TextInputProps extends TextControlProps<HTMLInputElement> {
  /** Native input type, such as "password" or "email". Default "text". Width defaults to 160. */
  type?: string;
}

/**
 * Single-line text input: enabled, selected and disabled, each empty or filled. `invalid` draws
 * the border in ErrorColor until the field is focused.
 */
export function TextInput(props: TextInputProps): ReactElement {
  return (
    <input
      {...controlAttrs(props)}
      type={props.type ?? 'text'}
      className={cx(
        'tp-control tp-input',
        props.selected && 'is-selected',
        props.invalid && 'is-invalid',
        props.className,
      )}
      style={props.width !== undefined ? { width: props.width } : undefined}
    />
  );
}
