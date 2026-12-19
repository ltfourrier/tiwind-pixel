import type { ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';
import { Icon, type IconName } from './Icon';

type NoticeKind = 'info' | 'error' | 'success';

const NOTICE_KINDS: Record<NoticeKind, { icon: IconName; word: string }> = {
  info: { icon: 'info', word: 'Note: ' },
  error: { icon: 'error', word: 'Error: ' },
  success: { icon: 'check', word: 'Done: ' },
};

export interface NoticeProps {
  /** Default "info". */
  kind?: NoticeKind;
  /** First line, above the children. */
  title?: ReactNode;
  children?: ReactNode;
  /** Buttons at the right, such as Copy. */
  action?: ReactNode;
  id?: string;
  className?: string;
}

/**
 * A message above a form or a screen. Kinds differ by icon, by the error border and by a word
 * only screen readers hear, never by colour alone.
 */
export function Notice({
  kind: kindProp = 'info',
  title,
  children,
  action,
  id,
  className,
}: NoticeProps): ReactElement {
  const kind = kindProp in NOTICE_KINDS ? kindProp : 'info';
  const { icon, word } = NOTICE_KINDS[kind];
  return (
    <div
      id={id}
      className={cx('tp-notice', `tp-notice--${kind}`, className)}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      <Icon name={icon} className="tp-notice__icon" />
      <div className="tp-body tp-notice__content">
        <span className="tp-sr-only">{word}</span>
        {title ? <p className="tp-notice__title">{title}</p> : null}
        {children}
      </div>
      {action ? <div className="tp-notice__action">{action}</div> : null}
    </div>
  );
}
