import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layers/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--background)",
        surface: {
          DEFAULT: "var(--card)",
          hover: "var(--secondary)",
          stone: "var(--secondary)",
        },
        border: {
          DEFAULT: "var(--border)",
          subtle: "var(--border)",
          hover: "var(--border-hover)",
          focus: "var(--primary)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
        },
        accent: {
          DEFAULT: "var(--primary)",
          primary: "var(--primary)",
          hover: "var(--primary-hover)",
          foreground: "var(--primary-foreground)",
        },
        escrow: {
          funded: "#10B981",
          released: "#046C4E",
          disputed: "#F59E0B",
        },
        status: {
          error: "var(--status-error)",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          hover: "var(--primary-hover)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        destructive: {
          DEFAULT: "var(--status-error)",
          foreground: "#FFFFFF",
        },
        input: "var(--border)",
        ring: "var(--primary)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        heading: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        hero: ["48px", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        section: ["26px", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        "card-title": ["18px", { lineHeight: "1.35", letterSpacing: "-0.015em" }],
        body: ["15px", { lineHeight: "1.6" }],
        meta: ["12px", { lineHeight: "1.4" }],
      },
      borderRadius: {
        control: "8px",
        panel: "14px",
        lg: "14px",
        md: "8px",
        sm: "6px",
      },
      transitionTimingFunction: {
        workbench: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        "editorial-sm": "0 1px 2px rgba(18, 20, 23, 0.04)",
        "editorial-md": "0 8px 24px -8px rgba(18, 20, 23, 0.08)",
        "editorial-lg": "0 20px 50px -16px rgba(18, 20, 23, 0.12)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
