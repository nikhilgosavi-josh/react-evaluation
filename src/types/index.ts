
export type Role = "USER" | "ADMIN";

export interface LoginRequest {
  email: string;
  password: string;
  device_id: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface SignupRequest {
  email: string;
  password: string;
  role: Role;
  device_id: string;
}

export interface SignupResponse {
  user_id: string;
  email: string;
  role: Role;
  access_token: string;
  token_type: string;
  expires_in: number;
}


export interface AuthUser {
  email: string;
}


export interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  deviceId: string;
  isLoggedIn: boolean;
  saveSession: (token: string, user: AuthUser) => void;
  clearSession: () => void;
}


export type TransactionType = "TRANSFER" | "PAYMENT" | "WITHDRAWAL" | "DEPOSIT";
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH";
export type RiskDecision = "APPROVE" | "REVIEW" | "BLOCK";
export type TransactionStatus = "COMPLETED" | "PENDING" | "FAILED";

export interface CreateTransactionRequest {
  transaction_type: TransactionType;
  receiver_id: string;
  amount: number;
  device_id: string;
  transaction_time: string; // ISO string
}

export interface RiskResult {
  transaction_id: string;
  risk_score: number;
  risk_level: RiskLevel;
  decision: RiskDecision;
  evaluated_at: string;
}

export interface CreateTransactionResponse {
  risk_result: RiskResult;
}

export interface Transaction {
  ID: string;
  UserID: string;
  TransactionType: TransactionType;
  ReceiverID: string;
  Amount: number;
  DeviceID: string;
  IPAddress: string;
  TransactionStatus: TransactionStatus;
  TransactionTime: string;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface GetTransactionsResponse {
  data: Transaction[];
  total: number;
  meta: {
    limit: number;
    offset: number;
  };
}


export interface ApiError {
  message: string;
}
