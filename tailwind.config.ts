import type { Config } from "tailwindcss";

export default {
  content: [
    "./app.vue",
    "./app/**/*.{vue,js,ts}",
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.{vue,js,ts}",
    "./pages/**/*.{vue,js,ts}",
    "./plugins/**/*.{js,ts}",
    "./composables/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
      },
      colors: {
        primary: "#001f4b",
        secondary: "#03285D",
        accent: "#5171A5",
        light: "#E1E1E1",
        warning: "#FFD800",
      },
    },
  },
  plugins: [],
} satisfies Config;
