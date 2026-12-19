import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { AppBar, Sidebar, SidebarItem, SidebarSection, TiBox } from '../src';

describe('TiBox', () => {
  it('toggles aria-expanded when uncontrolled', async () => {
    render(<TiBox controls="nav" />);
    const button = screen.getByRole('button', { name: 'Menu' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'nav');
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});

function Shell() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState('inbox');
  return (
    <>
      <AppBar title="Mail" menuOpen={open} onMenuToggle={setOpen} menuControls="nav" />
      <Sidebar id="nav" open={open} label="Mailboxes">
        <SidebarSection title="Mailboxes">
          <SidebarItem
            label="Inbox"
            icon="inbox"
            count={12}
            selected={selected === 'inbox'}
            onSelect={() => setSelected('inbox')}
          />
          <SidebarItem
            label="Sent"
            icon="sent"
            selected={selected === 'sent'}
            onSelect={() => setSelected('sent')}
          />
        </SidebarSection>
      </Sidebar>
    </>
  );
}

describe('AppBar with Sidebar', () => {
  it('shows the title and a search field', () => {
    render(<AppBar title="Accounts" />);
    expect(screen.getByText('Accounts')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveAttribute(
      'placeholder',
      'Search everywhere...',
    );
  });

  it('leaves the search field out with search={false}', () => {
    render(<AppBar search={false} />);
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('opens and closes the sidebar from the TiBox', async () => {
    render(<Shell />);
    const nav = screen.getByRole('navigation', { name: 'Mailboxes' });
    expect(nav.parentElement).toHaveClass('is-open');
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(nav.parentElement).not.toHaveClass('is-open');
    expect(nav.parentElement).toHaveAttribute('inert');
  });

  it('marks the selected item as the current page', async () => {
    render(<Shell />);
    expect(screen.getByRole('button', { name: /^Inbox/ })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: 'Sent' }));
    expect(screen.getByRole('button', { name: 'Sent' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: /^Inbox/ })).not.toHaveAttribute('aria-current');
  });

  it('collapses a titled section from its heading', async () => {
    render(<Shell />);
    const heading = screen.getByRole('button', { name: 'Mailboxes' });
    expect(heading).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(heading);
    expect(heading).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'Sent' })).not.toBeInTheDocument();
  });
});
