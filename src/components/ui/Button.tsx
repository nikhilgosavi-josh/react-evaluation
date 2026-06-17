import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "danger" | "ghost";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-white text-black hover:opacity-90 disabled:opacity-50",
  danger:  "border border-red-400/30 text-red-400 hover:bg-red-400/10 disabled:opacity-40",
  ghost:   "border border-border text-muted-foreground hover:border-foreground hover:text-foreground disabled:opacity-40",
};

export default function Button({
  children,
  onClick,
  loading = false,
  disabled = false,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`w-full py-3.5 font-medium text-sm rounded-lg
        transition-all active:scale-[0.99] flex items-center justify-center gap-2
        ${variantClasses[variant]} ${className}`}
    >
      {loading ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          {children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
