import { useState, useCallback } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTransactions } from "../hooks/useTransactions";
import { LogOut } from "lucide-react";
import { DASHBOARD_CONFIG } from "../constants";
import TransactionForm from "../components/dashboard/TransactionForm";
import TransactionTable from "../components/dashboard/TransactionTable";

export default function DashboardPage() {
  const { user, deviceId, clearSession } = useAuth();
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(0);
  const LIMIT = DASHBOARD_CONFIG.LIMIT;

  const { data, isLoading, isError, refetch } = useTransactions({ offset: page * LIMIT, limit: LIMIT });

  const handleLogout = useCallback((): void => {
    clearSession();
    navigate("/login");
  }, [clearSession, navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col text-foreground">
      <nav className="border-b border-border px-6 py-3.5 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-white rounded-sm flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12L7 2L12 12" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 8.5H10" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-sm font-bold tracking-tight text-white uppercase">{DASHBOARD_CONFIG.TITLE}</span>
          <span className="text-[10px] text-muted-foreground border border-border px-2 py-0.5 rounded-sm tracking-wider hidden sm:inline">
            {DASHBOARD_CONFIG.SUBTITLE}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
            <span className="text-xs text-muted-foreground">{user?.email}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 border border-border text-muted-foreground hover:text-white hover:bg-white/5 font-medium text-[11px] tracking-widest uppercase rounded-lg transition-all"
          >
            <LogOut size={13} />
            <span className="hidden sm:inline">{DASHBOARD_CONFIG.SIGN_OUT}</span>
          </button>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row flex-1 gap-6 p-6 max-w-[1400px] mx-auto w-full">

        <div className="w-full lg:w-[380px] flex-shrink-0 space-y-4">
          <TransactionForm deviceId={deviceId} />
        </div>

        <div className="flex-1 min-w-0">
          <TransactionTable
            transactions={data?.data ?? []}
            total={data?.total ?? 0}
            page={page}
            limit={LIMIT}
            onPageChange={setPage}
            isLoading={isLoading}
            isError={isError}
            onRetry={refetch}
          />
        </div>
      </div>
    </div>
  );
}
