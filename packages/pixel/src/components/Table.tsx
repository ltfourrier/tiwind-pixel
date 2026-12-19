import type { Key, MouseEvent, ReactElement, ReactNode } from 'react';
import { cx } from '../internal/cx';
import { isPlainClick } from '../internal/events';
import { TextLink } from './TextLink';

export interface TableColumn<Row> {
  key: string;
  header: ReactNode;
  /** CSS width of the column. Leave one long column without a width. */
  width?: number | string;
  /** "end" right-aligns, for numbers and row actions. */
  align?: 'start' | 'end';
  /** Sets the cells in the code style, for ids and fingerprints. */
  mono?: boolean;
  /** Makes this column's cell the TextLink that opens the row. One column at most. */
  link?: boolean;
  /** Renders a th with scope="row" instead of a td. */
  rowHeader?: boolean;
  /** Cell content. Default: row[key]. */
  render?: (row: Row, index: number) => ReactNode;
  /** Tooltip of a cut cell. Default: the cell text, when it is a string or number. */
  title?: (row: Row, index: number) => string | undefined;
}

export interface TableProps<Row> {
  columns: TableColumn<Row>[];
  rows: Row[];
  rowKey?: (row: Row, index: number) => Key;
  /** Where a row leads; the link column's cell becomes a TextLink to it. */
  rowHref?: (row: Row, index: number) => string;
  /** Called when a row opens by a plain click on it or on its link. */
  onRowOpen?: (row: Row, event: MouseEvent) => void;
  /** Rows that no longer apply take PrimaryBackground. Add a Tag that says why. */
  isInactive?: (row: Row, index: number) => boolean;
  /** Text of an empty table. Default "Nothing to show.". */
  empty?: ReactNode;
  /** Accessible name, when no visible heading is linked with labelledBy. */
  label?: string;
  labelledBy?: string;
  id?: string;
  className?: string;
}

/**
 * Header on SecondaryBackground and 24px rows on EnabledInputBackground, cells cut with an
 * ellipsis. With rowHref or onRowOpen, the `link` column's cell holds a TextLink and a click
 * anywhere else on the row follows it, so a row opens by mouse, keyboard and screen reader alike.
 */
export function Table<Row>({
  columns,
  rows,
  rowKey,
  rowHref,
  onRowOpen,
  isInactive,
  empty = 'Nothing to show.',
  label,
  labelledBy,
  id,
  className,
}: TableProps<Row>): ReactElement {
  const linkColumn = columns.find((c) => c.link);
  const opens = Boolean(linkColumn && (rowHref || onRowOpen));

  const rowClick = (event: MouseEvent<HTMLTableRowElement>) => {
    if (event.defaultPrevented || !isPlainClick(event)) return;
    const target = event.target as Element;
    if (target.closest('a, button, input, label, select, textarea')) return;
    event.currentTarget.querySelector<HTMLElement>('.tp-table__open')?.click();
  };

  const cell = (row: Row, c: TableColumn<Row>, i: number) => {
    let value: ReactNode = c.render
      ? c.render(row, i)
      : ((row as Record<string, unknown>)[c.key] as ReactNode);
    const title =
      c.title?.(row, i) ??
      (typeof value === 'string' || typeof value === 'number' ? String(value) : undefined);
    if (c === linkColumn && opens) {
      value = (
        <TextLink
          className="tp-table__open"
          href={rowHref?.(row, i)}
          onClick={
            onRowOpen
              ? (event) => {
                  if (rowHref && !isPlainClick(event)) return;
                  event.preventDefault();
                  onRowOpen(row, event);
                }
              : undefined
          }
        >
          {value}
        </TextLink>
      );
    }
    const Tag = c.rowHeader ? 'th' : 'td';
    return (
      <Tag
        key={c.key}
        scope={c.rowHeader ? 'row' : undefined}
        title={title}
        className={cx('tp-table__cell', c.align === 'end' && 'is-end', c.mono && 'tp-code')}
      >
        {value}
      </Tag>
    );
  };

  return (
    <div id={id} className={cx('tp-table-wrap', className)}>
      <table className="tp-control tp-table" aria-label={label} aria-labelledby={labelledBy}>
        <colgroup>
          {columns.map((c) => (
            <col key={c.key} style={c.width !== undefined ? { width: c.width } : undefined} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                className={cx('tp-table__cell', c.align === 'end' && 'is-end')}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, i) => (
              <tr
                key={rowKey ? rowKey(row, i) : i}
                className={cx(
                  'tp-table__row',
                  isInactive?.(row, i) && 'is-inactive',
                  opens && 'is-openable',
                )}
                onClick={opens ? rowClick : undefined}
              >
                {columns.map((c) => cell(row, c, i))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length || 1} className="tp-table__cell tp-table__empty">
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
