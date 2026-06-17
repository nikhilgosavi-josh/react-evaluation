import { UI_TEXT } from "../constants";

interface PasswordStrengthProps {
  password: string;
}

interface Check {
  label: string;
  pass: boolean;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;

  const checks: Check[] = UI_TEXT.PASS_STRENGTH.CHECKS.map(c => ({
    label: c.label,
    pass: c.pattern(password)
  }));

  const score = checks.filter((c) => c.pass).length;

  const barColors = UI_TEXT.PASS_STRENGTH.BAR_COLORS;
  const labels    = UI_TEXT.PASS_STRENGTH.LABELS;
  const textColors = UI_TEXT.PASS_STRENGTH.TEXT_COLORS;

  return (
    <div className="space-y-2">
      <div className="flex gap-1">
        {([0, 1, 2, 3] as const).map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i < score ? barColors[score] : "bg-[#1e1e2e]"
            }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-3 flex-wrap">
          {checks.map((c) => (
            <span
              key={c.label}
              className={`font-mono text-[10px] tracking-wider transition-colors ${
                c.pass ? "text-emerald-400" : "text-zinc-700"
              }`}
            >
              {c.pass ? "✓" : "○"} {c.label}
            </span>
          ))}
        </div>
        {labels[score] && (
          <span className={`font-mono text-[10px] tracking-wider font-bold ${textColors[score]}`}>
            {labels[score]}
          </span>
        )}
      </div>
    </div>
  );
}
