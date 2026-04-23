import { type ReactNode, useState } from "react";
import { MobileMenuButton, Sidebar } from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
  pageTitle?: string;
  headerRight?: ReactNode;
}

export function Layout({ children, pageTitle, headerRight }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        {/* Page header — elevated with subtle shadow + stronger border */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card px-4 md:px-6 shadow-[0_2px_8px_-1px_rgba(0,0,0,0.08),0_1px_3px_-1px_rgba(0,0,0,0.06)] transition-all duration-200">
          <MobileMenuButton onClick={() => setMobileOpen(true)} />
          {pageTitle && (
            <h1 className="font-display font-bold text-foreground text-base md:text-xl tracking-tight truncate flex-1 min-w-0">
              {pageTitle}
            </h1>
          )}
          {headerRight && (
            <div className="ml-auto flex items-center gap-3">{headerRight}</div>
          )}
        </header>

        {/* Main scrollable content — consistent breathing room */}
        <main className="flex-1 overflow-y-auto px-4 py-5 md:px-6 md:py-7">
          {children}
        </main>
      </div>
    </div>
  );
}
