import type { ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';

/*
 * 16 x 16 icons with a single 1px stroke on the pixel grid. Coordinates are whole pixels and the
 * half-pixel shift puts every straight stroke exactly on one row or column of pixels.
 */
/** Names of the 16px icons. */
export type IconName =
  | 'home'
  | 'inbox'
  | 'mail'
  | 'draft'
  | 'sent'
  | 'archive'
  | 'trash'
  | 'folder'
  | 'tag'
  | 'attachment'
  | 'settings'
  | 'chevron'
  | 'account'
  | 'accounts'
  | 'key'
  | 'calendar'
  | 'info'
  | 'error'
  | 'check';

const ICON_PATHS: Record<IconName, string> = {
  home: 'M2 8L8 2L14 8 M4 6V14H12V6 M7 14V10H9V14',
  inbox: 'M2 3H14V13H2Z M2 9H5V11H11V9H14',
  mail: 'M2 4H14V12H2Z M2 4L8 9L14 4',
  draft: 'M3 2H10L13 5V14H3Z M10 2V5H13 M5 8H11 M5 11H9',
  sent: 'M2 8H13 M9 4L13 8L9 12',
  archive: 'M2 3H14V6H2Z M3 6V13H13V6 M6 9H10',
  trash: 'M2 4H14 M6 4V2H10V4 M4 4V14H12V4 M7 7V11 M9 7V11',
  folder: 'M2 3H7L8 5H14V13H2Z',
  tag: 'M2 3H9L14 8L9 13H2Z M5 7H6V8H5Z',
  attachment: 'M10 5V11H6V3H12V12H4V5',
  settings: 'M2 4H14 M2 8H14 M2 12H14 M5 2V6 M10 6V10 M7 10V14',
  chevron: 'M6 4L10 8L6 12',
  account: 'M6 2H10V6H6Z M3 14V11L5 9H11L13 11V14Z',
  accounts: 'M3 4H6V7H3Z M2 13V11L3 10H6L7 11V13Z M10 4H13V7H10Z M9 13V11L10 10H13L14 11V13Z',
  key: 'M2 4H8V10H2Z M4 6H6V8H4Z M8 7H14 M12 7V10 M10 7V9',
  calendar: 'M2 3H14V14H2Z M2 6H14 M5 2V4 M11 2V4',
  info: 'M2 2H14V14H2Z M8 7V11 M8 4V5',
  error: 'M5 2H11L14 5V11L11 14H5L2 11V5Z M8 5V9 M8 11V12',
  check: 'M3 8L6 11L13 4',
};

/** Every icon name, in the design system's order. */
export const iconNames: readonly IconName[] = Object.keys(ICON_PATHS) as IconName[];

export interface IconProps {
  /** Which icon to draw. An unknown name draws nothing. */
  name: IconName;
  /** Accessible name. Omit when a visible label sits next to the icon. */
  title?: string;
  className?: string;
}

/** 16 x 16, one 1px stroke in currentColor on the pixel grid. */
export function Icon({ name, title, className }: IconProps): ReactElement | null {
  const d = ICON_PATHS[name] as string | undefined;
  if (!d) return null;
  const labelled = Boolean(title);
  return (
    <svg
      className={cx('tp-icon', className)}
      width={16}
      height={16}
      viewBox="0 0 16 16"
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      <path d={d} transform="translate(0.5 0.5)" />
    </svg>
  );
}

/** An icon given by name, or the caller's own 16px element. */
export function renderIcon(icon: IconName | ReactNode): ReactNode {
  return typeof icon === 'string' ? <Icon name={icon as IconName} /> : (icon ?? null);
}
