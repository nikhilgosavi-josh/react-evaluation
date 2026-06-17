import { renderHook, waitFor, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { useLogin } from './useLogin';
import { useSignup } from './useSignup';
import { login, signup } from '../api/auth';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

vi.mock('../api/auth', () => ({
  login: vi.fn(),
  signup: vi.fn(),
}));

vi.mock('../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    <MemoryRouter>
      {children}
    </MemoryRouter>
  </QueryClientProvider>
);

describe('useLogin', () => {
  const mockSaveSession = vi.fn();
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuth).mockReturnValue({
      saveSession: mockSaveSession,
      clearSession: vi.fn(),
      isLoggedIn: false,
      user: null,
      token: null,
      deviceId: 'dev-1',
    });
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
  });

  it('calls login api and handles success', async () => {
    const mockData = {
      access_token: 'token-123',
      token_type: 'Bearer',
      expires_in: 3600,
    };
    vi.mocked(login).mockResolvedValue(mockData as any);

    const { result } = renderHook(() => useLogin(), { wrapper });

    await act(async () => {
      result.current.mutate({ email: 'test@bank.com', password: 'password123', device_id: 'dev-1' });
    });

    await waitFor(() => {
      expect(login).toHaveBeenCalledWith({ email: 'test@bank.com', password: 'password123', device_id: 'dev-1' });
      expect(mockSaveSession).toHaveBeenCalledWith('token-123', { email: 'test@bank.com' });
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });
});

describe('useSignup', () => {
  it('calls signup api', async () => {
    const mockData = { user_id: 'u1', email: 'new@bank.com', role: 'USER' };
    vi.mocked(signup).mockResolvedValue(mockData as any);

    const { result } = renderHook(() => useSignup(), { wrapper });

    await act(async () => {
      result.current.mutate({ email: 'new@bank.com', password: 'password123', role: 'USER', device_id: 'dev-1' });
    });

    await waitFor(() => {
      expect(signup).toHaveBeenCalledWith({ email: 'new@bank.com', password: 'password123', role: 'USER', device_id: 'dev-1' });
    });
  });
});
