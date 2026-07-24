/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#12141c",
        panel: "#181c26",
        border: "#232a38",
        primary: "#7cf03d",
        muted: "#cfd6e6",
      },
      fontFamily: {
        sans: ["Outfit", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
