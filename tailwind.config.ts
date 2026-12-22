import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "1.5rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      fontFamily: {
        sans: ['"Schibsted Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        background: token("background"),
        foreground: token("foreground"),
        border: token("border"),
        /** Tinted full-width surface: code comparison, footer. */
        band: { DEFAULT: token("band"), line: token("band-line") },
        code: token("code"),
        link: token("link"),
        dart: token("dart"),
        csharp: token("csharp"),
        muted: { foreground: token("muted-foreground") },
        primary: {
          DEFAULT: token("primary"),
          hover: token("primary-hover"),
          foreground: token("primary-foreground"),
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
