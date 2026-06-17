import { DASHBOARD_CONFIG } from "../../constants";
import type { RiskResult } from "../../types";

interface RiskResultCardProps {
  result: RiskResult;
}

export default function RiskResultCard({ result }: RiskResultCardProps) {
  return (
    <div className={`bg-card border rounded-2xl p-6 space-y-4 ${result.risk_level === "HIGH" ? "border-red-400/30" :
      result.risk_level === "MEDIUM" ? "border-yellow-400/30" : "border-emerald-400/30"
      }`}>
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-muted-foreground tracking-widest uppercase font-medium">Risk Evaluation</p>
        <span className={`text-[10px] px-2 py-1 rounded border tracking-widest font-medium ${DASHBOARD_CONFIG.RISK_COLORS[result.risk_level]}`}>
          {result.risk_level}
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-end justify-between">
          <span className="text-xs text-muted-foreground">Risk Score</span>
          <span className="text-2xl font-bold text-white">{result.risk_score}</span>
        </div>
        <div className="w-full bg-border rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full transition-all ${result.risk_level === "HIGH" ? "bg-red-400" :
              result.risk_level === "MEDIUM" ? "bg-yellow-400" : "bg-emerald-400"
              }`}
            style={{ width: `${Math.min(result.risk_score, 100)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-border">
        <span className="text-xs text-muted-foreground">Decision</span>
        <span className={`text-sm font-bold tracking-widest ${DASHBOARD_CONFIG.DECISION_COLORS[result.decision]}`}>
          {result.decision === "APPROVE" ? "✓" : result.decision === "BLOCK" ? "✕" : "⚠"} {result.decision}
        </span>
      </div>

      <p className="text-[10px] text-muted-foreground/60 truncate">
        TXN: {result.transaction_id}
      </p>
    </div>
  );
}
