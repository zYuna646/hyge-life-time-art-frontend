import type { Config } from "tailwindcss";

const config = {
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "1024px",
      lg: "1280px",
      xl: "1440px",
      "2xl": "1960px",
    },
    extend: {
      colors: {
        main: "var(--color-main)",
        bg: "var(--color-bg)",
        text: "var(--color-text)",
      },
    },
  },
} satisfies Config;

export default config;


