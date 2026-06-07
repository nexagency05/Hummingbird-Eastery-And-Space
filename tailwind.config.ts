import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        // Brand ink — deep navy/slate from the logo background
        ink: {
          DEFAULT: "#1E2A36",
          950: "#121b24",
          900: "#16212b",
          800: "#1e2a36",
          700: "#2a3946",
          600: "#3a4b59",
          500: "#4e606e",
          400: "#6b7c89",
          300: "#94a2ad",
          200: "#c2cbd2",
          100: "#e2e7eb",
          50: "#f2f5f7",
        },
        // Brand gold — the badge ring / antique brass
        gold: {
          DEFAULT: "#B58F50",
          // 700–900 darkened so small gold text clears WCAG AA (4.5:1) on cream
          900: "#4d3c18",
          800: "#65501f",
          700: "#80622c",
          600: "#b58f50",
          500: "#c6a368",
          400: "#d4b886",
          300: "#e2cfab",
          200: "#efe2cb",
          100: "#f7efdf",
          50: "#fbf7ee",
        },
        // Warm neutral backgrounds
        cream: "#FAF6EF",
        sand: "#F1E9DA",
        linen: "#F6F0E6",
        // Supporting warm + garden accents (used sparingly)
        clay: {
          DEFAULT: "#A9714E",
          light: "#C28A66",
          dark: "#8a5a3c",
        },
        sage: {
          DEFAULT: "#6F7E63",
          light: "#8b9a7e",
          dark: "#586549",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-mulish)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-cinzel)", "Georgia", "serif"],
      },
      fontSize: {
        "display-sm": ["clamp(2.25rem, 5vw, 3.25rem)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        "display": ["clamp(2.75rem, 6vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-lg": ["clamp(3.25rem, 8vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        widest2: "0.28em",
        widest3: "0.4em",
      },
      maxWidth: {
        prose2: "68ch",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(30, 42, 54, 0.08), 0 8px 24px -6px rgba(30, 42, 54, 0.10)",
        card: "0 1px 2px rgba(30, 42, 54, 0.04), 0 12px 32px -12px rgba(30, 42, 54, 0.18)",
        lift: "0 18px 48px -16px rgba(30, 42, 54, 0.28)",
        glow: "0 0 0 1px rgba(181, 143, 80, 0.25), 0 20px 50px -20px rgba(181, 143, 80, 0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "ink-fade": "linear-gradient(180deg, rgba(18,27,36,0) 0%, rgba(18,27,36,0.55) 55%, rgba(18,27,36,0.85) 100%)",
        "ink-veil": "linear-gradient(180deg, rgba(18,27,36,0.35) 0%, rgba(18,27,36,0.15) 35%, rgba(18,27,36,0.65) 100%)",
        "gold-line": "linear-gradient(90deg, transparent, rgba(181,143,80,0.6), transparent)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.8s ease both",
        "marquee": "marquee 38s linear infinite",
        "ken-burns": "ken-burns 18s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
