import { DASHBOARD_CONFIG } from '../constants';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test/test-utils';
import DashboardPage from './DashboardPage';
import { getTransactions, createTransaction } from '../api/transactions';
import { useNavigate } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import type { Transaction } from '../types';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(() => vi.fn()),
  };
});

vi.mock('../api/transactions', () => ({
  getTransactions: vi.fn(),
  createTransaction: vi.fn(),
}));

describe('DashboardPage', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
    vi.mocked(getTransactions).mockResolvedValue({
      data: [],
      total: 0,
      meta: { limit: 8, offset: 0 },
    });
    localStorage.clear();
    // Mock user session for dashboard access
    localStorage.setItem('rg_token', 'mock-token');
    localStorage.setItem('rg_user', JSON.stringify({ email: 'test@bank.com', role: 'USER' }));
  });

  it('renders the dashboard shell and user info', () => {
    renderWithProviders(<DashboardPage />);

    expect(screen.getByText(/neuralyn/i)).toBeInTheDocument();
    expect(screen.getByText('test@bank.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign out/i })).toBeInTheDocument();
  });

  it('renders different status badges correctly', async () => {
    const mockTxs: Transaction[] = [
      {
        ID: 'tx-1',
        UserID: 'user-1',
        TransactionType: 'TRANSFER',
        Amount: 10.0,
        ReceiverID: 'rec-1',
        DeviceID: 'dev-1',
        IPAddress: '127.0.0.1',
        TransactionStatus: 'COMPLETED',
        TransactionTime: new Date().toISOString(),
        CreatedAt: new Date().toISOString(),
        UpdatedAt: new Date().toISOString(),
      },
      {
        ID: 'tx-2',
        UserID: 'user-1',
        TransactionType: 'TRANSFER',
        Amount: 20.0,
        ReceiverID: 'rec-2',
        DeviceID: 'dev-1',
        IPAddress: '127.0.0.1',
        TransactionStatus: 'PENDING',
        TransactionTime: new Date().toISOString(),
        CreatedAt: new Date().toISOString(),
        UpdatedAt: new Date().toISOString(),
      },
      {
        ID: 'tx-3',
        UserID: 'user-1',
        TransactionType: 'TRANSFER',
        Amount: 30.0,
        ReceiverID: 'rec-3',
        DeviceID: 'dev-1',
        IPAddress: '127.0.0.1',
        TransactionStatus: 'FAILED',
        TransactionTime: new Date().toISOString(),
        CreatedAt: new Date().toISOString(),
        UpdatedAt: new Date().toISOString(),
      },
    ];

    vi.mocked(getTransactions).mockResolvedValue({
      data: mockTxs,
      total: 3,
      meta: { limit: 8, offset: 0 },
    });

    renderWithProviders(<DashboardPage />);

    expect(await screen.findByText('COMPLETED')).toBeInTheDocument();
    expect(screen.getByText('PENDING')).toBeInTheDocument();
    expect(screen.getByText('FAILED')).toBeInTheDocument();
  });

  it('handles transaction list loading and success states', async () => {
    const mockTxs: Transaction[] = [
      {
        ID: 'tx-1',
        UserID: 'user-1',
        TransactionType: 'TRANSFER',
        Amount: 100.0,
        ReceiverID: 'receiver-1',
        DeviceID: 'dev-1',
        IPAddress: '127.0.0.1',
        TransactionStatus: 'COMPLETED',
        TransactionTime: new Date().toISOString(),
        CreatedAt: new Date().toISOString(),
        UpdatedAt: new Date().toISOString(),
      },
    ];

    vi.mocked(getTransactions).mockResolvedValue({
      data: mockTxs,
      total: 1,
      meta: { limit: 8, offset: 0 },
    });

    renderWithProviders(<DashboardPage />);

    expect(screen.getByText(/loading\.\.\./i)).toBeInTheDocument();

    expect(await screen.findByText('$100.00')).toBeInTheDocument();
    expect(screen.getByText(/1 transaction/i)).toBeInTheDocument();
  });

  it('handles empty transaction list state', async () => {
    vi.mocked(getTransactions).mockResolvedValue({
      data: [],
      total: 0,
      meta: { limit: 8, offset: 0 },
    });

    renderWithProviders(<DashboardPage />);

    expect(await screen.findByText(/no transactions/i)).toBeInTheDocument();
  });

  it('allows changing transaction types', async () => {
    renderWithProviders(<DashboardPage />);

    const types = ['PAYMENT', 'WITHDRAWAL', 'DEPOSIT'];
    for (const type of types) {
      const btn = screen.getByText(new RegExp(type, 'i'));
      await userEvent.click(btn);
      expect(btn).toHaveClass('border-white bg-white/10 text-white');
    }
  });

  it('handles transaction list error state and retry', async () => {
    vi.mocked(getTransactions).mockRejectedValue(new Error('Fetch failed'));

    renderWithProviders(<DashboardPage />);

    expect(await screen.findByText(/failed to load transactions/i)).toBeInTheDocument();

    const retryButton = screen.getByText(/retry →/i);
    vi.mocked(getTransactions).mockResolvedValue({
      data: [],
      total: 0,
      meta: { limit: 8, offset: 0 },
    });
    await userEvent.click(retryButton);

    await waitFor(() => {
      expect(screen.queryByText(/failed to load transactions/i)).not.toBeInTheDocument();
    });
  });

  it('validates transaction form fields', async () => {
    renderWithProviders(<DashboardPage />);

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await userEvent.click(submitButton);

    expect(await screen.findByText(/receiver id is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/amount must be greater than 0/i)).toBeInTheDocument();
  });

  it('handles successful transaction submission and shows risk result', async () => {
    const mockRiskResult = {
      transaction_id: 'txn-123',
      risk_level: 'HIGH' as const,
      risk_score: 85,
      decision: 'BLOCK' as const,
      evaluated_at: new Date().toISOString(),
    };

    vi.mocked(createTransaction).mockResolvedValue({
      risk_result: mockRiskResult,
    });

    renderWithProviders(<DashboardPage />);

    await userEvent.type(screen.getByPlaceholderText(/uuid of the receiver/i), 'rec-123');
    await userEvent.type(screen.getByPlaceholderText('0.00'), '500');

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('HIGH')).toBeInTheDocument();
      expect(screen.getByText('85')).toBeInTheDocument();
      expect(screen.getByText(/BLOCK/i)).toBeInTheDocument();
    });
  });

  it('handles successful transaction submission with MEDIUM risk', async () => {
    const mockRiskResult = {
      transaction_id: 'txn-456',
      risk_level: 'MEDIUM' as const,
      risk_score: 45,
      decision: 'REVIEW' as const,
      evaluated_at: new Date().toISOString(),
    };

    vi.mocked(createTransaction).mockResolvedValue({
      risk_result: mockRiskResult,
    });

    renderWithProviders(<DashboardPage />);

    await userEvent.type(screen.getByPlaceholderText(/uuid of the receiver/i), 'rec-456');
    await userEvent.type(screen.getByPlaceholderText('0.00'), '100');

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('MEDIUM')).toBeInTheDocument();
      expect(screen.getByText('45')).toBeInTheDocument();
      expect(screen.getByText(/REVIEW/i)).toBeInTheDocument();
    });
  });

  it('handles successful transaction submission with LOW risk', async () => {
    const mockRiskResult = {
      transaction_id: 'txn-789',
      risk_level: 'LOW' as const,
      risk_score: 10,
      decision: 'APPROVE' as const,
      evaluated_at: new Date().toISOString(),
    };

    vi.mocked(createTransaction).mockResolvedValue({
      risk_result: mockRiskResult,
    });

    renderWithProviders(<DashboardPage />);

    await userEvent.type(screen.getByPlaceholderText(/uuid of the receiver/i), 'rec-789');
    await userEvent.type(screen.getByPlaceholderText('0.00'), '10');

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('LOW')).toBeInTheDocument();
      expect(screen.getByText('10')).toBeInTheDocument();
      expect(screen.getByText(/APPROVE/i)).toBeInTheDocument();
    });
  });

  it('handles resetting the transaction form after success', async () => {
    const mockRiskResult = {
      transaction_id: 'txn-123',
      risk_level: 'HIGH' as const,
      risk_score: 85,
      decision: 'BLOCK' as const,
      evaluated_at: new Date().toISOString(),
    };

    vi.mocked(createTransaction).mockResolvedValue({
      risk_result: mockRiskResult,
    });

    renderWithProviders(<DashboardPage />);

    await userEvent.type(screen.getByPlaceholderText(/uuid of the receiver/i), 'rec-123');
    await userEvent.type(screen.getByPlaceholderText('0.00'), '500');

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('HIGH')).toBeInTheDocument();
    });

    const newButton = screen.getByRole('button', { name: /new/i });
    await userEvent.click(newButton);

    expect(screen.getByPlaceholderText(/uuid of the receiver/i)).toHaveValue('');
    expect(screen.getByPlaceholderText('0.00')).toHaveValue(0); // React Hook Form default for number is 0 in this component
  });

  it('handles transaction submission failure', async () => {
    vi.mocked(createTransaction).mockRejectedValue(new Error('API Error'));

    renderWithProviders(<DashboardPage />);

    await userEvent.type(screen.getByPlaceholderText(/uuid of the receiver/i), 'rec-123');
    await userEvent.type(screen.getByPlaceholderText('0.00'), '500');

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/api error/i)).toBeInTheDocument();
    });
  });

  it('handles pagination navigation and disabled states', async () => {
    vi.mocked(getTransactions).mockResolvedValue({
      data: Array(DASHBOARD_CONFIG.LIMIT).fill(null).map((_, i) => ({
        ID: `tx-${i}`,
        UserID: 'user-1',
        TransactionType: 'TRANSFER',
        Amount: 10,
        ReceiverID: 'rec',
        DeviceID: 'dev-1',
        IPAddress: '127.0.0.1',
        TransactionStatus: 'COMPLETED',
        TransactionTime: new Date().toISOString(),
        CreatedAt: new Date().toISOString(),
        UpdatedAt: new Date().toISOString(),
      })),
      total: 25,
      meta: { limit: DASHBOARD_CONFIG.LIMIT, offset: 0 },
    });

    renderWithProviders(<DashboardPage />);

    await waitFor(() => {
      expect(screen.getByText(/page 1 of 3/i)).toBeInTheDocument();
    });

    expect(screen.getByText(/← prev/i)).toBeDisabled();
    expect(screen.getByText(/next →/i)).not.toBeDisabled();

    await userEvent.click(screen.getByText(/next →/i));
    await waitFor(() => {
      expect(screen.getByText(/page 2 of 3/i)).toBeInTheDocument();
    });

    expect(screen.getByText(/← prev/i)).not.toBeDisabled();
    expect(screen.getByText(/next →/i)).not.toBeDisabled();

    await userEvent.click(screen.getByText(/next →/i));
    await waitFor(() => {
      expect(screen.getByText(/page 3 of 3/i)).toBeInTheDocument();
    });

    expect(screen.getByText(/← prev/i)).not.toBeDisabled();
    expect(screen.getByText(/next →/i)).toBeDisabled();

    await userEvent.click(screen.getByText(/← prev/i));
    await waitFor(() => {
      expect(screen.getByText(/page 2 of 3/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/page 2 of 3/i)).toBeInTheDocument();
  });


  it('handles table refresh', async () => {
    vi.mocked(getTransactions).mockResolvedValue({
      data: [],
      total: 0,
      meta: { limit: 8, offset: 0 },
    });

    renderWithProviders(<DashboardPage />);

    const refreshButton = screen.getByTitle('Refresh');
    await userEvent.click(refreshButton);

    expect(getTransactions).toHaveBeenCalled();
  });

  it('handles sign out and redirection', async () => {
    renderWithProviders(<DashboardPage />);

    const signOutButton = screen.getByRole('button', { name: /sign out/i });
    fireEvent.click(signOutButton);

    expect(mockNavigate).toHaveBeenCalledWith('/login');
    expect(localStorage.getItem('rg_token')).toBeNull();
  });
});
