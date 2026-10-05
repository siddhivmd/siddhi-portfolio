import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        space: "#05060B",
        deep: "#0A0D1A",
        ink: "#E8ECF8",
        muted: "#AEB6CF",
        dim: "#8A93B0",
        cyan: { glow: "#22D3EE", soft: "#67E8F9", pale: "#CFFAFE" },
        violet: { glow: "#A78BFA" },
        pink: { glow: "#F472B6" },
      },
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        body: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
