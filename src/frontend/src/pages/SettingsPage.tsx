import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  Info,
  LogOut,
  Moon,
  Pencil,
  ShieldAlert,
  Sun,
  User,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

// ─── Section Card ──────────────────────────────────────────────────────────────

function SectionCard({
  icon: Icon,
  title,
  children,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  accent?: "default" | "destructive";
}) {
  const isDestructive = accent === "destructive";
  return (
    <div className="card-elevated overflow-hidden">
      <div
        className={[
          "flex items-center gap-3 px-6 py-4 border-b border-border",
          isDestructive ? "bg-destructive/5" : "bg-muted/30",
        ].join(" ")}
      >
        <span
          className={[
            "flex h-10 w-10 items-center justify-center rounded-xl",
            isDestructive
              ? "bg-destructive/10 text-destructive"
              : "bg-primary/10 text-primary",
          ].join(" ")}
        >
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="font-display font-semibold text-foreground text-base">
          {title}
        </h2>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

// ─── Avatar ────────────────────────────────────────────────────────────────────

function UserAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-primary-foreground font-display font-bold text-xl select-none ring-4 ring-primary/20 shadow-elevated"
      style={{
        background:
          "linear-gradient(135deg, oklch(var(--primary)), oklch(var(--accent)))",
      }}
      aria-label={`Avatar for ${name}`}
    >
      {initials}
    </div>
  );
}

// ─── Info Row ──────────────────────────────────────────────────────────────────

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
    </div>
  );
}

// ─── Theme Toggle ──────────────────────────────────────────────────────────────

function ThemeToggleRow() {
  const { theme, toggleTheme } = useTheme();
  const [saving, setSaving] = useState(false);
  const isDark = theme === "dark";

  async function handleToggle() {
    setSaving(true);
    toggleTheme();
    await new Promise<void>((r) => setTimeout(r, 300));
    setSaving(false);
    toast.success(`Switched to ${isDark ? "light" : "dark"} mode`);
  }

  return (
    <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-muted/30 border border-border hover:bg-muted/50 transition-colors duration-200">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
            isDark
              ? "bg-primary/15 text-primary"
              : "bg-amber-500/15 text-amber-500",
          ].join(" ")}
        >
          {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground">
            {isDark ? "Dark Mode" : "Light Mode"}
          </p>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            Currently using {isDark ? "dark" : "light"} appearance
          </p>
        </div>
      </div>

      {/* Custom toggle pill */}
      <button
        type="button"
        data-ocid="settings.theme.toggle"
        onClick={handleToggle}
        disabled={saving}
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        className={[
          "relative inline-flex h-7 w-14 shrink-0 items-center rounded-full transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:opacity-60 shadow-xs",
          isDark ? "bg-primary" : "bg-input",
        ].join(" ")}
      >
        <span
          className={[
            "inline-block h-5 w-5 transform rounded-full bg-card shadow-elevated transition-all duration-300",
            isDark ? "translate-x-8" : "translate-x-1",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

// ─── Edit Profile Form ─────────────────────────────────────────────────────────

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function EditProfileForm({
  initialName,
  initialEmail,
  onSave,
  onCancel,
}: {
  initialName: string;
  initialEmail: string;
  onSave: (name: string, email: string) => Promise<void>;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [saving, setSaving] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  function validateFields(): boolean {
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateFields()) return;
    setSaving(true);
    try {
      await onSave(name.trim(), email.trim());
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-4 animate-slide-up"
      aria-label="Edit profile form"
      data-ocid="settings.edit_profile_form"
    >
      <div className="space-y-1.5">
        <Label
          htmlFor="edit-name"
          className="text-sm font-medium text-foreground"
        >
          Full Name
        </Label>
        <Input
          id="edit-name"
          ref={nameRef}
          data-ocid="settings.name_input"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (nameError) setNameError("");
          }}
          onBlur={() => {
            if (!name.trim()) setNameError("Name is required.");
          }}
          placeholder="Your full name"
          className={[
            "h-10 rounded-xl",
            nameError
              ? "border-destructive focus-visible:ring-destructive"
              : "",
          ].join(" ")}
          disabled={saving}
          autoComplete="name"
        />
        {nameError && (
          <p
            className="text-xs text-destructive"
            role="alert"
            data-ocid="settings.name.field_error"
          >
            {nameError}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="edit-email"
          className="text-sm font-medium text-foreground"
        >
          Email Address
        </Label>
        <Input
          id="edit-email"
          data-ocid="settings.email_input"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError("");
          }}
          onBlur={() => {
            if (!validateEmail(email.trim()))
              setEmailError("Enter a valid email address.");
          }}
          placeholder="you@example.com"
          className={[
            "h-10 rounded-xl",
            emailError
              ? "border-destructive focus-visible:ring-destructive"
              : "",
          ].join(" ")}
          disabled={saving}
          autoComplete="email"
        />
        {emailError && (
          <p
            className="text-xs text-destructive"
            role="alert"
            data-ocid="settings.email.field_error"
          >
            {emailError}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 pt-1">
        <Button
          type="submit"
          data-ocid="settings.save_button"
          size="sm"
          disabled={saving}
          className="gap-2 rounded-xl"
        >
          {saving ? "Saving…" : "Save Changes"}
        </Button>
        <Button
          type="button"
          data-ocid="settings.cancel_button"
          size="sm"
          variant="outline"
          onClick={onCancel}
          disabled={saving}
          className="gap-2 rounded-xl"
        >
          <X className="h-3.5 w-3.5" />
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [editingProfile, setEditingProfile] = useState(false);

  const accountCreated = (() => {
    if (!user?.id) return "—";
    const ts = Number.parseInt(user.id.replace("u_", ""), 10);
    if (Number.isNaN(ts)) return "—";
    return new Date(ts).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  })();

  function handleLogout() {
    logout();
    toast.success("You've been logged out");
    navigate({ to: "/login" });
  }

  async function handleSaveProfile(name: string, email: string) {
    if (!user) return;
    updateUser({ ...user, name, email });
    setEditingProfile(false);
    toast.success("Profile updated successfully");
  }

  return (
    <Layout pageTitle="Settings">
      <div className="max-w-2xl mx-auto space-y-5 pb-8">
        {/* ── Profile ───────────────────────────────────────── */}
        <SectionCard icon={User} title="Profile">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <UserAvatar name={user?.name ?? "U"} />
              <div className="min-w-0">
                <p
                  className="font-display font-bold text-foreground text-lg truncate leading-tight"
                  data-ocid="settings.profile_name"
                >
                  {user?.name ?? "Unknown User"}
                </p>
                <p
                  className="text-sm text-muted-foreground mt-0.5"
                  data-ocid="settings.profile_email"
                >
                  {user?.email ?? "—"}
                </p>
                <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                  Active Account
                </span>
              </div>
            </div>

            {!editingProfile && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-ocid="settings.edit_button"
                onClick={() => setEditingProfile(true)}
                className="shrink-0 gap-2 rounded-xl"
                aria-label="Edit profile details"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Profile
              </Button>
            )}
          </div>

          {editingProfile ? (
            <EditProfileForm
              initialName={user?.name ?? ""}
              initialEmail={user?.email ?? ""}
              onSave={handleSaveProfile}
              onCancel={() => setEditingProfile(false)}
            />
          ) : (
            <div className="mt-5 rounded-xl bg-muted/30 border border-border px-4 divide-y divide-border">
              <InfoRow label="Full Name" value={user?.name ?? "—"} />
              <InfoRow label="Email Address" value={user?.email ?? "—"} />
              <InfoRow label="Member Since" value={accountCreated} />
            </div>
          )}
        </SectionCard>

        {/* ── Appearance ────────────────────────────────────── */}
        <SectionCard icon={Sun} title="Appearance">
          <ThemeToggleRow />
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            Your theme preference is saved automatically.
          </p>
        </SectionCard>

        {/* ── App Info ──────────────────────────────────────── */}
        <SectionCard icon={Info} title="App Info">
          <div className="rounded-xl bg-muted/30 border border-border px-4 divide-y divide-border">
            <InfoRow label="Application" value="Smart Home" />
            <InfoRow label="Version" value="1.0.0" />
            <InfoRow label="Platform" value="Internet Computer" />
          </div>
          <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
            Smart Home lets you monitor and control all your connected home
            devices from a single dashboard — lights, fans, appliances, and air
            purifiers — with real-time status updates, scheduling, and instant
            alerts.
          </p>
        </SectionCard>

        {/* ── Danger Zone ───────────────────────────────────── */}
        <SectionCard
          icon={ShieldAlert}
          title="Danger Zone"
          accent="destructive"
        >
          <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/15">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">Sign Out</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                End your session and return to the login screen.
              </p>
            </div>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  data-ocid="settings.logout_button"
                  variant="destructive"
                  size="sm"
                  className="gap-2 shrink-0 rounded-xl"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent data-ocid="settings.logout_dialog">
                <AlertDialogHeader>
                  <AlertDialogTitle>Sign out of Smart Home?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your devices, schedules, and preferences will remain saved.
                    You can sign back in at any time.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-ocid="settings.logout_dialog.cancel_button">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    data-ocid="settings.logout_dialog.confirm_button"
                    onClick={handleLogout}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Yes, Sign Out
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </SectionCard>

        {/* ── Tip ───────────────────────────────────────────── */}
        <div className="flex items-start gap-3 rounded-xl border border-accent/25 bg-accent/8 px-4 py-3.5">
          <ChevronRight className="h-4 w-4 text-accent shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Theme and profile changes are synced instantly. No manual save
            needed.
          </p>
        </div>
      </div>
    </Layout>
  );
}
