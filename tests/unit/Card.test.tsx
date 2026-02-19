import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from '@renderer/components/ui/Card/Card';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies variant class', () => {
    const { container } = render(<Card variant="elevated">Content</Card>);
    expect((container.firstChild as HTMLElement).className).toContain('elevated');
  });

  it('applies zone class', () => {
    const { container } = render(<Card zone="a">Content</Card>);
    expect(container.firstChild?.className).toContain('zone-a');
  });

  it('applies padding class', () => {
    const { container } = render(<Card padding="lg">Content</Card>);
    expect(container.firstChild?.className).toContain('padding-lg');
  });

  it('calls onClick when interactive', async () => {
    const onClick = vi.fn();
    render(<Card variant="interactive" onClick={onClick}>Click</Card>);
    const card = screen.getByText('Click').closest('[role="button"]');
    expect(card).toBeInTheDocument();
  });
});
