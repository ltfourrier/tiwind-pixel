import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { AppBar, type SearchGroup } from '../src';

const people = ['Ana Ruiz', 'Anouk Peeters', 'Andrei Popescu'];

function SearchApp({ onOpen }: { onOpen: (name: string) => void }) {
  const [query, setQuery] = useState('');
  const results: SearchGroup[] | null = query
    ? [
        {
          id: 'accounts',
          label: 'Accounts',
          results: people
            .filter((p) => p.toLowerCase().includes(query.toLowerCase()))
            .map((p) => ({ id: p, label: p, icon: 'account' as const, onSelect: () => onOpen(p) })),
        },
      ]
    : null;
  return (
    <AppBar
      searchValue={query}
      onSearchChange={(e) => setQuery(e.target.value)}
      searchResults={results}
      searchRecent={[{ id: 'recent', label: 'Recent', results: [{ id: 'r1', label: 'Ana Ruiz' }] }]}
    />
  );
}

describe('SearchDropdown in the AppBar', () => {
  it('turns the field into a combobox and shows recent items while empty', async () => {
    render(<SearchApp onOpen={vi.fn()} />);
    const field = screen.getByRole('combobox', { name: 'Search' });
    await userEvent.click(field);
    expect(field).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox', { name: 'Search results' })).toHaveTextContent('Recent');
  });

  it('walks the results with the arrow keys and opens one with Enter', async () => {
    const onOpen = vi.fn();
    render(<SearchApp onOpen={onOpen} />);
    const field = screen.getByRole('combobox', { name: 'Search' });
    await userEvent.type(field, 'an');
    expect(screen.getAllByRole('option')).toHaveLength(3);
    expect(screen.getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowDown}');
    expect(field).toHaveAttribute('aria-activedescendant', screen.getAllByRole('option')[1]?.id);
    await userEvent.keyboard('{Enter}');
    expect(onOpen).toHaveBeenCalledWith('Anouk Peeters');
    expect(field).toHaveFocus();
  });

  it('shows the empty line, closes on Escape and clears on a second Escape', async () => {
    render(<SearchApp onOpen={vi.fn()} />);
    const field = screen.getByRole('combobox', { name: 'Search' });
    await userEvent.type(field, 'zz');
    expect(screen.getByText('Nothing matches “zz”.')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(field).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{Escape}');
    expect(field).toHaveValue('');
  });

  it('focuses the field with the / shortcut', async () => {
    render(<SearchApp onOpen={vi.fn()} />);
    await userEvent.keyboard('/');
    expect(screen.getByRole('combobox', { name: 'Search' })).toHaveFocus();
  });
});
