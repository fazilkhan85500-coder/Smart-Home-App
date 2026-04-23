import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, e as cn, a as useAuth, u as useNavigate, d as ue, i as useTheme } from "./index-DHsrm9W2.js";
import { k as Root, o as Trigger, W as WarningProvider, C as Content, b as composeEventHandlers, T as Title, m as Description, l as Close, p as createDialogScope, n as Portal, O as Overlay, q as createSlottable, c as createContextScope, L as Label, I as Input } from "./index-DDSr0Hm7.js";
import { u as useComposedRefs, b as buttonVariants, L as Layout, B as Button, S as Sun, c as LogOut, X, M as Moon } from "./Layout-ZAg275lZ.js";
import { U as User } from "./user-t1lxXewN.js";
import { P as Pencil } from "./pencil-afxVHJ76.js";
import { I as Info } from "./info-BjuC-sCy.js";
import { C as ChevronRight } from "./chevron-right-C1tYy4cU.js";
import "./SmartHomeLogo-B8g8xJvj.js";
import "./bell-DMF18gi2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
var ROOT_NAME = "AlertDialog";
var [createAlertDialogContext] = createContextScope(ROOT_NAME, [
  createDialogScope
]);
var useDialogScope = createDialogScope();
var AlertDialog$1 = (props) => {
  const { __scopeAlertDialog, ...alertDialogProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ...dialogScope, ...alertDialogProps, modal: true });
};
AlertDialog$1.displayName = ROOT_NAME;
var TRIGGER_NAME = "AlertDialogTrigger";
var AlertDialogTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...triggerProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { ...dialogScope, ...triggerProps, ref: forwardedRef });
  }
);
AlertDialogTrigger$1.displayName = TRIGGER_NAME;
var PORTAL_NAME = "AlertDialogPortal";
var AlertDialogPortal$1 = (props) => {
  const { __scopeAlertDialog, ...portalProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...dialogScope, ...portalProps });
};
AlertDialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "AlertDialogOverlay";
var AlertDialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...overlayProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, { ...dialogScope, ...overlayProps, ref: forwardedRef });
  }
);
AlertDialogOverlay$1.displayName = OVERLAY_NAME;
var CONTENT_NAME = "AlertDialogContent";
var [AlertDialogContentProvider, useAlertDialogContentContext] = createAlertDialogContext(CONTENT_NAME);
var Slottable = createSlottable("AlertDialogContent");
var AlertDialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, children, ...contentProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const cancelRef = reactExports.useRef(null);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      WarningProvider,
      {
        contentName: CONTENT_NAME,
        titleName: TITLE_NAME,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogContentProvider, { scope: __scopeAlertDialog, cancelRef, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Content,
          {
            role: "alertdialog",
            ...dialogScope,
            ...contentProps,
            ref: composedRefs,
            onOpenAutoFocus: composeEventHandlers(contentProps.onOpenAutoFocus, (event) => {
              var _a;
              event.preventDefault();
              (_a = cancelRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
            }),
            onPointerDownOutside: (event) => event.preventDefault(),
            onInteractOutside: (event) => event.preventDefault(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Slottable, { children }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef })
            ]
          }
        ) })
      }
    );
  }
);
AlertDialogContent$1.displayName = CONTENT_NAME;
var TITLE_NAME = "AlertDialogTitle";
var AlertDialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...titleProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Title, { ...dialogScope, ...titleProps, ref: forwardedRef });
  }
);
AlertDialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "AlertDialogDescription";
var AlertDialogDescription$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeAlertDialog, ...descriptionProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Description, { ...dialogScope, ...descriptionProps, ref: forwardedRef });
});
AlertDialogDescription$1.displayName = DESCRIPTION_NAME;
var ACTION_NAME = "AlertDialogAction";
var AlertDialogAction$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...actionProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...actionProps, ref: forwardedRef });
  }
);
AlertDialogAction$1.displayName = ACTION_NAME;
var CANCEL_NAME = "AlertDialogCancel";
var AlertDialogCancel$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...cancelProps } = props;
    const { cancelRef } = useAlertDialogContentContext(CANCEL_NAME, __scopeAlertDialog);
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const ref = useComposedRefs(forwardedRef, cancelRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...cancelProps, ref });
  }
);
AlertDialogCancel$1.displayName = CANCEL_NAME;
var DescriptionWarning = ({ contentRef }) => {
  const MESSAGE = `\`${CONTENT_NAME}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${CONTENT_NAME}\` by passing a \`${DESCRIPTION_NAME}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${CONTENT_NAME}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  reactExports.useEffect(() => {
    var _a;
    const hasDescription = document.getElementById(
      (_a = contentRef.current) == null ? void 0 : _a.getAttribute("aria-describedby")
    );
    if (!hasDescription) console.warn(MESSAGE);
  }, [MESSAGE, contentRef]);
  return null;
};
var Root2 = AlertDialog$1;
var Trigger2 = AlertDialogTrigger$1;
var Portal2 = AlertDialogPortal$1;
var Overlay2 = AlertDialogOverlay$1;
var Content2 = AlertDialogContent$1;
var Action = AlertDialogAction$1;
var Cancel = AlertDialogCancel$1;
var Title2 = AlertDialogTitle$1;
var Description2 = AlertDialogDescription$1;
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger2, { "data-slot": "alert-dialog-trigger", ...props });
}
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay2,
    {
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function AlertDialogContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2,
      {
        "data-slot": "alert-dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
}
function AlertDialogHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function AlertDialogFooter({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function AlertDialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title2,
    {
      "data-slot": "alert-dialog-title",
      className: cn("text-lg font-semibold", className),
      ...props
    }
  );
}
function AlertDialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description2,
    {
      "data-slot": "alert-dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function AlertDialogAction({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Action,
    {
      className: cn(buttonVariants(), className),
      ...props
    }
  );
}
function AlertDialogCancel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cancel,
    {
      className: cn(buttonVariants({ variant: "outline" }), className),
      ...props
    }
  );
}
function SectionCard({
  icon: Icon,
  title,
  children,
  accent
}) {
  const isDestructive = accent === "destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: [
          "flex items-center gap-3 px-6 py-4 border-b border-border",
          isDestructive ? "bg-destructive/5" : "bg-muted/30"
        ].join(" "),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: [
                "flex h-10 w-10 items-center justify-center rounded-xl",
                isDestructive ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
              ].join(" "),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-base", children: title })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5", children })
  ] });
}
function UserAvatar({ name }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-primary-foreground font-display font-bold text-xl select-none ring-4 ring-primary/20 shadow-elevated",
      style: {
        background: "linear-gradient(135deg, oklch(var(--primary)), oklch(var(--accent)))"
      },
      "aria-label": `Avatar for ${name}`,
      children: initials
    }
  );
}
function InfoRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-3 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: value })
  ] });
}
function ThemeToggleRow() {
  const { theme, toggleTheme } = useTheme();
  const [saving, setSaving] = reactExports.useState(false);
  const isDark = theme === "dark";
  async function handleToggle() {
    setSaving(true);
    toggleTheme();
    await new Promise((r) => setTimeout(r, 300));
    setSaving(false);
    ue.success(`Switched to ${isDark ? "light" : "dark"} mode`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 p-4 rounded-xl bg-muted/30 border border-border hover:bg-muted/50 transition-colors duration-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: [
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
            isDark ? "bg-primary/15 text-primary" : "bg-amber-500/15 text-amber-500"
          ].join(" "),
          children: isDark ? /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: isDark ? "Dark Mode" : "Light Mode" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: [
          "Currently using ",
          isDark ? "dark" : "light",
          " appearance"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": "settings.theme.toggle",
        onClick: handleToggle,
        disabled: saving,
        "aria-label": `Switch to ${isDark ? "light" : "dark"} mode`,
        className: [
          "relative inline-flex h-7 w-14 shrink-0 items-center rounded-full transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:opacity-60 shadow-xs",
          isDark ? "bg-primary" : "bg-input"
        ].join(" "),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: [
              "inline-block h-5 w-5 transform rounded-full bg-card shadow-elevated transition-all duration-300",
              isDark ? "translate-x-8" : "translate-x-1"
            ].join(" ")
          }
        )
      }
    )
  ] });
}
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function EditProfileForm({
  initialName,
  initialEmail,
  onSave,
  onCancel
}) {
  const [name, setName] = reactExports.useState(initialName);
  const [email, setEmail] = reactExports.useState(initialEmail);
  const [nameError, setNameError] = reactExports.useState("");
  const [emailError, setEmailError] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const nameRef = reactExports.useRef(null);
  function validateFields() {
    let valid = true;
    if (!name.trim()) {
      setNameError("Name is required.");
      valid = false;
    } else {
      setNameError("");
    }
    if (!validateEmail(email.trim())) {
      setEmailError("Enter a valid email address.");
      valid = false;
    } else {
      setEmailError("");
    }
    return valid;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateFields()) return;
    setSaving(true);
    try {
      await onSave(name.trim(), email.trim());
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "mt-5 rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-4 animate-slide-up",
      "aria-label": "Edit profile form",
      "data-ocid": "settings.edit_profile_form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "edit-name",
              className: "text-sm font-medium text-foreground",
              children: "Full Name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-name",
              ref: nameRef,
              "data-ocid": "settings.name_input",
              value: name,
              onChange: (e) => {
                setName(e.target.value);
                if (nameError) setNameError("");
              },
              onBlur: () => {
                if (!name.trim()) setNameError("Name is required.");
              },
              placeholder: "Your full name",
              className: [
                "h-10 rounded-xl",
                nameError ? "border-destructive focus-visible:ring-destructive" : ""
              ].join(" "),
              disabled: saving,
              autoComplete: "name"
            }
          ),
          nameError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              role: "alert",
              "data-ocid": "settings.name.field_error",
              children: nameError
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "edit-email",
              className: "text-sm font-medium text-foreground",
              children: "Email Address"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-email",
              "data-ocid": "settings.email_input",
              type: "email",
              value: email,
              onChange: (e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
              },
              onBlur: () => {
                if (!validateEmail(email.trim()))
                  setEmailError("Enter a valid email address.");
              },
              placeholder: "you@example.com",
              className: [
                "h-10 rounded-xl",
                emailError ? "border-destructive focus-visible:ring-destructive" : ""
              ].join(" "),
              disabled: saving,
              autoComplete: "email"
            }
          ),
          emailError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              role: "alert",
              "data-ocid": "settings.email.field_error",
              children: emailError
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              "data-ocid": "settings.save_button",
              size: "sm",
              disabled: saving,
              className: "gap-2 rounded-xl",
              children: saving ? "Saving…" : "Save Changes"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              "data-ocid": "settings.cancel_button",
              size: "sm",
              variant: "outline",
              onClick: onCancel,
              disabled: saving,
              className: "gap-2 rounded-xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }),
                "Cancel"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function SettingsPage() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [editingProfile, setEditingProfile] = reactExports.useState(false);
  const accountCreated = (() => {
    if (!(user == null ? void 0 : user.id)) return "—";
    const ts = Number.parseInt(user.id.replace("u_", ""), 10);
    if (Number.isNaN(ts)) return "—";
    return new Date(ts).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  })();
  function handleLogout() {
    logout();
    ue.success("You've been logged out");
    navigate({ to: "/login" });
  }
  async function handleSaveProfile(name, email) {
    if (!user) return;
    updateUser({ ...user, name, email });
    setEditingProfile(false);
    ue.success("Profile updated successfully");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { pageTitle: "Settings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto space-y-5 pb-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { icon: User, title: "Profile", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: (user == null ? void 0 : user.name) ?? "U" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-display font-bold text-foreground text-lg truncate leading-tight",
                "data-ocid": "settings.profile_name",
                children: (user == null ? void 0 : user.name) ?? "Unknown User"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm text-muted-foreground mt-0.5",
                "data-ocid": "settings.profile_email",
                children: (user == null ? void 0 : user.email) ?? "—"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-full", children: "Active Account" })
          ] })
        ] }),
        !editingProfile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            "data-ocid": "settings.edit_button",
            onClick: () => setEditingProfile(true),
            className: "shrink-0 gap-2 rounded-xl",
            "aria-label": "Edit profile details",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" }),
              "Edit Profile"
            ]
          }
        )
      ] }),
      editingProfile ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EditProfileForm,
        {
          initialName: (user == null ? void 0 : user.name) ?? "",
          initialEmail: (user == null ? void 0 : user.email) ?? "",
          onSave: handleSaveProfile,
          onCancel: () => setEditingProfile(false)
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 rounded-xl bg-muted/30 border border-border px-4 divide-y divide-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Full Name", value: (user == null ? void 0 : user.name) ?? "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Email Address", value: (user == null ? void 0 : user.email) ?? "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Member Since", value: accountCreated })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { icon: Sun, title: "Appearance", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggleRow, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs text-muted-foreground leading-relaxed", children: "Your theme preference is saved automatically." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { icon: Info, title: "App Info", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/30 border border-border px-4 divide-y divide-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Application", value: "Smart Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Version", value: "1.0.0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Platform", value: "Internet Computer" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs text-muted-foreground leading-relaxed", children: "Smart Home lets you monitor and control all your connected home devices from a single dashboard — lights, fans, appliances, and air purifiers — with real-time status updates, scheduling, and instant alerts." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionCard,
      {
        icon: ShieldAlert,
        title: "Danger Zone",
        accent: "destructive",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/15", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Sign Out" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "End your session and return to the login screen." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "settings.logout_button",
                variant: "destructive",
                size: "sm",
                className: "gap-2 shrink-0 rounded-xl",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
                  "Sign Out"
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "settings.logout_dialog", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Sign out of Smart Home?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "Your devices, schedules, and preferences will remain saved. You can sign back in at any time." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "settings.logout_dialog.cancel_button", children: "Cancel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  AlertDialogAction,
                  {
                    "data-ocid": "settings.logout_dialog.confirm_button",
                    onClick: handleLogout,
                    className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4 mr-2" }),
                      "Yes, Sign Out"
                    ]
                  }
                )
              ] })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-xl border border-accent/25 bg-accent/8 px-4 py-3.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-accent shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Theme and profile changes are synced instantly. No manual save needed." })
    ] })
  ] }) });
}
export {
  SettingsPage as default
};
