/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Sora", "system-ui", "-apple-system", "sans-serif"],
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        neon: {
          cyan: "#22d3ee",
          blue: "#60a5fa",
          violet: "#8b5cf6",
          pink: "#ec4899",
          lime: "#a3e635",
        },
        surface: {
          900: "#05070f",
          800: "#0b1220",
          700: "#111827",
          glass: "rgba(148, 163, 184, 0.14)",
        },
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(120% 120% at 50% 0%, rgba(34,211,238,0.18) 0%, rgba(139,92,246,0.16) 35%, rgba(5,7,15,0.96) 75%)",
        "mesh-future":
          "conic-gradient(from 180deg at 50% 50%, rgba(34,211,238,0.18), rgba(96,165,250,0.16), rgba(236,72,153,0.16), rgba(34,211,238,0.18))",
        "cta-glow":
          "linear-gradient(135deg, rgba(34,211,238,0.95) 0%, rgba(139,92,246,0.95) 45%, rgba(236,72,153,0.95) 100%)",
      },
      boxShadow: {
        glow: "0 0 30px rgba(34, 211, 238, 0.35), 0 0 80px rgba(139, 92, 246, 0.2)",
        glass:
          "inset 0 1px 0 rgba(255,255,255,0.25), 0 10px 40px rgba(2,6,23,0.45), 0 0 25px rgba(34,211,238,0.15)",
        neon: "0 0 0 1px rgba(34,211,238,0.25), 0 0 24px rgba(34,211,238,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": {
            opacity: "0.6",
            transform: "scale(1)",
            filter: "blur(0px)",
          },
          "50%": {
            opacity: "1",
            transform: "scale(1.04)",
            filter: "blur(1px)",
          },
        },
        "scan-line": {
          "0%": { transform: "translateY(-110%)", opacity: "0" },
          "10%, 90%": { opacity: "0.75" },
          "100%": { transform: "translateY(110%)", opacity: "0" },
        },
        "tilt-breathe": {
          "0%, 100%": { transform: "rotateX(0deg) rotateY(0deg)" },
          "50%": { transform: "rotateX(1.2deg) rotateY(-1.2deg)" },
        },
      },
      animation: {
        "float-slow": "float-y 6s ease-in-out infinite",
        "float-fast": "float-y 3.2s ease-in-out infinite",
        "glow-pulse": "pulse-glow 2.8s ease-in-out infinite",
        "scan": "scan-line 2.6s linear infinite",
        breathe: "tilt-breathe 8s ease-in-out infinite",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};