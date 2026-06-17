import { DASHBOARD_CONFIG } from "../../constants";

interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const cls =
    status === "COMPLETED" ? DASHBOARD_CONFIG.RISK_COLORS.LOW :
    status === "PENDING" ? DASHBOARD_CONFIG.RISK_COLORS.MEDIUM :
      DASHBOARD_CONFIG.RISK_COLORS.HIGH;
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded border tracking-widest font-medium ${cls}`}>
      {status}
    </span>
  );
}
