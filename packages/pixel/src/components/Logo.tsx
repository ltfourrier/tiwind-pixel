import { type ReactElement, useEffect, useRef } from 'react';
import { cx } from '../internal/cx';
import { prefersReducedMotion } from '../internal/events';
import { MARK_SHAPES, type MarkEasing, MORPH_EASE, MORPH_ORDER, markPoints } from './markGeometry';

/** Motion of the mark-to-cross morph, shared by Logo and TiBox. Keep the defaults in product. */
export interface MarkMotionProps {
  /** Timing curve of each shape. Default "smooth". */
  easing?: MarkEasing;
  /** Travel time of one shape in ms. Default 420. */
  duration?: number;
  /** Delay between shapes in ms. Default 40. */
  stagger?: number;
}

export interface LogoProps extends MarkMotionProps {
  /** Rendered height in px; width follows the 12:16 ratio. Default 16. */
  height?: number;
  /** Accessible name. Omit when the mark sits next to the product name. */
  title?: string;
  /** Draws the cross instead of the mark; changing it animates between the two. Default false. */
  open?: boolean;
  className?: string;
}

/**
 * The Ti mark. Closed (default) it is the logo; open it is the cross, and a change of `open`
 * animates between the two. Drawing only: for a clickable menu button use TiBox.
 */
export function Logo({
  height = 16,
  title,
  open = false,
  easing = 'smooth',
  duration = 420,
  stagger = 40,
  className,
}: LogoProps): ReactElement {
  const polys = useRef<Array<SVGPolygonElement | null>>([]);
  const progress = useRef<number[]>(open ? [1, 1, 1, 1] : [0, 0, 0, 0]);
  const mounted = useRef(false);
  // The latest motion settings, read by the running animation without restarting it.
  const motion = useRef({ duration, stagger, easing });
  motion.current = { duration, stagger, easing };

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const m = motion.current;
    const paint = () => {
      for (let i = 0; i < 4; i++) {
        polys.current[i]?.setAttribute('points', markPoints(i, progress.current[i] ?? 0));
      }
    };
    const target = open ? 1 : 0;
    const from = progress.current.slice();
    const travel = prefersReducedMotion() ? 0 : Math.max(0, m.duration);
    if (!travel) {
      progress.current = [target, target, target, target];
      paint();
      return;
    }
    const gap = Math.max(0, m.stagger);
    const ease = MORPH_EASE[m.easing] ?? MORPH_EASE.smooth;
    const order = open ? MORPH_ORDER : [...MORPH_ORDER].reverse();
    let raf = 0;
    let t0 = 0;
    const frame = (now: number) => {
      if (!t0) t0 = now;
      let done = true;
      order.forEach((idx, rank) => {
        const u = Math.max(0, Math.min(1, (now - t0 - rank * gap) / travel));
        if (u < 1) done = false;
        const start = from[idx] ?? 0;
        progress.current[idx] = start + (target - start) * ease(u);
      });
      paint();
      raf = done ? 0 : requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  const labelled = Boolean(title);
  return (
    <svg
      className={cx('tp-logo', className)}
      width={(height * 12) / 16}
      height={height}
      viewBox="0 0 12 16"
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {MARK_SHAPES.map((s, i) => (
        <polygon
          // biome-ignore lint/suspicious/noArrayIndexKey: the four shapes are fixed.
          key={i}
          ref={(el) => {
            polys.current[i] = el;
          }}
          className={s.accent ? 'tp-logo__accent' : 'tp-logo__ink'}
          points={markPoints(i, progress.current[i] ?? 0)}
        />
      ))}
    </svg>
  );
}
