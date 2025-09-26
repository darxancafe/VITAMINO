import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vitacyan: {
          DEFAULT: "#009FE3",
          50: "#E6F7FF",
          100: "#CCEFFF",
          200: "#99DFFF",
          300: "#66CFFF",
          400: "#33BFFF",
          500: "#009FE3",
          600: "#0080B6",
          700: "#006089",
          800: "#00405C",
          900: "#00202E",
        },
        vitacrimson: {
          DEFAULT: "#f62658",
          50: "#FEF2F5",
          100: "#FDE6EC",
          200: "#FACCD9",
          300: "#F799B3",
          400: "#F4668D",
          500: "#f62658",
          600: "#DD1E4E",
          700: "#C41A44",
          800: "#9B1536",
          900: "#721028",
        },
        vitablue: {
          DEFAULT: "#265bf6",
          50: "#F0F4FF",
          100: "#E0E9FF",
          200: "#C7D6FF",
          300: "#A5B8FF",
          400: "#7C95FF",
          500: "#265bf6",
          600: "#1E4AE8",
          700: "#1A3FD1",
          800: "#1A36B8",
          900: "#1B3194",
        },
      },
    },
  },
  plugins: [],
};

export default config;