import type { MouseEvent, ReactElement } from 'react';
import { useControllableState } from '../internal/controllable';
import { cx } from '../internal/cx';
import { Logo, type MarkMotionProps } from './Logo';

export interface TiBoxProps extends MarkMotionProps {
  /** Open shows the cross, closed the Ti mark. Pass it with onToggle to control the state. */
  open?: boolean;
  /** Starting state when `open` is not passed. Default false. */
  defaultOpen?: boolean;
  /** Called on click with the state the button asks for. */
  onToggle?: (open: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  /** Height of the mark in px; width follows the 12:16 ratio. Default 16. */
  height?: number;
  /** id of the sidebar it opens, set as aria-controls. */
  controls?: string;
  /** Accessible name. Default "Menu". */
  ariaLabel?: string;
  id?: string;
  className?: string;
}

/** The Ti mark as a menu button. It turns into a cross while its sidebar is open. */
export function TiBox({
  open: openProp,
  defaultOpen = false,
  onToggle,
  height = 16,
  controls,
  ariaLabel = 'Menu',
  id,
  className,
  ...motion
}: TiBoxProps): ReactElement {
  const [open, setOpen] = useControllableState(openProp, defaultOpen);
  return (
    <button
      id={id}
      type="button"
      className={cx('tp-tibox', className)}
      aria-label={ariaLabel}
      aria-expanded={open}
      aria-controls={controls}
      onClick={(event) => {
        setOpen(!open);
        onToggle?.(!open, event);
      }}
    >
      <Logo height={height} open={open} {...motion} />
    </button>
  );
}
