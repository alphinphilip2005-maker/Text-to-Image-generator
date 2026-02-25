import type { Config } from "tailwindcss";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(260 20% 18%)",
        background: "hsl(260 20% 6%)",
        foreground: "hsl(220 20% 95%)",
        muted: "hsl(260 15% 15%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
