import { type MouseEvent, type ReactElement, type ReactNode, useId } from 'react';
import { useControllableState } from '../internal/controllable';
import { cx } from '../internal/cx';
import type { StyleWithVars } from '../internal/style';
import { Icon, type IconName, renderIcon } from './Icon';

export interface SidebarProps {
  /** Open pushes the content aside by the sidebar's width; closed takes no space. Default true. */
  open?: boolean;
  /** Width in px when open. Default 240. */
  width?: number;
  /** id for the TiBox's aria-controls (AppBar menuControls). */
  id?: string;
  /** Accessible name of the navigation region. Default "Sidebar". */
  label?: string;
  /** SidebarSection, SidebarBlock, or any content. */
  children?: ReactNode;
  className?: string;
}

/**
 * The navigation column the TiBox opens, under the application bar and in its colour. It pushes
 * the content aside (never covers it) and slides in step with the TiBox morph.
 */
export function Sidebar({
  open = true,
  width = 240,
  id,
  label = 'Sidebar',
  children,
  className,
}: SidebarProps): ReactElement {
  const style: StyleWithVars = { '--tp-sidebar-width': `${width}px` };
  return (
    <div
      className={cx('tp-sidebar-shell', open && 'is-open', className)}
      style={style}
      inert={!open}
    >
      <nav id={id} className="tp-sidebar" aria-label={label}>
        {children}
      </nav>
    </div>
  );
}

export interface SidebarSectionProps {
  /** Heading above the items. Without it the section is a plain list. */
  title?: string;
  /** A titled section collapses from its heading unless this is false. Default true. */
  collapsible?: boolean;
  /** Collapsed state; pass with onToggle to control it. */
  collapsed?: boolean;
  /** Starting state when `collapsed` is not passed. Default false. */
  defaultCollapsed?: boolean;
  onToggle?: (collapsed: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  /** Pins the section to the bottom of the sidebar. */
  footer?: boolean;
  /** Base for the heading and list ids. Generated when omitted. */
  id?: string;
  /** SidebarItem elements. */
  children?: ReactNode;
  className?: string;
}

/** A group of items with an optional heading. A titled section collapses unless collapsible is false. */
export function SidebarSection({
  title,
  collapsible: collapsibleProp = true,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onToggle,
  footer,
  id,
  children,
  className,
}: SidebarSectionProps): ReactElement {
  const auto = useId();
  const base = id ?? `tp-sidebar${auto}`;
  const collapsible = Boolean(title) && collapsibleProp;
  const [collapsedState, setCollapsed] = useControllableState(collapsedProp, defaultCollapsed);
  const collapsed = collapsible && collapsedState;
  const headId = `${base}-heading`;
  const listId = `${base}-list`;
  const label = <span className="tp-sidebar__label">{title}</span>;

  let heading: ReactNode = null;
  if (title && collapsible) {
    heading = (
      <button
        type="button"
        id={headId}
        className="tp-control tp-sidebar__heading"
        aria-expanded={!collapsed}
        aria-controls={listId}
        onClick={(event) => {
          setCollapsed(!collapsed);
          onToggle?.(!collapsed, event);
        }}
      >
        {label}
        <Icon name="chevron" className="tp-sidebar__chevron" />
      </button>
    );
  } else if (title) {
    heading = (
      <div id={headId} className="tp-control tp-sidebar__heading">
        {label}
      </div>
    );
  }

  return (
    <div className={cx('tp-sidebar__section', footer && 'tp-sidebar__footer', className)}>
      {heading}
      <ul
        id={listId}
        className="tp-sidebar__list"
        aria-labelledby={title ? headId : undefined}
        hidden={collapsed}
      >
        {children}
      </ul>
    </div>
  );
}

export interface SidebarItemProps {
  label: string;
  /** An icon name, or your own 16px element. */
  icon?: IconName | ReactNode;
  /** Number shown at the right, such as unread items. */
  count?: number | string;
  /** Fills the row with PrimaryBackground and sets aria-current. */
  selected?: boolean;
  /** aria-current value when selected. Default "page". */
  current?: 'page' | 'location' | 'true';
  /** Renders a link instead of a button. */
  href?: string;
  onSelect?: (event: MouseEvent<HTMLElement>) => void;
  id?: string;
  className?: string;
}

/** One row: a 16px icon, a label and an optional count. A link when href is given, else a button. */
export function SidebarItem({
  label,
  icon,
  count,
  selected,
  current = 'page',
  href,
  onSelect,
  id,
  className,
}: SidebarItemProps): ReactElement {
  const shared = {
    id,
    className: cx('tp-control tp-sidebar__item', selected && 'is-selected', className),
    'aria-current': selected ? current : undefined,
    onClick: onSelect,
  };
  const content = (
    <>
      {renderIcon(icon)}
      <span className="tp-sidebar__label">{label}</span>
      {count != null && count !== '' ? (
        <span className="tp-sidebar__count">{String(count)}</span>
      ) : null}
    </>
  );
  return (
    <li>
      {href ? (
        <a {...shared} href={href}>
          {content}
        </a>
      ) : (
        <button {...shared} type="button">
          {content}
        </button>
      )}
    </li>
  );
}

export interface SidebarBlockProps {
  /** Pins the block to the bottom of the sidebar. */
  footer?: boolean;
  /** Any content: filters, meters, buttons. */
  children?: ReactNode;
  className?: string;
}

/** Free content inside the sidebar, inset to line up with the rows: filters, meters, buttons. */
export function SidebarBlock({ footer, children, className }: SidebarBlockProps): ReactElement {
  return (
    <div className={cx('tp-sidebar__block', footer && 'tp-sidebar__footer', className)}>
      {children}
    </div>
  );
}
