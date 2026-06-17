import { useState, useCallback } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, ArrowRight } from "lucide-react";
import { UI_TEXT, DASHBOARD_CONFIG } from "../../constants";
import { useCreateTransaction } from "../../hooks/useTransactions";
import type { TransactionType } from "../../types";
import RiskResultCard from "./RiskResultCard";

const txSchema = z.object({
  receiverId: z.string().min(1, UI_TEXT.DASHBOARD.FORM.RECEIVER_REQUIRED),
  amount: z.number().positive(UI_TEXT.DASHBOARD.FORM.AMOUNT_POSITIVE),
});

type TxFormValues = z.infer<typeof txSchema>;

interface TransactionFormProps {
  deviceId: string;
}

export default function TransactionForm({ deviceId }: TransactionFormProps) {
  const { mutate, isPending, error, data, reset } = useCreateTransaction();
  const [txType, setTxType] = useState<TransactionType>("TRANSFER");

  const {
    control,
    handleSubmit: handleFormSubmit,
    reset: resetForm,
    formState: { errors },
  } = useForm<TxFormValues>({
    resolver: zodResolver(txSchema),
    defaultValues: {
      receiverId: "",
      amount: 0,
    },
  });

  const onSubmit = (values: TxFormValues) => {
    mutate({
      transaction_type: txType,
      receiver_id: values.receiverId.trim(),
      amount: values.amount,
      device_id: deviceId,
      transaction_time: new Date().toISOString(),
    });
  };

  const handleReset = useCallback((): void => {
    setTxType("TRANSFER");
    resetForm();
    reset();
  }, [resetForm, reset]);

  const displayError = error instanceof Error ? error.message : "";

  return (
    <>
      <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
        <div>
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase font-medium">{DASHBOARD_CONFIG.FORM_TITLE}</p>
          <p className="text-white font-semibold mt-1">{DASHBOARD_CONFIG.FORM_SUBTITLE}</p>
        </div>

        <div className="space-y-2">
          <label className="text-[11px] text-muted-foreground tracking-widest uppercase block font-medium">
            Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            {DASHBOARD_CONFIG.TX_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTxType(t)}
                className={`py-2 px-3 rounded-lg border text-left transition-all text-xs font-medium ${txType === t
                  ? "border-white bg-white/10 text-white"
                  : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                  }`}
              >
                {DASHBOARD_CONFIG.TX_TYPE_ICON[t]} {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[11px] text-muted-foreground tracking-widest uppercase block font-medium">
            Receiver ID
          </label>
          <Controller
            name="receiverId"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="text"
                placeholder="UUID of the receiver"
                className={`w-full bg-background border text-white text-sm placeholder-muted-foreground rounded-lg py-3 px-4 focus:outline-none transition-all ${errors.receiverId
                  ? "border-red-500/50 focus:border-red-400/70 focus:ring-1 focus:ring-red-400/20"
                  : "border-border focus:border-foreground focus:ring-1 focus:ring-foreground/20"
                  }`}
              />
            )}
          />
          {errors.receiverId && (
            <p className="text-[11px] text-red-400 font-medium">{errors.receiverId.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-[11px] text-muted-foreground tracking-widest uppercase block font-medium">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
            <Controller
              name="amount"
              control={control}
              render={({ field: { onChange, ...fieldProps } }) => (
                <input
                  {...fieldProps}
                  type="number"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                  className={`w-full bg-background border text-white text-sm placeholder-muted-foreground rounded-lg py-3 pl-8 pr-4 focus:outline-none transition-all ${errors.amount
                    ? "border-red-500/50 focus:border-red-400/70 focus:ring-1 focus:ring-red-400/20"
                    : "border-border focus:border-foreground focus:ring-1 focus:ring-foreground/20"
                    }`}
                />
              )}
            />
            {errors.amount && (
              <p className="absolute left-0 right-0 top-full mt-1 text-[11px] text-red-400 font-medium">
                {errors.amount.message}
              </p>
            )}
          </div>
        </div>

        {displayError && (
          <div className="flex items-start gap-2 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
            <span className="text-red-400 text-xs font-medium">{displayError}</span>
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={handleFormSubmit(onSubmit)}
            disabled={isPending}
            className="flex-1 py-3 bg-white hover:bg-zinc-200 disabled:bg-white/40 text-black font-medium text-xs font-bold tracking-widest uppercase rounded-lg transition-all flex items-center justify-center gap-2"
          >
            {isPending ? <><Loader2 size={16} className="animate-spin" /> {DASHBOARD_CONFIG.SUBMIT_LOADING}</> : DASHBOARD_CONFIG.SUBMIT_BUTTON}
            {!isPending && <ArrowRight size={14} />}
          </button>
          {data && (
            <button
              onClick={handleReset}
              className="px-4 py-3 border border-border text-muted-foreground hover:text-white hover:border-foreground font-medium text-xs tracking-wider uppercase rounded-lg transition-all"
            >
              NEW
            </button>
          )}
        </div>
      </div>

      {data && (
        <div className="pt-4">
          <RiskResultCard result={data.risk_result} />
        </div>
      )}
    </>
  );
}
