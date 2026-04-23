import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  ShieldCheck,
  Smartphone,
  User,
  Zap,
} from "lucide-react";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { toast } from "sonner";
import { SmartHomeLogo } from "../components/SmartHomeLogo";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "../services/backend";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  form?: string;
}

function validateName(val: string): string | null {
  if (!val.trim()) return "Full name is required.";
  if (val.trim().length < 2) return "Name must be at least 2 characters.";
  return null;
}

function validateEmail(val: string): string | null {
  if (!val.trim()) return "Email address is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))
    return "Enter a valid email address.";
  return null;
}

function validatePassword(val: string): string | null {
  if (!val) return "Password is required.";
  if (val.length < 8) return "Password must be at least 8 characters.";
  return null;
}

function validateConfirmPassword(
  password: string,
  confirm: string,
): string | null {
  if (!confirm) return "Please confirm your password.";
  if (password !== confirm) return "Passwords do not match.";
  return null;
}

const STEPS = [
  {
    icon: User,
    title: "Create your account",
    desc: "Enter your name, email, and a secure password.",
  },
  {
    icon: ShieldCheck,
    title: "Secure your access",
    desc: "Your data stays private and encrypted.",
  },
  {
    icon: Smartphone,
    title: "Start controlling",
    desc: "Dashboard is ready immediately after sign-up.",
  },
  {
    icon: Zap,
    title: "All devices, one place",
    desc: "Lights, schedules, alerts — all unified.",
  },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  function clearFieldError(field: keyof FormErrors) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleNameChange(e: ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
    if (errors.name) clearFieldError("name");
  }

  function handleEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    if (errors.email) clearFieldError("email");
    if (errors.form) clearFieldError("form");
  }

  function handlePasswordChange(e: ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value);
    if (errors.password) clearFieldError("password");
  }

  function handleConfirmPasswordChange(e: ChangeEvent<HTMLInputElement>) {
    setConfirmPassword(e.target.value);
    if (errors.confirmPassword) clearFieldError("confirmPassword");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    const confirmErr = validateConfirmPassword(password, confirmPassword);

    if (nameErr || emailErr || passwordErr || confirmErr) {
      setErrors({
        name: nameErr ?? undefined,
        email: emailErr ?? undefined,
        password: passwordErr ?? undefined,
        confirmPassword: confirmErr ?? undefined,
      });
      return;
    }

    setErrors({});
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const result = authService.register(email, name.trim(), password);
    setIsLoading(false);

    if (!result.success || !result.user || !result.sessionToken) {
      setErrors({
        form: result.error ?? "Registration failed. Please try again.",
      });
      return;
    }
    login(result.sessionToken, result.user);
    toast.success(`Welcome, ${result.user.name}! 🏠`);
    navigate({ to: "/dashboard" });
  }

  const passwordStrong = password.length >= 8;

  return (
    <div className="min-h-screen flex">
      {/* ── Left brand panel ─────────────────────────────────────────── */}
      <aside
        className="hidden lg:flex lg:w-[46%] flex-col justify-between p-12 relative overflow-hidden shrink-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.18 200) 0%, oklch(0.18 0.16 215) 40%, oklch(0.14 0.14 230) 100%)",
        }}
      >
        {/* Gradient mesh layers */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full opacity-35"
            style={{
              background:
                "radial-gradient(circle, oklch(0.55 0.22 170 / 0.6) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-8 left-0 w-[380px] h-[380px] rounded-full opacity-30"
            style={{
              background:
                "radial-gradient(circle, oklch(0.38 0.18 240 / 0.7) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-1/3 right-1/4 w-[200px] h-[200px] rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, oklch(0.65 0.20 165 / 0.8) 0%, transparent 70%)",
            }}
          />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(oklch(1 0 0 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.3) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Brand mark */}
        <div className="relative z-10 flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{
              background: "oklch(1 0 0 / 0.12)",
              backdropFilter: "blur(8px)",
              border: "1px solid oklch(1 0 0 / 0.18)",
            }}
          >
            <SmartHomeLogo size={30} />
          </div>
          <span className="font-display text-2xl font-bold text-primary-foreground tracking-tight">
            SmartHome
          </span>
        </div>

        {/* Hero copy + steps */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-3">
            <h1 className="font-display text-5xl font-bold text-primary-foreground leading-[1.1] tracking-tight">
              Set up your smart
              <br />
              <span style={{ color: "oklch(0.75 0.22 170)" }}>
                home in minutes.
              </span>
            </h1>
            <p className="text-primary-foreground/70 text-lg leading-relaxed max-w-xs">
              Join thousands managing their homes smarter with one unified
              platform.
            </p>
          </div>

          <div className="space-y-4">
            {STEPS.map((step, i) => (
              <div key={step.title} className="flex items-start gap-4 group">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 group-hover:scale-105"
                  style={{
                    background: "oklch(1 0 0 / 0.1)",
                    border: "1px solid oklch(1 0 0 / 0.15)",
                  }}
                >
                  <span className="font-display text-xs font-bold text-primary-foreground/60">
                    0{i + 1}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-primary-foreground font-semibold text-sm leading-tight">
                    {step.title}
                  </p>
                  <p className="text-primary-foreground/50 text-xs mt-0.5">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-primary-foreground/30 text-xs">
          © {new Date().getFullYear()} SmartHome. All rights reserved.
        </p>
      </aside>

      {/* ── Right auth panel ─────────────────────────────────────────── */}
      <main className="flex-1 flex items-center justify-center bg-background p-6 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-[420px] animate-slide-up py-4">
          {/* Auth card — unified with branded header */}
          <div className="card-auth overflow-hidden !p-0">
            {/* ── Branded card header ── */}
            <div className="px-8 pt-8 pb-6 bg-muted/50 border-b border-border space-y-4">
              {/* Logo + name row — side by side */}
              <div className="flex flex-row items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-primary"
                  style={{
                    boxShadow:
                      "0 4px 14px oklch(var(--primary) / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.15)",
                  }}
                >
                  <SmartHomeLogo size={30} />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-display text-2xl font-bold tracking-tight text-foreground">
                    SmartHome
                  </span>
                  <span className="text-xs font-medium mt-0.5 text-muted-foreground">
                    Intelligent Living
                  </span>
                </div>
              </div>

              {/* Welcome text — below brand row */}
              <div className="space-y-0.5">
                <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
                  Create your account
                </h2>
                <p className="text-sm text-muted-foreground">
                  Enter your details to get started
                </p>
              </div>
            </div>

            {/* ── Form body ── */}
            <div className="px-8 py-7">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Form error */}
                {errors.form && (
                  <div
                    className="flex items-start gap-2.5 rounded-xl bg-destructive/8 border border-destructive/20 px-4 py-3"
                    role="alert"
                    data-ocid="register.error_state"
                  >
                    <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <p className="text-sm text-destructive font-medium">
                      {errors.form}
                    </p>
                  </div>
                )}

                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      id="name"
                      data-ocid="register-name-input"
                      type="text"
                      placeholder="Name"
                      value={name}
                      onChange={handleNameChange}
                      onBlur={() =>
                        setErrors((p) => ({
                          ...p,
                          name: validateName(name) ?? undefined,
                        }))
                      }
                      className={`input-enhanced w-full ${errors.name ? "error" : ""}`}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      autoComplete="name"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.name && (
                    <p
                      id="name-error"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <input
                      id="email"
                      data-ocid="register-email-input"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={handleEmailChange}
                      onBlur={() =>
                        setErrors((p) => ({
                          ...p,
                          email: validateEmail(email) ?? undefined,
                        }))
                      }
                      className={`input-enhanced w-full ${errors.email ? "error" : ""}`}
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      autoComplete="email"
                      disabled={isLoading}
                    />
                  </div>
                  {errors.email && (
                    <p
                      id="email-error"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      data-ocid="register-password-input"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={password}
                      onChange={handlePasswordChange}
                      onBlur={() =>
                        setErrors((p) => ({
                          ...p,
                          password: validatePassword(password) ?? undefined,
                        }))
                      }
                      className={`input-enhanced w-full pr-11 ${errors.password ? "error" : ""}`}
                      aria-invalid={!!errors.password}
                      aria-describedby={
                        errors.password ? "password-error" : undefined
                      }
                      autoComplete="new-password"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-opacity duration-150"
                      style={{ opacity: password ? 1 : 0.5 }}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {/* Password strength hint */}
                  {password && !errors.password && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-accent-foreground/80">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-accent" />
                      {passwordStrong ? "Strong password" : "Keep going…"}
                    </p>
                  )}
                  {errors.password && (
                    <p
                      id="password-error"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      data-ocid="register-confirm-password-input"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={handleConfirmPasswordChange}
                      onBlur={() =>
                        setErrors((p) => ({
                          ...p,
                          confirmPassword:
                            validateConfirmPassword(
                              password,
                              confirmPassword,
                            ) ?? undefined,
                        }))
                      }
                      className={`input-enhanced w-full pr-11 ${errors.confirmPassword ? "error" : ""}`}
                      aria-invalid={!!errors.confirmPassword}
                      aria-describedby={
                        errors.confirmPassword
                          ? "confirm-password-error"
                          : undefined
                      }
                      autoComplete="new-password"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-opacity duration-150"
                      style={{ opacity: confirmPassword ? 1 : 0.5 }}
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p
                      id="confirm-password-error"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-1">
                  <button
                    type="submit"
                    data-ocid="register-create-btn"
                    className="btn-auth flex items-center justify-center gap-2"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Creating account…
                      </>
                    ) : (
                      <>
                        Create Account
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
            {/* end form body */}
          </div>
          {/* end card-auth */}

          {/* Footer link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              data-ocid="register-login-link"
              className="text-primary font-semibold underline-offset-4 hover:underline transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
