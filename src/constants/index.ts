export const AUTH_KEYS = {
  DEVICE_ID: "rg_device_id",
  TOKEN: "rg_token",
  USER: "rg_user",
  TRANSACTIONS: "transactions",
};

export const API_ENDPOINTS = {
  BASE_URL: "http://localhost:8080",
  LOGIN: "/v1/login",
  SIGNUP: "/v1/signup",
  TRANSACTION: "/api/v1/transaction",
  TRANSACTIONS: "/api/v1/transactions",
};

export const API_CONFIG = {
  TIMEOUT: 10000,
  TRANSACTIONS_STALE_TIME: 30000,
};

export const UI_TEXT = {
  DEFAULT_ERROR: "Something went wrong",
  LOGIN: {
    TITLE: "Sign in",
    SUBTITLE: "Monitor transactions and detect fraud in real time.",
    EMAIL_LABEL: "Email Address",
    EMAIL_PLACEHOLDER: "analyst@bank.com",
    PASS_LABEL: "Password",
    PASS_PLACEHOLDER: "••••••••••••",
    BUTTON: "SIGN IN",
    BUTTON_LOADING: "AUTHENTICATING...",
    CATCHPHRASE: "Encrypted · JWT auth · Session 60 min",
    FOOTER: "No account?",
    FOOTER_LINK: "CREATE ACCOUNT →",
    VALIDATION: {
      EMAIL_REQUIRED: "Email is required.",
      EMAIL_INVALID: "Invalid email address.",
      PASS_REQUIRED: "Password is required.",
    },
    PASS_HIDE: "HIDE",
    PASS_SHOW: "SHOW",
  },
  SIGNUP: {
    TITLE: "Create account",
    SUBTITLE: "Start monitoring transactions for fraudulent activity.",
    EMAIL_LABEL: "Email Address",
    EMAIL_PLACEHOLDER: "analyst@bank.com",
    PASS_LABEL: "Password",
    PASS_PLACEHOLDER: "Min. 8 characters",
    CONFIRM_LABEL: "Confirm Password",
    CONFIRM_PLACEHOLDER: "Re-enter password",
    ROLE_LABEL: "Account Role",
    USER_ROLE: { label: "User", desc: "Standard access" },
    ADMIN_ROLE: { label: "Admin", desc: "Full access" },
    BUTTON: "CREATE ACCOUNT",
    BUTTON_LOADING: "CREATING ACCOUNT...",
    SUCCESS_TITLE: "Account created!",
    SUCCESS_SUBTITLE: "Redirecting to sign in...",
    FOOTER: "Already have an account?",
    FOOTER_LINK: "SIGN IN →",
    VALIDATION: {
      EMAIL_REQUIRED: "Email is required.",
      EMAIL_INVALID: "Enter a valid email address.",
      PASS_MIN_8: "Password must be at least 8 characters.",
      CONFIRM_REQUIRED: "Confirmation password is required.",
      PASS_MISMATCH: "Passwords do not match.",
    },
  },
  AUTH_LAYOUT: {
    TITLE: "RiskGuard",
    VERSION: "v1.0",
    STATUS: "SYSTEM OPERATIONAL",
  },
  DASHBOARD: {
    FORM: {
      RECEIVER_REQUIRED: "Receiver ID is required.",
      AMOUNT_POSITIVE: "Amount must be greater than 0",
    },
    TABLE: {
      TITLE: "Transaction History",
      LOADING: "LOADING...",
      ERROR: "Failed to load transactions",
      RETRY: "RETRY →",
      EMPTY_TITLE: "NO TRANSACTIONS",
      EMPTY_SUBTITLE: "Submit your first transaction to see it here",
      HEADERS: ["Type", "Amount", "Receiver", "Status", "Time"],
      PAGE_LABEL: "Page",
      PREV: "← PREV",
      NEXT: "NEXT →",
    },
  },
  PASS_STRENGTH: {
    BAR_COLORS: ["", "bg-red-500", "bg-orange-400", "bg-yellow-400", "bg-emerald-400"],
    LABELS: ["", "Weak", "Fair", "Good", "Strong"],
    TEXT_COLORS: ["", "text-red-400", "text-orange-400", "text-yellow-400", "text-emerald-400"],
    CHECKS: [
      { label: "8+ chars", pattern: (p: string) => p.length >= 8 },
      { label: "Uppercase", pattern: (p: string) => /[A-Z]/.test(p) },
      { label: "Number", pattern: (p: string) => /[0-9]/.test(p) },
      { label: "Symbol", pattern: (p: string) => /[^a-zA-Z0-9]/.test(p) },
    ],
  },
};

export const DASHBOARD_CONFIG = {
  LIMIT: 10,
  TX_TYPES: ["TRANSFER", "PAYMENT", "WITHDRAWAL", "DEPOSIT"] as const,
  TX_TYPE_ICON: {
    TRANSFER: "↗",
    PAYMENT: "💳",
    WITHDRAWAL: "↙",
    DEPOSIT: "↘",
  },
  RISK_COLORS: {
    LOW: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    MEDIUM: "text-yellow-400  bg-yellow-400/10  border-yellow-400/20",
    HIGH: "text-red-400     bg-red-400/10     border-red-400/20",
  },
  DECISION_COLORS: {
    APPROVE: "text-emerald-400",
    REVIEW: "text-yellow-400",
    BLOCK: "text-red-400",
  },
  TITLE: "Neuralyn",
  SUBTITLE: "DASHBOARD",
  SIGN_OUT: "Sign Out",
  FORM_TITLE: "New Transaction",
  FORM_SUBTITLE: "Submit & Evaluate Risk",
  SUBMIT_BUTTON: "SUBMIT",
  SUBMIT_LOADING: "EVALUATING...",
};
