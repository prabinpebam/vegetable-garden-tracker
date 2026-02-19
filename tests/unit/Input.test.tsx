import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '@renderer/components/ui/Input/Input';

describe('Input', () => {
  it('renders with label', () => {
    render(<Input label="Name" value="" onChange={() => {}} />);
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('calls onChange when typing', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Input value="" onChange={onChange} placeholder="Type here" />);
    await user.type(screen.getByPlaceholderText('Type here'), 'hello');
    expect(onChange).toHaveBeenCalled();
  });

  it('shows error message', () => {
    render(<Input value="" onChange={() => {}} error="Required field" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required field');
  });

  it('shows helper text when no error', () => {
    render(<Input value="" onChange={() => {}} helperText="Enter your name" />);
    expect(screen.getByText('Enter your name')).toBeInTheDocument();
  });

  it('marks input as invalid when error present', () => {
    render(<Input value="" onChange={() => {}} error="Bad" label="Field" />);
    expect(screen.getByLabelText('Field')).toHaveAttribute('aria-invalid', 'true');
  });
});
