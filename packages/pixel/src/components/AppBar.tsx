import type { ChangeEvent, MouseEvent, ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';
import { Logo } from './Logo';
import { SearchDropdown, type SearchGroup } from './SearchDropdown';
import { TextInput } from './TextInput';
import { TiBox } from './TiBox';

export interface AppBarProps {
  /** Default "Application Title". */
  title?: string;
  /** false leaves the search field out; the mark and title keep their places. Default true. */
  search?: boolean;
  /** Default "Search everywhere...". */
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Result groups for the panel under the field; passing it, or searchRecent, turns the panel on.
   *  null closes it, and a list with no results shows the empty line. See SearchDropdown. */
  searchResults?: SearchGroup[] | null;
  /** Groups shown while the field is focused and empty, such as one "Recent" group. */
  searchRecent?: SearchGroup[];
  /** Adds "Searching..." to the panel, keeping the previous results. */
  searchLoading?: boolean;
  /** One error line in the panel. */
  searchError?: ReactNode;
  /** Default "Nothing matches" and the query. */
  searchEmpty?: ReactNode;
  /** One muted line under the results, such as "Enter to open, Esc to close". */
  searchFooter?: ReactNode;
  /** Most rows shown per group. Default 10. */
  searchMaxRows?: number;
  /** Ctrl/Cmd+K and "/" focus the field. Default true when the panel is on. */
  searchShortcut?: boolean;
  /** Width of the panel in px. Default 400. */
  searchPanelWidth?: number;
  /** Called when the panel closes. */
  onSearchClose?: () => void;
  /** Turns the mark into a TiBox menu button showing this state. Pass with onMenuToggle. */
  menuOpen?: boolean;
  /** Called when the TiBox is clicked; passing it alone also turns the mark into a TiBox. */
  onMenuToggle?: (open: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  /** id of the sidebar the TiBox opens, set as aria-controls. */
  menuControls?: string;
  className?: string;
}

/**
 * The 32px application bar: the Ti mark, a title and a search field. With a menu (menuOpen or
 * onMenuToggle) the mark becomes a TiBox; with searchResults or searchRecent the field opens a
 * SearchDropdown.
 */
export function AppBar({
  title = 'Application Title',
  search = true,
  searchPlaceholder = 'Search everywhere...',
  searchValue,
  onSearchChange,
  searchResults,
  searchRecent,
  searchLoading,
  searchError,
  searchEmpty,
  searchFooter,
  searchMaxRows,
  searchShortcut,
  searchPanelWidth,
  onSearchClose,
  menuOpen,
  onMenuToggle,
  menuControls,
  className,
}: AppBarProps): ReactElement {
  const hasMenu = typeof menuOpen === 'boolean' || typeof onMenuToggle === 'function';
  let field: ReactNode = null;
  if (search) {
    field = (
      <TextInput
        width={176}
        placeholder={searchPlaceholder}
        value={searchValue}
        onChange={onSearchChange}
        ariaLabel="Search"
      />
    );
    if (searchResults !== undefined || searchRecent !== undefined) {
      field = (
        <SearchDropdown
          results={searchResults}
          recent={searchRecent}
          loading={searchLoading}
          error={searchError}
          empty={searchEmpty}
          footer={searchFooter}
          maxRows={searchMaxRows}
          shortcut={searchShortcut}
          width={searchPanelWidth}
          onClose={onSearchClose}
        >
          {field as ReactElement}
        </SearchDropdown>
      );
    }
  }
  return (
    <header className={cx('tp-appbar', className)}>
      {hasMenu ? (
        <TiBox height={16} open={menuOpen} onToggle={onMenuToggle} controls={menuControls} />
      ) : (
        <Logo height={16} />
      )}
      <span className="tp-app-title tp-appbar__title">{title}</span>
      {field ? <div className="tp-appbar__search">{field}</div> : null}
    </header>
  );
}
