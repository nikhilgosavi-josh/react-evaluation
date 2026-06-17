import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { API_CONFIG, AUTH_KEYS } from "../constants";
import { getTransactions, createTransaction } from "../api/transactions";
import type { GetTransactionsParams } from "../api/transactions";
import type { CreateTransactionRequest } from "../types";

export function useTransactions(params: GetTransactionsParams = {}) {
  return useQuery({
    queryKey: [AUTH_KEYS.TRANSACTIONS, params],
    queryFn: () => getTransactions(params),
    staleTime: API_CONFIG.TRANSACTIONS_STALE_TIME,        // treat data as fresh for 30s
    refetchOnWindowFocus: true,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTransactionRequest) => createTransaction(payload),
    onSuccess: () => {
      // Invalidate ALL transaction queries so every page refetches
      queryClient.invalidateQueries({ queryKey: [AUTH_KEYS.TRANSACTIONS] });
    },
  });
}
