import { screen, render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PasswordStrength from './PasswordStrength';

describe('PasswordStrength', () => {
  it('returns null when password is empty', () => {
    const { container } = render(<PasswordStrength password="" />);
    expect(container.firstChild).toBeNull();
  });

  it('shows "Weak" for password with only 1 criterion (e.g., length only)', () => {
    render(<PasswordStrength password="abcdefgh" />);
    expect(screen.getByText('Weak')).toBeInTheDocument();
    expect(screen.getByText('✓ 8+ chars')).toBeInTheDocument();
    expect(screen.getByText('○ Uppercase')).toBeInTheDocument();
    expect(screen.getByText('○ Number')).toBeInTheDocument();
    expect(screen.getByText('○ Symbol')).toBeInTheDocument();
  });

  it('shows "Fair" for password with 2 criteria', () => {
    render(<PasswordStrength password="Abcdefgh" />);
    expect(screen.getByText('Fair')).toBeInTheDocument();
    expect(screen.getByText('✓ 8+ chars')).toBeInTheDocument();
    expect(screen.getByText('✓ Uppercase')).toBeInTheDocument();
    expect(screen.getByText('○ Number')).toBeInTheDocument();
    expect(screen.getByText('○ Symbol')).toBeInTheDocument();
  });

  it('shows "Good" for password with 3 criteria', () => {
    render(<PasswordStrength password="Abcdefg1" />);
    expect(screen.getByText('Good')).toBeInTheDocument();
    expect(screen.getByText('✓ 8+ chars')).toBeInTheDocument();
    expect(screen.getByText('✓ Uppercase')).toBeInTheDocument();
    expect(screen.getByText('✓ Number')).toBeInTheDocument();
    expect(screen.getByText('○ Symbol')).toBeInTheDocument();
  });

  it('shows "Strong" for password with all 4 criteria', () => {
    render(<PasswordStrength password="Abcdefg1!" />);
    expect(screen.getByText('Strong')).toBeInTheDocument();
    expect(screen.getByText('✓ 8+ chars')).toBeInTheDocument();
    expect(screen.getByText('✓ Uppercase')).toBeInTheDocument();
    expect(screen.getByText('✓ Number')).toBeInTheDocument();
    expect(screen.getByText('✓ Symbol')).toBeInTheDocument();
  });
});
