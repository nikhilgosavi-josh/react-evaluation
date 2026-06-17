import { UI_TEXT } from "../constants";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSignup } from "../hooks/useSignup";
import { z } from "zod";
import { Mail, Lock, Shield, CheckCircle, ArrowRight } from "lucide-react";
import type { Role } from "../types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/ui/InputField";
import Button from "../components/ui/Button";
import ErrorBanner from "../components/ui/ErrorBanner";
import PasswordStrength from "../components/PasswordStrength";
import { Controller } from "react-hook-form";

const signupSchema = z.object({
  email: z.string().email(UI_TEXT.SIGNUP.VALIDATION.EMAIL_INVALID).min(1, UI_TEXT.SIGNUP.VALIDATION.EMAIL_REQUIRED),
  password: z.string().min(8, UI_TEXT.SIGNUP.VALIDATION.PASS_MIN_8),
  confirm: z.string().min(1, UI_TEXT.SIGNUP.VALIDATION.CONFIRM_REQUIRED),
  role: z.enum(["USER", "ADMIN"]),
}).refine((data) => data.password === data.confirm, {
  message: UI_TEXT.SIGNUP.VALIDATION.PASS_MISMATCH,
  path: ["confirm"],
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { deviceId } = useAuth();
  const navigate = useNavigate();
  const { mutate: doSignup, isPending, error, isSuccess } = useSignup();
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const {
    control,
    handleSubmit: handleFormSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      confirm: "",
      role: "USER",
    },
  });

  const passwordValue = watch("password");

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => navigate("/login"), 2000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, navigate]);

  const onSubmit = (values: SignupFormValues) => {
    doSignup({
      email: values.email,
      password: values.password,
      role: values.role,
      device_id: deviceId
    });
  };

  const displayError = error instanceof Error ? error.message : "";

  const roleOptions: { value: Role; label: string; desc: string }[] = [
    { value: "USER", label: UI_TEXT.SIGNUP.USER_ROLE.label, desc: UI_TEXT.SIGNUP.USER_ROLE.desc },
    { value: "ADMIN", label: UI_TEXT.SIGNUP.ADMIN_ROLE.label, desc: UI_TEXT.SIGNUP.ADMIN_ROLE.desc },
  ];

  if (isSuccess) {
    return (
      <AuthLayout>
        <div
          className="bg-card border border-border rounded-2xl p-12 text-center space-y-6"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center mx-auto">
            <CheckCircle size={32} className="text-emerald-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-xl">{UI_TEXT.SIGNUP.SUCCESS_TITLE}</p>
            <p className="text-muted-foreground text-sm mt-1">{UI_TEXT.SIGNUP.SUCCESS_SUBTITLE}</p>
          </div>
          <div className="w-full bg-border rounded-full h-1 overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full"
            />
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white tracking-tight">{UI_TEXT.SIGNUP.TITLE}</h1>
        <p className="text-muted-foreground text-sm mt-2">
          {UI_TEXT.SIGNUP.SUBTITLE}
        </p>
      </div>

      <form
        onSubmit={handleFormSubmit(onSubmit)}
        className="bg-card border border-border rounded-2xl p-8 space-y-6"
      >
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <InputField
              label={UI_TEXT.SIGNUP.EMAIL_LABEL}
              type="email"
              value={field.value}
              onChange={field.onChange}
              placeholder={UI_TEXT.SIGNUP.EMAIL_PLACEHOLDER}
              autoComplete="email"
              icon={<Mail size={15} />}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <InputField
              label={UI_TEXT.SIGNUP.PASS_LABEL}
              type={showPassword ? "text" : "password"}
              value={field.value}
              onChange={field.onChange}
              placeholder={UI_TEXT.SIGNUP.PASS_PLACEHOLDER}
              autoComplete="new-password"
              icon={<Lock size={15} />}
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="text-muted-foreground hover:text-white transition-colors text-[10px] uppercase tracking-wider font-medium"
                >
                  {showPassword ? UI_TEXT.LOGIN.PASS_HIDE : UI_TEXT.LOGIN.PASS_SHOW}
                </button>
              }
              error={errors.password?.message}
            />
          )}
        />

        {passwordValue && <PasswordStrength password={passwordValue} />}

        <Controller
          name="confirm"
          control={control}
          render={({ field }) => (
            <InputField
              label={UI_TEXT.SIGNUP.CONFIRM_LABEL}
              type={showPassword ? "text" : "password"}
              value={field.value}
              onChange={field.onChange}
              placeholder={UI_TEXT.SIGNUP.CONFIRM_PLACEHOLDER}
              autoComplete="new-password"
              icon={<Shield size={15} />}
              error={errors.confirm?.message}
            />
          )}
        />

        <div className="space-y-2">
          <label className="text-[11px] text-muted-foreground tracking-widest uppercase block mb-2 font-medium">
            {UI_TEXT.SIGNUP.ROLE_LABEL}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {roleOptions.map((r) => (
              <Controller
                key={r.value}
                name="role"
                control={control}
                render={({ field }) => (
                  <button
                    type="button"
                    onClick={() => field.onChange(r.value)}
                    className={`py-3 px-4 rounded-lg border text-left transition-all ${field.value === r.value
                        ? "border-white bg-white/5"
                        : "border-border hover:border-foreground/50"
                      }`}
                  >
                    <p className={`text-xs tracking-wider font-bold ${field.value === r.value ? "text-white" : "text-muted-foreground"}`}>
                      {r.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground/60 mt-0.5">{r.desc}</p>
                  </button>
                )}
              />
            ))}
          </div>
        </div>

        <ErrorBanner message={displayError} />

        <Button type="submit" loading={isPending} className="group">
          {isPending ? UI_TEXT.SIGNUP.BUTTON_LOADING : UI_TEXT.SIGNUP.BUTTON}
          {!isPending && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
        </Button>
      </form>

      <p
        className="text-center text-muted-foreground text-sm mt-8"
      >
        {UI_TEXT.SIGNUP.FOOTER}{" "}
        <Link to="/login" className="text-white hover:text-foreground font-medium text-sm transition-colors">
          {UI_TEXT.SIGNUP.FOOTER_LINK}
        </Link>
      </p>
    </AuthLayout>
  );
}
