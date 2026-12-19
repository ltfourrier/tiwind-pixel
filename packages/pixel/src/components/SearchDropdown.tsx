import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { cx } from '../internal/cx';
import { isApplePlatform, isPlainClick, isTextTarget } from '../internal/events';
import { cssLength, type StyleWithVars } from '../internal/style';
import { Icon, type IconName, renderIcon } from './Icon';

export interface SearchResult {
  /** Unique within its group. */
  id: string;
  /** The item's own name. */
  label: ReactNode;
  /** Muted text after the label, or on a second line when the group sets detail: "line".
   *  Such as a display name or a path. */
  detail?: ReactNode;
  /** An icon name, or your own 16px element. */
  icon?: IconName | ReactNode;
  /** Tags at the right, such as Disabled. */
  tags?: ReactNode;
  /** Where the row leads. A middle or modified click, and Ctrl/Cmd+Enter, open it as a link. */
  href?: string;
  /** Called on Enter or a plain click, for the app's router; the link is then not followed. */
  onSelect?: (event: SyntheticEvent) => void;
}

export interface SearchGroup {
  id: string;
  /** The kind of item: "Accounts", "Projects", "Recent". */
  label: ReactNode;
  /** Shown at the right of the heading. Default: the number of results, when more are sent than shown. */
  count?: number;
  /** "inline": detail follows the label. "line": detail on a second line, in 40px rows. Default "inline". */
  detail?: 'inline' | 'line';
  results: SearchResult[];
}

export interface SearchDropdownProps {
  /** The panel's content while the field holds text; null closes it. Groups with no results are
   *  left out, and a list with no results at all shows the empty line. */
  results?: SearchGroup[] | null;
  /** Groups shown while the field is focused and empty, such as one "Recent" group. */
  recent?: SearchGroup[];
  /** Adds "Searching..." to the panel, keeping the previous results. */
  loading?: boolean;
  /** One error line in ErrorColor with the error icon. */
  error?: ReactNode;
  /** Default "Nothing matches" and the query. */
  empty?: ReactNode;
  /** One muted line under the results, such as "Enter to open, Esc to close". */
  footer?: ReactNode;
  /** Most rows shown per group; a group that is cut shows how many it has. Default 10. */
  maxRows?: number;
  /** Ctrl/Cmd+K and "/" focus the field. Default true. */
  shortcut?: boolean;
  /** Width of the panel in px, or a CSS width. Default 400. */
  width?: number | string;
  /** Which edge of the field the panel lines up with. Default "end", as in the AppBar. */
  align?: 'start' | 'end';
  /** Called when the panel closes. */
  onClose?: () => void;
  /** Accessible name of the list. Default "Search results". */
  label?: string;
  /** Draws the panel open in the page flow. For documentation only. */
  inline?: boolean;
  /** The field the panel attaches to: one TextInput. */
  children: ReactElement;
  id?: string;
  className?: string;
}

interface Row {
  key: string;
  index: number;
  result: SearchResult;
}
interface DrawnGroup {
  id: string;
  label: ReactNode;
  count: number | null;
  twoLine: boolean;
  rows: Row[];
}

/**
 * The groups to draw: groups with no results left out, each cut to `max` rows, and every row given
 * its place in the one list the arrow keys walk. A group that is cut shows how many it has.
 */
function searchRows(
  groups: SearchGroup[] | null | undefined,
  max: number,
): { groups: DrawnGroup[]; rows: Row[] } {
  const out: { groups: DrawnGroup[]; rows: Row[] } = { groups: [], rows: [] };
  for (const g of groups ?? []) {
    const all = g?.results ?? [];
    if (!all.length) continue;
    const shown = all.slice(0, max);
    const group: DrawnGroup = {
      id: g.id,
      label: g.label,
      count: g.count ?? (all.length > shown.length ? all.length : null),
      twoLine: g.detail === 'line',
      rows: [],
    };
    for (const r of shown) {
      const row = { key: `${g.id}/${r.id}`, index: out.rows.length, result: r };
      group.rows.push(row);
      out.rows.push(row);
    }
    out.groups.push(group);
  }
  return out;
}

/**
 * The results panel under a search field, its child. It shows what the app gives it and never
 * searches on its own. Focus stays in the field: the arrow keys move an active row, Enter opens
 * it and Escape closes the panel. With an empty field it shows `recent`.
 */
export function SearchDropdown({
  results,
  recent,
  loading,
  error,
  empty,
  footer,
  maxRows,
  shortcut: shortcutProp,
  width,
  align = 'end',
  onClose,
  label = 'Search results',
  inline = false,
  children,
  id,
  className,
}: SearchDropdownProps): ReactElement {
  const base = `${useId()}search`;
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const byKeyboard = useRef(false);
  const clearing = useRef(false);
  const wasOpen = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const max = typeof maxRows === 'number' && maxRows > 0 ? maxRows : 10;
  const searching = query !== '';
  const data = searchRows(searching ? results : recent, max);
  const rows = data.rows;
  let status: 'error' | 'loading' | 'empty' | null = null;
  if (searching) {
    if (error) status = 'error';
    else if (loading) status = 'loading';
    else if (Array.isArray(results) && !rows.length) status = 'empty';
  }
  const open = (inline || (focused && !dismissed)) && (rows.length > 0 || status !== null);
  const active = rows.find((row) => row.key === activeKey)?.index ?? 0;
  const activeRow = open && rows.length ? rows[active] : undefined;
  const activeIndex = activeRow ? activeRow.index : -1;
  const shortcut = shortcutProp ?? !inline;
  const listId = `${base}-list`;
  const optionId = (index: number) => `${base}-option-${index}`;
  const field = () => wrap.current?.querySelector('input') ?? null;

  // The field is the app's: read its text from it, and give it the combobox attributes.
  useEffect(() => {
    const el = field();
    if (!el) return;
    if (el.value !== query) setQuery(el.value);
    el.setAttribute('role', 'combobox');
    el.setAttribute('aria-autocomplete', 'list');
    el.setAttribute('aria-haspopup', 'listbox');
    el.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!el.hasAttribute('autocomplete')) el.setAttribute('autocomplete', 'off');
    if (open && rows.length) el.setAttribute('aria-controls', listId);
    else el.removeAttribute('aria-controls');
    if (activeRow) el.setAttribute('aria-activedescendant', optionId(activeIndex));
    else el.removeAttribute('aria-activedescendant');
  });

  useEffect(() => {
    if (wasOpen.current && !open) onCloseRef.current?.();
    wasOpen.current = open;
  }, [open]);

  // Ctrl+K (Cmd+K on Apple systems) from anywhere, and "/" outside a text control, focus the field.
  useEffect(() => {
    if (!shortcut) return;
    const apple = isApplePlatform();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey) return;
      const mod = apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      const hit = mod
        ? !event.shiftKey && (event.key === 'k' || event.key === 'K')
        : event.key === '/' && !event.ctrlKey && !event.metaKey && !isTextTarget(event.target);
      if (!hit) return;
      const el = wrap.current?.querySelector('input');
      if (!el || el.disabled) return;
      let modal: Element | null = null;
      try {
        modal = document.querySelector('dialog:modal');
      } catch {
        modal = null;
      }
      if (modal && !modal.contains(el)) return;
      event.preventDefault();
      setDismissed(false);
      el.focus();
      el.select();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shortcut]);

  // Keep the row the keyboard points at in view; the first row brings its heading with it.
  useEffect(() => {
    if (!byKeyboard.current) return;
    byKeyboard.current = false;
    const box = body.current;
    const el = activeIndex < 0 ? null : document.getElementById(`${base}-option-${activeIndex}`);
    if (!box || !el) return;
    if (activeIndex === 0 || el.offsetTop < box.scrollTop) {
      box.scrollTop = activeIndex === 0 ? 0 : el.offsetTop;
    } else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) {
      box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight;
    }
  }, [activeIndex, base]);

  // Below 640px the panel spans the window, space-8 from each side.
  useLayoutEffect(() => {
    if (!open || inline) return;
    const place = () => {
      const w = wrap.current;
      const p = panel.current;
      if (!w || !p) return;
      const viewport = document.documentElement.clientWidth;
      if (viewport >= 640) {
        p.style.left = p.style.right = p.style.width = p.style.maxWidth = '';
        return;
      }
      const rect = w.getBoundingClientRect();
      const gap = Number.parseFloat(getComputedStyle(w).getPropertyValue('--space-8')) || 8;
      p.style.left = `${gap - rect.left}px`;
      p.style.right = `${rect.right - (viewport - gap)}px`;
      p.style.width = 'auto';
      p.style.maxWidth = 'none';
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [open, inline]);

  // Said to screen readers once typing pauses.
  let message = '';
  if (open) {
    if (status === 'error') message = 'Search failed';
    else if (status === 'loading') message = 'Searching';
    else if (status === 'empty') message = 'No results';
    else if (searching) message = `${rows.length} ${rows.length === 1 ? 'result' : 'results'}`;
    else message = `${rows.length} ${rows.length === 1 ? 'recent item' : 'recent items'}`;
  }
  useEffect(() => {
    const timer = window.setTimeout(() => setAnnouncement(message), 500);
    return () => window.clearTimeout(timer);
  }, [message]);

  const clearField = () => {
    const el = field();
    if (!el) return;
    // Through the native setter and an input event, so the app's own onChange hears it.
    clearing.current = true;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(el, '');
    el.dispatchEvent(new Event('input', { bubbles: true }));
    clearing.current = false;
  };

  const onRowClick = (row: Row, event: MouseEvent) => {
    const result = row.result;
    if (result.href && !isPlainClick(event)) return; // the browser follows the link
    if (result.onSelect) {
      event.preventDefault();
      result.onSelect(event);
    }
    setDismissed(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.target !== field()) return;
    if (event.nativeEvent.isComposing) return;
    const key = event.key;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !rows.length) return;
      event.preventDefault();
      if (!open) {
        setDismissed(false);
        return;
      }
      byKeyboard.current = true;
      const next = rows[(active + (key === 'ArrowDown' ? 1 : rows.length - 1)) % rows.length];
      if (next) setActiveKey(next.key);
    } else if (key === 'Enter') {
      if (!activeRow) return;
      event.preventDefault();
      if ((event.ctrlKey || event.metaKey) && activeRow.result.href) {
        window.open(activeRow.result.href, '_blank', 'noopener');
        return;
      }
      document.getElementById(optionId(activeIndex))?.click();
    } else if (key === 'Escape' && !inline) {
      if (open) {
        event.preventDefault();
        setDismissed(true);
      } else if (query) {
        event.preventDefault();
        clearField();
      }
    }
  };

  const renderRow = (row: Row, twoLine: boolean) => {
    const result = row.result;
    const isActive = row.index === activeIndex;
    const hasDetail = result.detail != null && result.detail !== '';
    const shared = {
      id: optionId(row.index),
      role: 'option',
      'aria-selected': isActive,
      className: cx(
        'tp-body tp-search__row',
        twoLine && hasDetail && 'has-line',
        isActive && 'is-active',
      ),
      onClick: (event: MouseEvent) => onRowClick(row, event),
      onMouseMove: isActive ? undefined : () => setActiveKey(row.key),
    };
    const content = (
      <>
        {renderIcon(result.icon)}
        <span className="tp-search__text">
          <span className="tp-search__label">{result.label}</span>
          {hasDetail ? <span className="tp-search__detail">{result.detail}</span> : null}
        </span>
        {result.tags ? <span className="tp-search__tags">{result.tags}</span> : null}
      </>
    );
    return result.href ? (
      <a key={row.key} {...shared} href={result.href} tabIndex={-1}>
        {content}
      </a>
    ) : (
      // Keyboard access goes through the field (aria-activedescendant), not the row itself.
      <div key={row.key} {...shared}>
        {content}
      </div>
    );
  };

  let statusLine: ReactNode = null;
  if (status === 'error') {
    statusLine = (
      <div className="tp-body tp-search__status tp-search__status--error">
        <Icon name="error" />
        <span>{error}</span>
      </div>
    );
  } else if (status === 'loading') {
    statusLine = <div className="tp-body tp-search__status">Searching...</div>;
  } else if (status === 'empty') {
    statusLine = (
      <div className="tp-body tp-search__status">{empty ?? `Nothing matches “${query}”.`}</div>
    );
  }

  const panelWidth = cssLength(width);
  const panelStyle: StyleWithVars | undefined = panelWidth
    ? { '--tp-search-width': panelWidth }
    : undefined;

  return (
    // The handlers below listen to events bubbling from the field inside.
    // biome-ignore lint/a11y/noStaticElementInteractions: see above.
    <div
      ref={wrap}
      id={id}
      className={cx('tp-search', inline && 'is-inline', align === 'start' && 'is-start', className)}
      onFocus={(event) => {
        setFocused(true);
        if (event.target === field()) setDismissed(false);
      }}
      onBlur={(event) => {
        if (!wrap.current?.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onMouseDown={(event) => {
        if (event.target === field()) setDismissed(false);
      }}
      onChange={(event) => {
        if (event.target !== field()) return;
        setQuery((event.target as HTMLInputElement).value);
        setActiveKey(null);
        if (!clearing.current) setDismissed(false);
      }}
      onKeyDown={onKeyDown}
    >
      {children}
      {open ? (
        // Rows never take focus: a press in the panel leaves it in the field.
        // biome-ignore lint/a11y/noStaticElementInteractions: see above.
        <div
          ref={panel}
          className="tp-search__panel"
          style={panelStyle}
          onMouseDown={(event) => event.preventDefault()}
        >
          {rows.length ? (
            <div ref={body} className="tp-search__body">
              <div id={listId} role="listbox" aria-label={label}>
                {data.groups.map((group, index) => {
                  const headingId = `${base}-group-${index}`;
                  return (
                    // A group inside a listbox: fieldset is not allowed there.
                    // biome-ignore lint/a11y/useSemanticElements: see above.
                    <div
                      key={group.id}
                      role="group"
                      aria-labelledby={headingId}
                      className="tp-search__group"
                    >
                      <div
                        id={headingId}
                        role="presentation"
                        className="tp-control tp-search__heading"
                      >
                        <span className="tp-search__heading-label">{group.label}</span>
                        {group.count != null ? (
                          <span className="tp-search__count">{String(group.count)}</span>
                        ) : null}
                      </div>
                      {group.rows.map((row) => renderRow(row, group.twoLine))}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
          {statusLine}
          {footer ? <div className="tp-control tp-search__footer">{footer}</div> : null}
        </div>
      ) : null}
      <span className="tp-sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
