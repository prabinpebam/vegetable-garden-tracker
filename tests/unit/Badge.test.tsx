import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '@renderer/components/ui/Badge/Badge';

describe('Badge', () => {
  it('renders children text', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('applies variant class', () => {
    const { container } = render(<Badge variant="success">Active</Badge>);
    expect((container.firstChild as HTMLElement).className).toContain('success');
  });

  it('shows dot when dot prop is true', () => {
    const { container } = render(<Badge dot>Status</Badge>);
    const el = container.firstChild as HTMLElement;
    expect(el.querySelector('[class*="dot"]')).not.toBeNull();
  });

  it('applies size class', () => {
    const { container } = render(<Badge size="sm">Small</Badge>);
    expect((container.firstChild as HTMLElement).className).toContain('sm');
  });
});
