import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
        success: {
          DEFAULT: "oklch(var(--success))",
          foreground: "oklch(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "oklch(var(--warning))",
          foreground: "oklch(var(--warning-foreground))",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        // Slightly scaled-up base for professional density
        xs: ["0.75rem", { lineHeight: "1.4" }],
        sm: ["0.875rem", { lineHeight: "1.55" }],
        base: ["0.9375rem", { lineHeight: "1.6" }],
        lg: ["1.0625rem", { lineHeight: "1.55" }],
        xl: ["1.1875rem", { lineHeight: "1.45" }],
        "2xl": ["1.375rem", { lineHeight: "1.35" }],
        "3xl": ["1.6875rem", { lineHeight: "1.25" }],
        "4xl": ["2.125rem", { lineHeight: "1.15" }],
        "5xl": ["2.75rem", { lineHeight: "1.1" }],
        "6xl": ["3.375rem", { lineHeight: "1.05" }],
      },
      spacing: {
        // Expanded 4-point grid
        4.5: "1.125rem",
        5.5: "1.375rem",
        13: "3.25rem",
        15: "3.75rem",
        18: "4.5rem",
        22: "5.5rem",
      },
      borderRadius: {
        // Explicit radius tokens
        sm: "0.375rem",   // 6px — tags, tiny elements
        DEFAULT: "0.5rem", // 8px — buttons, inputs
        md: "0.625rem",   // 10px — small panels
        lg: "0.75rem",    // 12px — not used; card uses xl
        xl: "0.875rem",   // 14px — medium cards
        "2xl": "1rem",    // 16px — large cards
        "3xl": "1.25rem", // 20px — modals, hero sections
      },
      boxShadow: {
        // ── 6-tier elevation ──────────────────────────
        // 0: flat (no shadow)
        none: "none",
        // 1: hair-line lift — icon buttons, chips
        xs: "0 1px 2px 0 rgba(0, 0, 80, 0.05)",
        // 2: resting card lift
        subtle: [
          "0 1px 3px 0 rgba(0, 0, 80, 0.07)",
          "0 1px 2px -1px rgba(0, 0, 80, 0.07)",
        ].join(", "),
        // 3: prominent panel / feature card
        elevated: [
          "0 4px 10px -1px rgba(0, 0, 80, 0.10)",
          "0 2px 4px -2px rgba(0, 0, 80, 0.08)",
          "0 0 0 1px rgba(0, 0, 80, 0.03)",
        ].join(", "),
        // 4: default interactive / hover start
        interactive: [
          "0 2px 5px -1px rgba(0, 0, 80, 0.08)",
          "0 1px 3px -1px rgba(0, 0, 80, 0.06)",
        ].join(", "),
        // 5: interactive hover — full lift
        "interactive-hover": [
          "0 10px 22px -3px rgba(0, 0, 80, 0.13)",
          "0 5px 10px -3px rgba(0, 0, 80, 0.08)",
          "0 0 0 1px rgba(0, 0, 120, 0.06)",
        ].join(", "),
        // 6: modal / overlay
        modal: [
          "0 24px 40px -6px rgba(0, 0, 80, 0.18)",
          "0 10px 16px -5px rgba(0, 0, 80, 0.12)",
          "0 0 0 1px rgba(0, 0, 80, 0.04)",
        ].join(", "),
        // Ambient glow for primary-colored elements
        "primary-glow": "0 0 20px -4px oklch(var(--primary) / 0.40)",
        "accent-glow": "0 0 20px -4px oklch(var(--accent) / 0.35)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "skeleton-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { transform: "translateY(10px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "slide-down": {
          from: { transform: "translateY(-10px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "scale-in": {
          from: { transform: "scale(0.94)", opacity: "0" },
          to: { transform: "scale(1)", opacity: "1" },
        },
        "pop-in": {
          "0%": { transform: "scale(0.88)", opacity: "0" },
          "70%": { transform: "scale(1.03)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
        "pulse-ring": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.5" },
          "50%": { transform: "scale(1.15)", opacity: "0.2" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "skeleton-pulse": "skeleton-pulse 2s ease-in-out infinite",
        "fade-in": "fade-in 0.22s ease-out",
        "slide-up": "slide-up 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "slide-down": "slide-down 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "scale-in": "scale-in 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "pop-in": "pop-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-ring": "pulse-ring 2s ease-in-out infinite",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "ease-smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        "fast": "150ms",
        "smooth": "250ms",
        "slow": "400ms",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
