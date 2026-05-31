import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#111112",
        "bg-2": "#191A1E",
        surface: "#24252A",
        ink: "#FAFAF8",
        "ink-2": "#F0ECE6",
        muted: "#8C8F99",
        line: "#3A3C42",
        bronze: "oklch(0.52 0.07 55)",
        "bronze-soft": "oklch(0.62 0.06 55)",
        "bronze-tint": "oklch(0.92 0.025 65)",
        wine: "#8F2C3F",
        whatsapp: "#25D366",
        "whatsapp-dark": "#128C7E",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        lg: "18px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(28, 25, 23, 0.04)",
        DEFAULT: "0 12px 28px -16px rgba(28, 25, 23, 0.18), 0 4px 10px -6px rgba(28, 25, 23, 0.08)",
        lg: "0 28px 60px -24px rgba(28, 25, 23, 0.22)",
      },
      maxWidth: {
        container: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;
