import type { ReactNode, InputHTMLAttributes } from "react";

interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  icon?: ReactNode;
  suffix?: ReactNode;
  error?: string;
}

export default function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  suffix,
  error,
  autoComplete,
  ...rest
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[11px] text-muted-foreground tracking-widest uppercase font-medium">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={[
            "w-full bg-card border text-white text-sm placeholder-muted-foreground",
            "rounded-lg py-3 focus:outline-none transition-all",
            icon ? "pl-10" : "pl-4",
            suffix ? "pr-16" : "pr-4",
            error
              ? "border-red-500/50 focus:border-red-400/70 focus:ring-1 focus:ring-red-400/20"
              : "border-border focus:border-foreground focus:ring-1 focus:ring-foreground/20",
          ].join(" ")}
          {...rest}
        />
        {suffix && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2">{suffix}</span>
        )}
      </div>
      {error && <p className="text-[11px] text-red-400 font-medium">{error}</p>}
    </div>
  );
}
