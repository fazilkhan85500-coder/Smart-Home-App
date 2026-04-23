import { c as createLucideIcon, u as useNavigate, a as useAuth, r as reactExports, j as jsxRuntimeExports, L as Link, b as authService, d as ue } from "./index-DHsrm9W2.js";
import { S as SmartHomeLogo } from "./SmartHomeLogo-B8g8xJvj.js";
import { U as User } from "./user-t1lxXewN.js";
import { Z as Zap } from "./zap-DmMQ4hbz.js";
import { C as CircleAlert, E as EyeOff, a as Eye, A as ArrowRight } from "./eye-ei8k_Qzz.js";
import { C as CircleCheck } from "./circle-check-DSGQlD2x.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
function validateName(val) {
  if (!val.trim()) return "Full name is required.";
  if (val.trim().length < 2) return "Name must be at least 2 characters.";
  return null;
}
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
function validateConfirmPassword(password, confirm) {
  if (!confirm) return "Please confirm your password.";
  if (password !== confirm) return "Passwords do not match.";
  return null;
}
const STEPS = [
  {
    icon: User,
    title: "Create your account",
    desc: "Enter your name, email, and a secure password."
  },
  {
    icon: ShieldCheck,
    title: "Secure your access",
    desc: "Your data stays private and encrypted."
  },
  {
    icon: Smartphone,
    title: "Start controlling",
    desc: "Dashboard is ready immediately after sign-up."
  },
  {
    icon: Zap,
    title: "All devices, one place",
    desc: "Lights, schedules, alerts — all unified."
  }
];
function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = reactExports.useState(false);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  function clearFieldError(field) {
    setErrors((prev) => ({ ...prev, [field]: void 0 }));
  }
  function handleNameChange(e) {
    setName(e.target.value);
    if (errors.name) clearFieldError("name");
  }
  function handleEmailChange(e) {
    setEmail(e.target.value);
    if (errors.email) clearFieldError("email");
    if (errors.form) clearFieldError("form");
  }
  function handlePasswordChange(e) {
    setPassword(e.target.value);
    if (errors.password) clearFieldError("password");
  }
  function handleConfirmPasswordChange(e) {
    setConfirmPassword(e.target.value);
    if (errors.confirmPassword) clearFieldError("confirmPassword");
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    const confirmErr = validateConfirmPassword(password, confirmPassword);
    if (nameErr || emailErr || passwordErr || confirmErr) {
      setErrors({
        name: nameErr ?? void 0,
        email: emailErr ?? void 0,
        password: passwordErr ?? void 0,
        confirmPassword: confirmErr ?? void 0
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
        form: result.error ?? "Registration failed. Please try again."
      });
      return;
    }
    login(result.sessionToken, result.user);
    ue.success(`Welcome, ${result.user.name}! 🏠`);
    navigate({ to: "/dashboard" });
  }
  const passwordStrong = password.length >= 8;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "aside",
      {
        className: "hidden lg:flex lg:w-[46%] flex-col justify-between p-12 relative overflow-hidden shrink-0",
        style: {
          background: "linear-gradient(135deg, oklch(0.22 0.18 200) 0%, oklch(0.18 0.16 215) 40%, oklch(0.14 0.14 230) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full opacity-35",
                style: {
                  background: "radial-gradient(circle, oklch(0.55 0.22 170 / 0.6) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute bottom-8 left-0 w-[380px] h-[380px] rounded-full opacity-30",
                style: {
                  background: "radial-gradient(circle, oklch(0.38 0.18 240 / 0.7) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-1/3 right-1/4 w-[200px] h-[200px] rounded-full opacity-20",
                style: {
                  background: "radial-gradient(circle, oklch(0.65 0.20 165 / 0.8) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 opacity-[0.05]",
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
                "Set up your smart",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.75 0.22 170)" }, children: "home in minutes." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-lg leading-relaxed max-w-xs", children: "Join thousands managing their homes smarter with one unified platform." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: STEPS.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 group", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 group-hover:scale-105",
                  style: {
                    background: "oklch(1 0 0 / 0.1)",
                    border: "1px solid oklch(1 0 0 / 0.15)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xs font-bold text-primary-foreground/60", children: [
                    "0",
                    i + 1
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground font-semibold text-sm leading-tight", children: step.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/50 text-xs mt-0.5", children: step.desc })
              ] })
            ] }, step.title)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "relative z-10 text-primary-foreground/30 text-xs", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            " SmartHome. All rights reserved."
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex items-center justify-center bg-background p-6 lg:p-12 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[420px] animate-slide-up py-4", children: [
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold tracking-tight text-foreground", children: "Create your account" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter your details to get started" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-8 py-7", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
          errors.form && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2.5 rounded-xl bg-destructive/8 border border-destructive/20 px-4 py-3",
              role: "alert",
              "data-ocid": "register.error_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive font-medium", children: errors.form })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "name",
                className: "block text-sm font-semibold text-foreground",
                children: "Full Name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "name",
                "data-ocid": "register-name-input",
                type: "text",
                placeholder: "Name",
                value: name,
                onChange: handleNameChange,
                onBlur: () => setErrors((p) => ({
                  ...p,
                  name: validateName(name) ?? void 0
                })),
                className: `input-enhanced w-full ${errors.name ? "error" : ""}`,
                "aria-invalid": !!errors.name,
                "aria-describedby": errors.name ? "name-error" : void 0,
                autoComplete: "name",
                disabled: isLoading
              }
            ) }),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                id: "name-error",
                className: "flex items-center gap-1.5 text-xs text-destructive font-medium",
                role: "alert",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                  errors.name
                ]
              }
            )
          ] }),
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
                "data-ocid": "register-email-input",
                type: "email",
                placeholder: "Enter your email",
                value: email,
                onChange: handleEmailChange,
                onBlur: () => setErrors((p) => ({
                  ...p,
                  email: validateEmail(email) ?? void 0
                })),
                className: `input-enhanced w-full ${errors.email ? "error" : ""}`,
                "aria-invalid": !!errors.email,
                "aria-describedby": errors.email ? "email-error" : void 0,
                autoComplete: "email",
                disabled: isLoading
              }
            ) }),
            errors.email && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                id: "email-error",
                className: "flex items-center gap-1.5 text-xs text-destructive font-medium",
                role: "alert",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                  errors.email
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
                  "data-ocid": "register-password-input",
                  type: showPassword ? "text" : "password",
                  placeholder: "Enter password",
                  value: password,
                  onChange: handlePasswordChange,
                  onBlur: () => setErrors((p) => ({
                    ...p,
                    password: validatePassword(password) ?? void 0
                  })),
                  className: `input-enhanced w-full pr-11 ${errors.password ? "error" : ""}`,
                  "aria-invalid": !!errors.password,
                  "aria-describedby": errors.password ? "password-error" : void 0,
                  autoComplete: "new-password",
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
            password && !errors.password && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 text-xs font-medium text-accent-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 shrink-0 text-accent" }),
              passwordStrong ? "Strong password" : "Keep going…"
            ] }),
            errors.password && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                id: "password-error",
                className: "flex items-center gap-1.5 text-xs text-destructive font-medium",
                role: "alert",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                  errors.password
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "confirmPassword",
                className: "block text-sm font-semibold text-foreground",
                children: "Confirm Password"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "confirmPassword",
                  "data-ocid": "register-confirm-password-input",
                  type: showConfirmPassword ? "text" : "password",
                  placeholder: "Confirm your password",
                  value: confirmPassword,
                  onChange: handleConfirmPasswordChange,
                  onBlur: () => setErrors((p) => ({
                    ...p,
                    confirmPassword: validateConfirmPassword(
                      password,
                      confirmPassword
                    ) ?? void 0
                  })),
                  className: `input-enhanced w-full pr-11 ${errors.confirmPassword ? "error" : ""}`,
                  "aria-invalid": !!errors.confirmPassword,
                  "aria-describedby": errors.confirmPassword ? "confirm-password-error" : void 0,
                  autoComplete: "new-password",
                  disabled: isLoading
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowConfirmPassword((v) => !v),
                  className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-opacity duration-150",
                  style: { opacity: confirmPassword ? 1 : 0.5 },
                  "aria-label": showConfirmPassword ? "Hide password" : "Show password",
                  children: showConfirmPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] }),
            errors.confirmPassword && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                id: "confirm-password-error",
                className: "flex items-center gap-1.5 text-xs text-destructive font-medium",
                role: "alert",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                  errors.confirmPassword
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              "data-ocid": "register-create-btn",
              className: "btn-auth flex items-center justify-center gap-2",
              disabled: isLoading,
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
                "Creating account…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                "Create Account",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ] })
            }
          ) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: [
        "Already have an account?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/login",
            "data-ocid": "register-login-link",
            className: "text-primary font-semibold underline-offset-4 hover:underline transition-colors",
            children: "Sign in"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  RegisterPage as default
};
