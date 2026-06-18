import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#070A12",
        surface: "#0D1220",
        "surface-2": "#131A2C",
        line: "#20283C",
        ink: {
          DEFAULT: "#F4F6FB",
          muted: "#9AA6BE",
          faint: "#5C6680",
        },
        gold: {
          DEFAULT: "#E8B94A",
          bright: "#F5D27E",
          deep: "#B8862B",
        },
        navyglow: "#1B3B6F",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1120px",
      },
    },
  },
  plugins: [],
};

export default config;
