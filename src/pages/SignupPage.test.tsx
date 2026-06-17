import { screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test/test-utils';
import SignupPage from './SignupPage';
import { signup } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';

vi.mock('../api/auth', () => ({
  signup: vi.fn(),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(() => vi.fn()),
    Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
      <a href={to}>{children}</a>
    ),
  };
});

describe('SignupPage', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
  });

  it('renders all essential elements', () => {
    renderWithProviders(<SignupPage />);

    expect(screen.getByRole('heading', { name: /create account/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('analyst@bank.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Min. 8 characters')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Re-enter password')).toBeInTheDocument();
    expect(screen.getByText(/account role/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
  });

  it('shows validation errors for short password', async () => {
    renderWithProviders(<SignupPage />);

    const passwordInput = screen.getByPlaceholderText('Min. 8 characters');
    await userEvent.type(passwordInput, 'short');

    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);

    expect(await screen.findByText(/password must be at least 8 characters/i)).toBeInTheDocument();
  });

  it('shows validation error when passwords do not match', async () => {
    renderWithProviders(<SignupPage />);

    await userEvent.type(screen.getByPlaceholderText('Min. 8 characters'), 'password123');
    await userEvent.type(screen.getByPlaceholderText('Re-enter password'), 'password456');

    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);

    expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument();
  });

  it('handles successful account creation and redirects to login', async () => {
    vi.mocked(signup).mockResolvedValue({
      user_id: 'user-123',
      email: 'new@bank.com',
      role: 'USER',
      access_token: 'mock-token',
      token_type: 'Bearer',
      expires_in: 3600,
    });

    renderWithProviders(<SignupPage />);

    await userEvent.type(screen.getByPlaceholderText('analyst@bank.com'), 'new@bank.com');
    await userEvent.type(screen.getByPlaceholderText('Min. 8 characters'), 'password123');
    await userEvent.type(screen.getByPlaceholderText('Re-enter password'), 'password123');

    const submitButton = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/account created!/i)).toBeInTheDocument();
    });

    // The redirect happens after 2 seconds via setTimeout
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/login');
    }, { timeout: 3000 });
  });

  it('handles failed account creation and displays error banner', async () => {
    vi.mocked(signup).mockRejectedValue(new Error('Email already exists'));

    renderWithProviders(<SignupPage />);

    await userEvent.type(screen.getByPlaceholderText('analyst@bank.com'), 'exists@bank.com');
    await userEvent.type(screen.getByPlaceholderText('Min. 8 characters'), 'password123');
    await userEvent.type(screen.getByPlaceholderText('Re-enter password'), 'password123');

    const submitButton = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/email already exists/i)).toBeInTheDocument();
    });
  });

  it('toggles password visibility', async () => {
    renderWithProviders(<SignupPage />);

    const toggleButton = screen.getByText(/show/i);
    const passwordInput = screen.getByPlaceholderText('Min. 8 characters');

    expect(passwordInput).toHaveAttribute('type', 'password');

    await userEvent.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(screen.getByText(/hide/i)).toBeInTheDocument();
  });

  it('allows changing account role', async () => {
    renderWithProviders(<SignupPage />);

    const adminRoleText = screen.getByText(/admin/i);
    const adminRoleButton = adminRoleText.closest('button');

    if (!adminRoleButton) throw new Error('Admin role button not found');
    await userEvent.click(adminRoleButton);

    expect(adminRoleButton).toHaveClass('border-white bg-white/5');
  });
});
