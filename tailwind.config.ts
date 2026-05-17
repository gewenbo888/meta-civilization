import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg:        "#050608",
        "bg-2":    "#080b12",
        surface:   "#0e1320",
        "surface-2": "#161d2f",
        line:      "#1c2336",
        "line-2":  "#2a3550",
        text:      "#e8edf4",
        "text-2":  "#cdd5e2",
        muted:     "#7c8597",
        dim:       "#4a5163",
        neural:    "#5e89ff",
        "neural-2": "#8ba9ff",
        emerald:   "#3ed8a3",
        "emerald-2": "#7ce6c2",
        violet:    "#a47df4",
        "violet-2": "#c4a8f8",
        cyan:      "#5fdde9",
        "cyan-2":  "#a3eef3",
        coral:     "#ff7a6b",
        "coral-2": "#ffa89c",
        amber:     "#ffb547",
      },
      fontFamily: {
        display: ['"Geist"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        body:    ['"Geist"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono:    ['"Geist Mono"', '"JetBrains Mono"', "SF Mono", "monospace"],
        zh:      ['"Noto Sans SC"', "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.03em", monumental: "-0.04em" },
      animation: {
        "pulse-slow":   "pulseSlow 4s ease-in-out infinite",
        "drift":        "drift 30s linear infinite",
        "neural-flow":  "neuralFlow 6s linear infinite",
        "data-blink":   "dataBlink 2s steps(2,end) infinite",
        "spin-slow":    "spin 90s linear infinite",
        "spin-rev":     "spin-rev 60s linear infinite",
      },
      keyframes: {
        pulseSlow:   { "0%,100%": { opacity: ".4" }, "50%": { opacity: "1" } },
        drift:       { "0%": { transform: "translate(0,0)" }, "100%": { transform: "translate(-100px,-100px)" } },
        neuralFlow:  { "0%": { strokeDashoffset: "200" }, "100%": { strokeDashoffset: "0" } },
        dataBlink:   { "0%,100%": { opacity: "1" }, "50%": { opacity: ".15" } },
        "spin-rev":  { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(-360deg)" } },
      },
    },
  },
  plugins: [],
};
export default config;
