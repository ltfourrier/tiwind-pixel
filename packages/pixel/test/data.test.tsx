import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Notice, ProgressBar, Table, type TableColumn, Tag } from '../src';

interface Key {
  id: string;
  name: string;
  fingerprint: string;
  revoked: boolean;
}

const rows: Key[] = [
  { id: 'k1', name: 'Laptop', fingerprint: 'SHA256:abc', revoked: false },
  { id: 'k2', name: 'Old server', fingerprint: 'SHA256:def', revoked: true },
];

const columns: TableColumn<Key>[] = [
  { key: 'name', header: 'Name', link: true },
  { key: 'fingerprint', header: 'Fingerprint', mono: true },
  {
    key: 'state',
    header: 'State',
    render: (row) => (row.revoked ? <Tag tone="attention">Revoked</Tag> : <Tag>Active</Tag>),
  },
];

describe('Table', () => {
  it('opens a row from a click anywhere on it', async () => {
    const onRowOpen = vi.fn();
    render(
      <Table
        label="Keys"
        columns={columns}
        rows={rows}
        rowKey={(r) => r.id}
        onRowOpen={onRowOpen}
        isInactive={(r) => r.revoked}
      />,
    );
    await userEvent.click(screen.getByText('SHA256:def'));
    expect(onRowOpen).toHaveBeenCalledWith(rows[1], expect.anything());
    expect(screen.getByText('Old server').closest('tr')).toHaveClass('is-inactive');
    expect(screen.getByText('SHA256:abc')).toHaveClass('tp-code');
  });

  it('says when it is empty', () => {
    render(<Table label="Keys" columns={columns} rows={[]} />);
    expect(screen.getByText('Nothing to show.')).toBeInTheDocument();
  });
});

describe('ProgressBar', () => {
  it('clamps its value and takes the meter role', () => {
    render(<ProgressBar kind="meter" value={150} max={100} label="Storage" />);
    const bar = screen.getByRole('meter', { name: 'Storage' });
    expect(bar).toHaveAttribute('aria-valuenow', '100');
  });
});

describe('Notice', () => {
  it('announces errors as alerts, with a word as well as a colour', () => {
    render(<Notice kind="error" title="The key could not be saved." />);
    expect(screen.getByRole('alert')).toHaveTextContent('Error: The key could not be saved.');
  });
  it('uses status for info and success', () => {
    render(<Notice kind="success">Saved.</Notice>);
    expect(screen.getByRole('status')).toHaveTextContent('Done: Saved.');
  });
});
