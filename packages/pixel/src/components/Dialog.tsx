import {
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useId,
  useRef,
} from 'react';
import { cx } from '../internal/cx';

export interface DialogProps {
  open?: boolean;
  /** Called on Escape, and when the browser closes the dialog. Set open to false in it. */
  onClose?: (event: SyntheticEvent<HTMLDialogElement>) => void;
  /** Shown in the title bar and used as the dialog's name. */
  title: ReactNode;
  /** Body: sentences, a list of warnings, an optional Checkbox. */
  children?: ReactNode;
  /** Buttons: Cancel (with autoFocus) first, then the primary action. */
  actions?: ReactNode;
  /** id of the element that describes the dialog. */
  describedBy?: string;
  /** CSS width. Default 400. */
  width?: number | string;
  /** Draws it in place, not modal. For documentation only. */
  inline?: boolean;
  id?: string;
  className?: string;
}

/**
 * A modal window on the browser's dialog element: a 32px title bar over the body, drawn over the
 * page dimmed with PrimaryBackground. The browser makes the page inert, moves focus in and back,
 * and turns Escape into onClose.
 */
export function Dialog({
  open = false,
  onClose,
  title,
  children,
  actions,
  describedBy,
  width,
  inline = false,
  id,
  className,
}: DialogProps): ReactElement {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const d = ref.current;
    if (!d || inline) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
      // Start on the element marked autoFocus (usually Cancel), not on the first control.
      d.querySelector<HTMLElement>('[data-tp-autofocus]')?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open, inline]);

  return (
    <dialog
      ref={ref}
      id={id}
      open={inline ? true : undefined}
      className={cx('tp-window tp-dialog', inline && 'is-inline', className)}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
      style={width !== undefined ? { width } : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onCloseRef.current?.(event);
      }}
      onClose={(event) => {
        // The browser closed it on its own (a repeated Escape): keep the state in step.
        if (open && !inline) onCloseRef.current?.(event);
      }}
    >
      <div className="tp-window__bar">
        <h2 id={titleId} className="tp-app-title tp-window__title">
          {title}
        </h2>
      </div>
      <div className="tp-body tp-window__body">{children}</div>
      {actions ? <div className="tp-window__actions">{actions}</div> : null}
    </dialog>
  );
}
