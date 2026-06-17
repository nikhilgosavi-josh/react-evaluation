import { render, screen, act } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import { describe, it, expect, beforeEach, vi } from 'vitest';

const TestComponent = () => {
  const { isLoggedIn, user, saveSession, clearSession, token } = useAuth();
  return (
    <div>
      <div data-testid="is-logged-in">{isLoggedIn.toString()}</div>
      <div data-testid="user">{user?.email || 'no user'}</div>
      <div data-testid="token">{token || 'no token'}</div>
      <button onClick={() => saveSession('mock-token', { email: 'test@bank.com' })}>
        Login
      </button>
      <button onClick={clearSession}>Logout</button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('initializes as logged out when localStorage is empty', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('is-logged-in')).toHaveTextContent('false');
    expect(screen.getByTestId('user')).toHaveTextContent('no user');
    expect(screen.getByTestId('token')).toHaveTextContent('no token');
  });

  it('initializes as logged in when localStorage has data', () => {
    localStorage.setItem('rg_token', 'existing-token');
    localStorage.setItem('rg_user', JSON.stringify({ email: 'existing@bank.com' }));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('is-logged-in')).toHaveTextContent('true');
    expect(screen.getByTestId('user')).toHaveTextContent('existing@bank.com');
    expect(screen.getByTestId('token')).toHaveTextContent('existing-token');
  });

  it('updates state and localStorage on saveSession', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    act(() => {
      screen.getByText('Login').click();
    });

    expect(screen.getByTestId('is-logged-in')).toHaveTextContent('true');
    expect(screen.getByTestId('user')).toHaveTextContent('test@bank.com');
    expect(screen.getByTestId('token')).toHaveTextContent('mock-token');
    expect(localStorage.getItem('rg_token')).toBe('mock-token');
    expect(JSON.parse(localStorage.getItem('rg_user')!)).toEqual({ email: 'test@bank.com' });
  });

  it('clears state and localStorage on clearSession', () => {
    localStorage.setItem('rg_token', 'token');
    localStorage.setItem('rg_user', JSON.stringify({ email: 'test@bank.com' }));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    act(() => {
      screen.getByText('Logout').click();
    });

    expect(screen.getByTestId('is-logged-in')).toHaveTextContent('false');
    expect(screen.getByTestId('user')).toHaveTextContent('no user');
    expect(screen.getByTestId('token')).toHaveTextContent('no token');
    expect(localStorage.getItem('rg_token')).toBeNull();
    expect(localStorage.getItem('rg_user')).toBeNull();
  });
});
