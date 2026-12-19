import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MagneticButton } from '@/components/ui/MagneticButton';

describe('MagneticButton', () => {
  it('renders internal link correctly with default ghost variant', () => {
    render(<MagneticButton href="/about">About</MagneticButton>);
    const link = screen.getByRole('link', { name: /about/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/about');
    expect(link).not.toHaveAttribute('target');
  });

  it('renders external link with target and rel attributes', () => {
    render(<MagneticButton href="https://example.com" variant="primary">External</MagneticButton>);
    const link = screen.getByRole('link', { name: /external/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('applies custom className correctly', () => {
    render(<MagneticButton href="/" className="custom-class">Home</MagneticButton>);
    const link = screen.getByRole('link', { name: /home/i });
    expect(link).toHaveClass('custom-class');
  });
});
