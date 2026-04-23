import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number;
  className?: string;
  label?: string;
}

export function LoadingSpinner({
  size = 24,
  className,
  label = "Loading…",
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className,
      )}
      aria-label={label}
    >
      <Loader2
        size={size}
        className="animate-spin text-primary"
        aria-hidden="true"
      />
      <span className="text-sm text-muted-foreground font-medium">{label}</span>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <LoadingSpinner size={32} />
    </div>
  );
}

// ─── Skeleton primitives ──────────────────────────────────────────────────────

interface SkeletonProps {
  className?: string;
}

/** Single shimmer line — use for text placeholders */
export function SkeletonLine({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "h-4 rounded-lg bg-gradient-to-r from-muted via-muted/40 to-muted bg-[length:200%_100%] animate-skeleton-pulse",
        className,
      )}
      aria-hidden="true"
    />
  );
}

/** Shimmer block — use for card / image placeholders */
export function SkeletonBlock({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-xl bg-gradient-to-r from-muted via-muted/40 to-muted bg-[length:200%_100%] animate-skeleton-pulse",
        className,
      )}
      aria-hidden="true"
    />
  );
}

/** Pre-built skeleton for a stat summary card */
export function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div
      className={cn("card-subtle p-5 space-y-3", className)}
      aria-hidden="true"
      data-ocid="skeleton.loading_state"
    >
      <div className="flex items-center justify-between">
        <SkeletonLine className="w-24 h-3" />
        <SkeletonBlock className="w-8 h-8" />
      </div>
      <SkeletonLine className="w-16 h-7" />
      <SkeletonLine className="w-32 h-3" />
    </div>
  );
}

/** Pre-built skeleton for a device / list row */
export function SkeletonRow({ className }: SkeletonProps) {
  return (
    <div
      className={cn("flex items-center gap-4 p-4 card-subtle", className)}
      aria-hidden="true"
      data-ocid="skeleton-row.loading_state"
    >
      <SkeletonBlock className="h-10 w-10 rounded-xl shrink-0" />
      <div className="flex-1 space-y-2 min-w-0">
        <SkeletonLine className="w-3/4 h-3.5" />
        <SkeletonLine className="w-1/2 h-3" />
      </div>
      <SkeletonLine className="w-14 h-5 rounded-full shrink-0" />
    </div>
  );
}
