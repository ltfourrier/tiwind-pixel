import type { ReactElement } from 'react';
import { cx } from '../internal/cx';
import type { StyleWithVars } from '../internal/style';

export interface ProgressBarProps {
  /** Current amount, from 0 to max. Values outside are clamped. */
  value: number;
  /** Amount of a full bar. Default 100. */
  max?: number;
  /** "progress": a task under way (role progressbar). "meter": a measured amount, such as storage
   *  used (role meter). Default "progress". */
  kind?: 'progress' | 'meter';
  /** Accessible name, when no visible label is linked with labelledBy. */
  label?: string;
  /** id of a visible label. */
  labelledBy?: string;
  /** Spoken value, such as "3.2 GB of 15 GB". Default: the number. */
  valueText?: string;
  /** CSS width. Default: the full width of its container. */
  width?: number | string;
  id?: string;
  className?: string;
}

/** An 8px track with a 1px PrimaryForeground border, filled in PrimaryAccentColor. */
export function ProgressBar({
  value: rawValue,
  max: rawMax,
  kind = 'progress',
  label,
  labelledBy,
  valueText,
  width,
  id,
  className,
}: ProgressBarProps): ReactElement {
  const max = typeof rawMax === 'number' && rawMax > 0 ? rawMax : 100;
  const value = Math.max(0, Math.min(max, Number(rawValue) || 0));
  const style: StyleWithVars = { '--tp-progress': String(value / max), width };
  return (
    // biome-ignore lint/a11y/useAriaPropsSupportedByRole: the role is progressbar or meter, both take these.
    <div
      id={id}
      className={cx('tp-progress', className)}
      role={kind === 'meter' ? 'meter' : 'progressbar'}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText}
      aria-label={label}
      aria-labelledby={labelledBy}
      style={style}
    >
      <span className="tp-progress__value" />
    </div>
  );
}
