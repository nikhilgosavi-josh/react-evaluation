import React, { useMemo } from "react";
import { RefreshCw, Loader2 } from "lucide-react";
import { UI_TEXT, DASHBOARD_CONFIG } from "../../constants";
import type { Transaction, TransactionType } from "../../types";
import StatusBadge from "./StatusBadge";
import PageBtn from "./PageBtn";

interface TableProps {
  transactions: Transaction[];
  total: number;
  page: number;
  limit: number;
  onPageChange: (p: number) => void;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const TX_TYPE_ICON: Record<TransactionType, string> = DASHBOARD_CONFIG.TX_TYPE_ICON;

const TransactionTable = React.memo(({
  transactions, total, page, limit, onPageChange, isLoading, isError, onRetry,
}: TableProps) => {
  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit]);

  return (
    <div className="bg-card border border-border rounded-2xl flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="space-y-0.5">
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase font-medium">{UI_TEXT.DASHBOARD.TABLE.TITLE}</p>
          <p className="text-white font-semibold">
            {total > 0 ? `${total} transaction${total !== 1 ? "s" : ""}` : "No transactions yet"}
          </p>
        </div>
        <button
          onClick={() => onRetry()}
          className="text-muted-foreground hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
          title="Refresh"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-48 gap-3">
            <Loader2 size={16} className="animate-spin" />
            <span className="text-xs text-muted-foreground tracking-widest uppercase font-medium">{UI_TEXT.DASHBOARD.TABLE.LOADING}</span>
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center h-48 gap-3">
            <span className="text-red-400 text-xs font-medium">{UI_TEXT.DASHBOARD.TABLE.ERROR}</span>
            <button onClick={onRetry} className="text-xs text-white hover:text-foreground transition-colors font-medium">
              {UI_TEXT.DASHBOARD.TABLE.RETRY}
            </button>
          </div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 gap-2">
            <span className="text-muted-foreground text-xs tracking-widest uppercase font-medium">{UI_TEXT.DASHBOARD.TABLE.EMPTY_TITLE}</span>
            <span className="text-muted-foreground/60 text-sm">{UI_TEXT.DASHBOARD.TABLE.EMPTY_SUBTITLE}</span>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {UI_TEXT.DASHBOARD.TABLE.HEADERS.map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-[10px] text-muted-foreground tracking-widest uppercase font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.ID} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3.5">
                    <span className="text-xs text-zinc-300 flex items-center gap-2 font-medium">
                      {TX_TYPE_ICON[tx.TransactionType]}
                      {tx.TransactionType}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm text-white font-medium">
                      ${tx.Amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[11px] text-muted-foreground truncate max-w-[120px] block font-medium" title={tx.ReceiverID}>
                      {tx.ReceiverID.slice(0, 8)}...
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={tx.TransactionStatus} />
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[11px] text-muted-foreground font-medium">
                      {new Date(tx.TransactionTime).toLocaleString("en-US", {
                        month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
                      })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-border">
          <span className="text-[11px] text-muted-foreground font-medium">
            {UI_TEXT.DASHBOARD.TABLE.PAGE_LABEL} {page + 1} of {totalPages}
          </span>
          <div className="flex gap-2">
            <PageBtn onClick={() => onPageChange(page - 1)} disabled={page === 0}>{UI_TEXT.DASHBOARD.TABLE.PREV}</PageBtn>
            <PageBtn onClick={() => onPageChange(page + 1)} disabled={page >= totalPages - 1}>{UI_TEXT.DASHBOARD.TABLE.NEXT}</PageBtn>
          </div>
        </div>
      )}
    </div>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.transactions === nextProps.transactions &&
    prevProps.total === nextProps.total &&
    prevProps.page === nextProps.page &&
    prevProps.isLoading === nextProps.isLoading &&
    prevProps.isError === nextProps.isError
  );
});

export default TransactionTable;
