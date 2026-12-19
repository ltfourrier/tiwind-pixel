import type { ReactElement } from 'react';
import { cx } from '../internal/cx';
import { controlAttrs, type TextControlProps } from './textControl';

export interface TextAreaProps extends TextControlProps<HTMLTextAreaElement> {
  /** Visible rows of 14px; the height is fixed. Default 4. Width defaults to 320. */
  rows?: number;
  /** Sets the text in the code style and turns spell checking off. For keys and certificates. */
  monospace?: boolean;
  spellCheck?: boolean;
}

/** Multi-line input in the TextInput box; wraps long words so a pasted key shows whole. */
export function TextArea(props: TextAreaProps): ReactElement {
  const rows = props.rows && props.rows > 0 ? props.rows : 4;
  return (
    <textarea
      {...controlAttrs(props)}
      rows={rows}
      spellCheck={props.monospace ? false : props.spellCheck}
      className={cx(
        props.monospace ? 'tp-code' : 'tp-control',
        'tp-input tp-textarea',
        props.selected && 'is-selected',
        props.invalid && 'is-invalid',
        props.className,
      )}
      // Rows of 14px, 5px padding above and below, a 1px border on each side.
      style={{ height: rows * 14 + 12, width: props.width }}
    />
  );
}
