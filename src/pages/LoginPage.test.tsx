import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test/test-utils';
import LoginPage from './LoginPage';
import { login } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';

vi.mock('../api/auth', () => ({
  login: vi.fn(),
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

describe('LoginPage', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
  });

  it('renders all essential elements', () => {
    renderWithProviders(<LoginPage />);

    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('analyst@bank.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••••••••')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    expect(screen.getByText(/create account →/i)).toBeInTheDocument();
  });

  it('shows validation errors for empty fields', async () => {
    renderWithProviders(<LoginPage />);

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });
  });

  it('shows validation error for invalid email format', async () => {
    renderWithProviders(<LoginPage />);

    const emailInput = screen.getByPlaceholderText('analyst@bank.com');
    await userEvent.type(emailInput, 'invalid-email');

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
    });
  });

  it('handles successful login and redirects to dashboard', async () => {
    const token = 'mock-token';

    vi.mocked(login).mockResolvedValue({
      access_token: token,
      token_type: 'Bearer',
      expires_in: 3600,
    });

    renderWithProviders(<LoginPage />);

    await userEvent.type(screen.getByPlaceholderText('analyst@bank.com'), 'test@bank.com');
    await userEvent.type(screen.getByPlaceholderText('••••••••••••'), 'password123');

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(login).toHaveBeenCalledWith(expect.objectContaining({
        email: 'test@bank.com',
        password: 'password123',
      }));
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });

  it('handles failed login and displays error banner', async () => {
    vi.mocked(login).mockRejectedValue(new Error('Invalid credentials'));

    renderWithProviders(<LoginPage />);

    await userEvent.type(screen.getByPlaceholderText('analyst@bank.com'), 'wrong@bank.com');
    await userEvent.type(screen.getByPlaceholderText('••••••••••••'), 'wrongpass');

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
    });
  });

  it('toggles password visibility', async () => {
    renderWithProviders(<LoginPage />);

    const toggleButton = screen.getByText(/show/i);
    const passwordInput = screen.getByPlaceholderText('••••••••••••');

    expect(passwordInput).toHaveAttribute('type', 'password');

    await userEvent.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(screen.getByText(/hide/i)).toBeInTheDocument();

    await userEvent.click(screen.getByText(/hide/i));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
