import { renderHook, waitFor, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi, describe, it, expect } from 'vitest';
import { useTransactions, useCreateTransaction } from './useTransactions';
import { getTransactions, createTransaction } from '../api/transactions';

vi.mock('../api/transactions', () => ({
  getTransactions: vi.fn(),
  createTransaction: vi.fn(),
}));

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

describe('useTransactions', () => {
  it('fetches transactions with given params', async () => {
    const mockTxs = { data: [], total: 0, meta: {} };
    vi.mocked(getTransactions).mockResolvedValue(mockTxs as any);

    const { result } = renderHook(() => useTransactions({ offset: 8 }), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
      expect(getTransactions).toHaveBeenCalledWith({ offset: 8 });
    });
  });
});

describe('useCreateTransaction', () => {
  it('creates a transaction and triggers success', async () => {
    const mockResult = { transaction_id: 'tx1', risk_level: 'LOW' };
    vi.mocked(createTransaction).mockResolvedValue(mockResult as any);

    const { result } = renderHook(() => useCreateTransaction(), { wrapper });

    await act(async () => {
      result.current.mutate({ transaction_type: 'TRANSFER', receiver_id: 'rec1', amount: 100, device_id: 'dev-1', transaction_time: new Date().toISOString() });
    });

    await waitFor(() => {
      expect(createTransaction).toHaveBeenCalledWith({ transaction_type: 'TRANSFER', receiver_id: 'rec1', amount: 100, device_id: 'dev-1', transaction_time: expect.any(String) });
    });
  });
});
