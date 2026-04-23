import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Calendar,
  Eye,
  EyeOff,
  Sliders,
  Zap,
} from "lucide-react";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { SmartHomeLogo } from "../components/SmartHomeLogo";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "../services/backend";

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

const FEATURES = [
  {
    icon: Sliders,
    label: "Control all your devices",
    desc: "Lights, fans, appliances & more",
  },
  {
    icon: Calendar,
    label: "Smart schedules",
    desc: "Automate your daily routines",
  },
  {
    icon: Bell,
    label: "Real-time notifications",
    desc: "Instant alerts for every action",
  },
  { icon: Zap, label: "Energy insights", desc: "Track and reduce usage" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function handleEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    if (emailError) setEmailError(null);
    if (formError) setFormError(null);
  }

  function handlePasswordChange(e: ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value);
    if (passwordError) setPasswordError(null);
    if (formError) setFormError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    if (emailErr || passwordErr) {
      setEmailError(emailErr);
      setPasswordError(passwordErr);
      return;
    }
    setEmailError(null);
    setPasswordError(null);
    setFormError(null);
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = authService.login(email, password);
    setIsLoading(false);
    if (!result.success || !result.user || !result.sessionToken) {
      setFormError("Invalid email or password. Please try again.");
      return;
    }
    login(result.sessionToken, result.user);
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="min-h-screen flex">
      {/* ── Left brand panel ─────────────────────────────────────────── */}
      <aside
        className="hidden lg:flex lg:w-[46%] flex-col justify-between p-12 relative overflow-hidden shrink-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.28 0.18 240) 0%, oklch(0.22 0.16 250) 40%, oklch(0.18 0.14 255) 100%)",
        }}
      >
        {/* Gradient mesh layers */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Radial top-left */}
          <div
            className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(circle, oklch(0.55 0.18 165 / 0.5) 0%, transparent 70%)",
            }}
          />
          {/* Radial bottom-right */}
          <div
            className="absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full opacity-30"
            style={{
              background:
                "radial-gradient(circle, oklch(0.45 0.20 210 / 0.6) 0%, transparent 70%)",
            }}
          />
          {/* Center teal bloom */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full opacity-15"
            style={{
              background:
                "radial-gradient(circle, oklch(0.65 0.22 170 / 0.8) 0%, transparent 70%)",
            }}
          />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.06]"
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

        {/* Hero copy */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-3">
            <h1 className="font-display text-5xl font-bold text-primary-foreground leading-[1.1] tracking-tight">
              Control your home,
              <br />
              <span style={{ color: "oklch(0.75 0.20 170)" }}>
                from anywhere.
              </span>
            </h1>
            <p className="text-primary-foreground/70 text-lg leading-relaxed max-w-xs">
              One intelligent dashboard for every device in your home.
            </p>
          </div>

          {/* Feature pills */}
          <div className="space-y-3">
            {FEATURES.map((item) => (
              <div key={item.label} className="flex items-center gap-3 group">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105"
                  style={{
                    background: "oklch(1 0 0 / 0.1)",
                    border: "1px solid oklch(1 0 0 / 0.15)",
                  }}
                >
                  <item.icon className="w-4 h-4 text-primary-foreground/90" />
                </div>
                <div className="min-w-0">
                  <p className="text-primary-foreground font-semibold text-sm leading-tight">
                    {item.label}
                  </p>
                  <p className="text-primary-foreground/50 text-xs mt-0.5">
                    {item.desc}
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
      <main className="flex-1 flex items-center justify-center bg-background p-6 lg:p-12">
        <div className="w-full max-w-[420px] animate-slide-up">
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
                  Welcome back
                </h2>
                <p className="text-sm text-muted-foreground">
                  Sign in to your smart home dashboard
                </p>
              </div>
            </div>

            {/* ── Form body ── */}
            <div className="px-8 py-7">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Form-level error */}
                {formError && (
                  <div
                    className="flex items-start gap-2.5 rounded-xl bg-destructive/8 border border-destructive/20 px-4 py-3"
                    role="alert"
                    data-ocid="login.error_state"
                  >
                    <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <p className="text-sm text-destructive font-medium">
                      {formError}
                    </p>
                  </div>
                )}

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
                      data-ocid="login.input"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={handleEmailChange}
                      onBlur={() => setEmailError(validateEmail(email))}
                      className={`input-enhanced w-full ${emailError ? "error" : ""}`}
                      aria-invalid={!!emailError}
                      aria-describedby={emailError ? "email-error" : undefined}
                      autoComplete="email"
                      disabled={isLoading}
                    />
                  </div>
                  {emailError && (
                    <p
                      id="email-error"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {emailError}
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
                      data-ocid="login-password-input"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={handlePasswordChange}
                      onBlur={() =>
                        setPasswordError(validatePassword(password))
                      }
                      className={`input-enhanced w-full pr-11 ${passwordError ? "error" : ""}`}
                      aria-invalid={!!passwordError}
                      aria-describedby={
                        passwordError ? "password-error" : undefined
                      }
                      autoComplete="current-password"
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
                  {passwordError && (
                    <p
                      id="password-error"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {passwordError}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-1">
                  <button
                    type="submit"
                    data-ocid="login-submit-btn"
                    className="btn-auth flex items-center justify-center gap-2"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Signing in…
                      </>
                    ) : (
                      <>
                        Sign In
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
            Don't have an account?{" "}
            <Link
              to="/register"
              data-ocid="login-register-link"
              className="text-primary font-semibold underline-offset-4 hover:underline transition-colors"
            >
              Create account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
