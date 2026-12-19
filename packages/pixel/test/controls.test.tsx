import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, Checkbox, DateInput, Field, TextArea, TextInput } from '../src';

describe('Button', () => {
  it('is a plain button by default and calls onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('tp-button', 'tp-button--default');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('draws the primary variant and forced states', () => {
    render(
      <Button variant="primary" selected pressed>
        Create key
      </Button>,
    );
    expect(screen.getByRole('button')).toHaveClass(
      'tp-button--primary',
      'is-selected',
      'is-pressed',
    );
  });
});

describe('TextInput', () => {
  it('uses the placeholder as its name when nothing else names it', () => {
    render(<TextInput placeholder="Search accounts..." />);
    expect(screen.getByRole('textbox', { name: 'Search accounts...' })).toBeInTheDocument();
  });

  it('marks itself invalid', () => {
    render(<TextInput ariaLabel="Name" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });
});

describe('TextArea', () => {
  it('sizes itself from its rows and turns spellcheck off in monospace', () => {
    render(<TextArea ariaLabel="Key" rows={3} monospace />);
    const area = screen.getByRole('textbox');
    expect(area).toHaveStyle({ height: '54px' });
    expect(area).toHaveAttribute('spellcheck', 'false');
    expect(area).toHaveClass('tp-code');
  });
});

describe('Field', () => {
  it('labels its control and links the hint and the error', () => {
    render(
      <Field label="Name" hint="Shown to other people." error="Enter a name.">
        <TextInput placeholder="Ana Ruiz" />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter a name. Shown to other people.');
  });
});

describe('Checkbox', () => {
  it('toggles from its label', async () => {
    const onChange = vi.fn();
    render(<Checkbox label="I understand" onChange={onChange} />);
    await userEvent.click(screen.getByText('I understand'));
    expect(screen.getByRole('checkbox', { name: 'I understand' })).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
  });
});

describe('DateInput', () => {
  it('clears its value with the Clear button', async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        ariaLabel="Expires"
        defaultValue="2026-12-31"
        clearable
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByLabelText('Expires');
    expect(input).toHaveValue('2026-12-31');
    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(input).toHaveValue('');
    expect(onValueChange).toHaveBeenCalledWith('', expect.anything());
    expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled();
  });
});
