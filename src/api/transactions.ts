import axiosInstance from "./axiosInstance";
import { API_ENDPOINTS } from "../constants";
import type {
  CreateTransactionRequest,
  CreateTransactionResponse,
  GetTransactionsResponse,
} from "../types";

export interface GetTransactionsParams {
  offset?: number;
  limit?: number;
}

export async function createTransaction(
  payload: CreateTransactionRequest
): Promise<CreateTransactionResponse> {
  const { data } = await axiosInstance.post<CreateTransactionResponse>(
    API_ENDPOINTS.TRANSACTION,
    payload
  );
  return data;
}

export async function getTransactions(
  params: GetTransactionsParams = {}
): Promise<GetTransactionsResponse> {
  const { data } = await axiosInstance.get<GetTransactionsResponse>(
    API_ENDPOINTS.TRANSACTIONS,
    { params: { offset: params.offset ?? 0, limit: params.limit ?? 10 } }
  );
  return data;
}
