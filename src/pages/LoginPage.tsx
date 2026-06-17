import { UI_TEXT } from "../constants";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLogin } from "../hooks/useLogin";
import { z } from "zod";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/ui/InputField";
import Button from "../components/ui/Button";
import ErrorBanner from "../components/ui/ErrorBanner";
import { Controller } from "react-hook-form";

const loginSchema = z.object({
  email: z.string().min(1, UI_TEXT.LOGIN.VALIDATION.EMAIL_REQUIRED).email(UI_TEXT.LOGIN.VALIDATION.EMAIL_INVALID),
  password: z.string().min(1, UI_TEXT.LOGIN.VALIDATION.PASS_REQUIRED),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { deviceId } = useAuth();
  const { mutate: doLogin, isPending, error } = useLogin();
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const {
    control,
    handleSubmit: handleFormSubmit,
    formState: { errors },
    trigger,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    doLogin({ ...values, device_id: deviceId });
  };

  const displayError = error instanceof Error ? error.message : "";

  return (
    <AuthLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white tracking-tight">{UI_TEXT.LOGIN.TITLE}</h1>
        <p className="text-muted-foreground text-sm mt-2">
          {UI_TEXT.LOGIN.SUBTITLE}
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
              label={UI_TEXT.LOGIN.EMAIL_LABEL}
              type="email"
              value={field.value}
              onChange={field.onChange}
              placeholder={UI_TEXT.LOGIN.EMAIL_PLACEHOLDER}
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
              label={UI_TEXT.LOGIN.PASS_LABEL}
              type={showPassword ? "text" : "password"}
              value={field.value}
              onChange={field.onChange}
              placeholder={UI_TEXT.LOGIN.PASS_PLACEHOLDER}
              autoComplete="current-password"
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

        <ErrorBanner message={displayError} />

        <Button type="submit" loading={isPending} className="group">
          {isPending ? UI_TEXT.LOGIN.BUTTON_LOADING : UI_TEXT.LOGIN.BUTTON}
          {!isPending && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
        </Button>

        <p className="text-center text-muted-foreground text-[11px] font-medium">
          {UI_TEXT.LOGIN.CATCHPHRASE}
        </p>
      </form>

      <p className="text-center text-muted-foreground text-sm mt-8">
        {UI_TEXT.LOGIN.FOOTER}{" "}
        <Link
          to="/signup"
          className="text-white hover:text-foreground font-medium text-sm transition-colors"
        >
          {UI_TEXT.LOGIN.FOOTER_LINK}
        </Link>
      </p>
    </AuthLayout>
  );
}
