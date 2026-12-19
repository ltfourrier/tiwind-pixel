import { type ReactElement, type ReactNode, useId } from 'react';
import { cx } from '../internal/cx';
import { AppBar } from './AppBar';

export interface StandaloneLayoutProps {
  /** Application name in the bar. Default "Application Title". */
  appTitle?: string;
  /** The step, in the window's title bar: "Sign in". */
  title: ReactNode;
  /** A Notice, then a Form. */
  children?: ReactNode;
  /** CSS width of the window. Default 320. */
  width?: number | string;
  className?: string;
}

/** The bar without menu or search, and one centred window: for sign-in and other pre-app screens. */
export function StandaloneLayout({
  appTitle,
  title,
  children,
  width,
  className,
}: StandaloneLayoutProps): ReactElement {
  const titleId = useId();
  return (
    <div className={cx('tp-standalone', className)}>
      <AppBar title={appTitle} search={false} />
      <main className="tp-standalone__main">
        <section
          className="tp-window tp-standalone__window"
          aria-labelledby={titleId}
          style={width !== undefined ? { width } : undefined}
        >
          <div className="tp-window__bar">
            <h1 id={titleId} className="tp-app-title tp-window__title">
              {title}
            </h1>
          </div>
          <div className="tp-body tp-window__body">{children}</div>
        </section>
      </main>
    </div>
  );
}
