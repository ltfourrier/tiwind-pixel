import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button, Dialog, Heading, StandaloneLayout, TextLink } from '../src';

function Confirm({ onDelete }: { onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete key</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete this key?"
        actions={
          <>
            <Button autoFocus onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={onDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p>Scripts using it stop working.</p>
      </Dialog>
    </>
  );
}

describe('Dialog', () => {
  it('opens on demand, names itself from its title and focuses Cancel', async () => {
    render(<Confirm onDelete={vi.fn()} />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete key' }));
    const dialog = screen.getByRole('dialog', { name: 'Delete this key?' });
    expect(dialog).toHaveAttribute('open');
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(dialog).not.toHaveAttribute('open');
  });
});

describe('Heading', () => {
  it('renders level 1 and level 2', () => {
    render(
      <>
        <Heading>Accounts</Heading>
        <Heading level={2}>Permissions</Heading>
      </>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Accounts' })).toHaveClass(
      'tp-screen-title',
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Permissions' })).toHaveClass(
      'tp-section-title',
    );
  });
});

describe('TextLink', () => {
  it('is a link with href and a button without', () => {
    render(
      <>
        <TextLink href="/keys">Keys</TextLink>
        <TextLink onClick={() => {}}>Revoke</TextLink>
      </>,
    );
    expect(screen.getByRole('link', { name: 'Keys' })).toHaveAttribute('href', '/keys');
    expect(screen.getByRole('button', { name: 'Revoke' })).toHaveAttribute('type', 'button');
  });
});

describe('StandaloneLayout', () => {
  it('frames one window under a bar with no search', () => {
    render(
      <StandaloneLayout appTitle="Vault" title="Sign in">
        <p>Welcome back.</p>
      </StandaloneLayout>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Sign in' })).toHaveTextContent('Welcome back.');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });
});
