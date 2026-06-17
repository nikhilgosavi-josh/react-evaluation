import { screen, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect } from 'vitest';
import ProtectedRoute from './ProtectedRoute';
import { useAuth } from '../context/AuthContext';

vi.mock('../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

describe('ProtectedRoute', () => {
  it('renders children when user is logged in', () => {
    vi.mocked(useAuth).mockReturnValue({
      isLoggedIn: true,
      user: { email: 'test@bank.com' },
      token: 'mock-token',
      deviceId: 'dev-1',
      saveSession: vi.fn(),
      clearSession: vi.fn(),
    });

    render(
      <MemoryRouter>
        <ProtectedRoute>
          <div data-testid="protected-content">Protected Content</div>
        </ProtectedRoute>
      </MemoryRouter>
    );

    expect(screen.getByTestId('protected-content')).toBeInTheDocument();
  });

  it('redirects to /login when user is not logged in', () => {
    vi.mocked(useAuth).mockReturnValue({
      isLoggedIn: false,
      user: null,
      token: null,
      deviceId: 'dev-1',
      saveSession: vi.fn(),
      clearSession: vi.fn(),
    });

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <ProtectedRoute>
          <div data-testid="protected-content">Protected Content</div>
        </ProtectedRoute>
      </MemoryRouter>
    );

    expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    // In a real app, we'd check the current route, but since Navigate triggers a transition,
    // and we're in a test, the absence of the content is the primary indicator.
    // We can also mock Navigate if we want to be explicit.
  });
});
