import { c as createLucideIcon, u as useNavigate, a as useAuth, r as reactExports, j as jsxRuntimeExports, L as Link, b as authService } from "./index-DHsrm9W2.js";
import { S as SmartHomeLogo } from "./SmartHomeLogo-B8g8xJvj.js";
import { C as Calendar } from "./calendar-BvM8ZFJu.js";
import { B as Bell } from "./bell-DMF18gi2.js";
import { Z as Zap } from "./zap-DmMQ4hbz.js";
import { C as CircleAlert, E as EyeOff, a as Eye, A as ArrowRight } from "./eye-ei8k_Qzz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
  ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
  ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
  ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
  ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
  ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
  ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
  ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
];
const SlidersVertical = createLucideIcon("sliders-vertical", __iconNode);
function validateEmail(val) {
  if (!val.trim()) return "Email address is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))
    return "Enter a valid email address.";
  return null;
}
function validatePassword(val) {
  if (!val) return "Password is required.";
  if (val.length < 8) return "Password must be at least 8 characters.";
  return null;
}
const FEATURES = [
  {
    icon: SlidersVertical,
    label: "Control all your devices",
    desc: "Lights, fans, appliances & more"
  },
  {
    icon: Calendar,
    label: "Smart schedules",
    desc: "Automate your daily routines"
  },
  {
    icon: Bell,
    label: "Real-time notifications",
    desc: "Instant alerts for every action"
  },
  { icon: Zap, label: "Energy insights", desc: "Track and reduce usage" }
];
function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [emailError, setEmailError] = reactExports.useState(null);
  const [passwordError, setPasswordError] = reactExports.useState(null);
  const [formError, setFormError] = reactExports.useState(null);
  function handleEmailChange(e) {
    setEmail(e.target.value);
    if (emailError) setEmailError(null);
    if (formError) setFormError(null);
  }
  function handlePasswordChange(e) {
    setPassword(e.target.value);
    if (passwordError) setPasswordError(null);
    if (formError) setFormError(null);
  }
  async function handleSubmit(e) {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "aside",
      {
        className: "hidden lg:flex lg:w-[46%] flex-col justify-between p-12 relative overflow-hidden shrink-0",
        style: {
          background: "linear-gradient(135deg, oklch(0.28 0.18 240) 0%, oklch(0.22 0.16 250) 40%, oklch(0.18 0.14 255) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full opacity-40",
                style: {
                  background: "radial-gradient(circle, oklch(0.55 0.18 165 / 0.5) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full opacity-30",
                style: {
                  background: "radial-gradient(circle, oklch(0.45 0.20 210 / 0.6) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full opacity-15",
                style: {
                  background: "radial-gradient(circle, oklch(0.65 0.22 170 / 0.8) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 opacity-[0.06]",
                style: {
                  backgroundImage: "linear-gradient(oklch(1 0 0 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.3) 1px, transparent 1px)",
                  backgroundSize: "40px 40px"
                }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-12 h-12 rounded-2xl flex items-center justify-center",
                style: {
                  background: "oklch(1 0 0 / 0.12)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid oklch(1 0 0 / 0.18)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SmartHomeLogo, { size: 30 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl font-bold text-primary-foreground tracking-tight", children: "SmartHome" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 space-y-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl font-bold text-primary-foreground leading-[1.1] tracking-tight", children: [
                "Control your home,",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.75 0.20 170)" }, children: "from anywhere." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-lg leading-relaxed max-w-xs", children: "One intelligent dashboard for every device in your home." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FEATURES.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 group", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105",
                  style: {
                    background: "oklch(1 0 0 / 0.1)",
                    border: "1px solid oklch(1 0 0 / 0.15)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "w-4 h-4 text-primary-foreground/90" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground font-semibold text-sm leading-tight", children: item.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/50 text-xs mt-0.5", children: item.desc })
              ] })
            ] }, item.label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "relative z-10 text-primary-foreground/30 text-xs", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            " SmartHome. All rights reserved."
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex items-center justify-center bg-background p-6 lg:p-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[420px] animate-slide-up", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-auth overflow-hidden !p-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 pt-8 pb-6 bg-muted/50 border-b border-border space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-row items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-primary",
                style: {
                  boxShadow: "0 4px 14px oklch(var(--primary) / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.15)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SmartHomeLogo, { size: 30 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col leading-none", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl font-bold tracking-tight text-foreground", children: "SmartHome" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium mt-0.5 text-muted-foreground", children: "Intelligent Living" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold tracking-tight text-foreground", children: "Welcome back" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sign in to your smart home dashboard" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-8 py-7", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
          formError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2.5 rounded-xl bg-destructive/8 border border-destructive/20 px-4 py-3",
              role: "alert",
              "data-ocid": "login.error_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive font-medium", children: formError })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "email",
                className: "block text-sm font-semibold text-foreground",
                children: "Email address"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "email",
                "data-ocid": "login.input",
                type: "email",
                placeholder: "you@example.com",
                value: email,
                onChange: handleEmailChange,
                onBlur: () => setEmailError(validateEmail(email)),
                className: `input-enhanced w-full ${emailError ? "error" : ""}`,
                "aria-invalid": !!emailError,
                "aria-describedby": emailError ? "email-error" : void 0,
                autoComplete: "email",
                disabled: isLoading
              }
            ) }),
            emailError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                id: "email-error",
                className: "flex items-center gap-1.5 text-xs text-destructive font-medium",
                role: "alert",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                  emailError
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "password",
                className: "block text-sm font-semibold text-foreground",
                children: "Password"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "password",
                  "data-ocid": "login-password-input",
                  type: showPassword ? "text" : "password",
                  placeholder: "Enter your password",
                  value: password,
                  onChange: handlePasswordChange,
                  onBlur: () => setPasswordError(validatePassword(password)),
                  className: `input-enhanced w-full pr-11 ${passwordError ? "error" : ""}`,
                  "aria-invalid": !!passwordError,
                  "aria-describedby": passwordError ? "password-error" : void 0,
                  autoComplete: "current-password",
                  disabled: isLoading
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowPassword((v) => !v),
                  className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-opacity duration-150",
                  style: { opacity: password ? 1 : 0.5 },
                  "aria-label": showPassword ? "Hide password" : "Show password",
                  children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] }),
            passwordError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                id: "password-error",
                className: "flex items-center gap-1.5 text-xs text-destructive font-medium",
                role: "alert",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                  passwordError
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              "data-ocid": "login-submit-btn",
              className: "btn-auth flex items-center justify-center gap-2",
              disabled: isLoading,
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
                "Signing in…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                "Sign In",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ] })
            }
          ) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: [
        "Don't have an account?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/register",
            "data-ocid": "login-register-link",
            className: "text-primary font-semibold underline-offset-4 hover:underline transition-colors",
            children: "Create account"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  LoginPage as default
};
