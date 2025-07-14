/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontSize: {
        "4xl": ["40px", "60px"],
      },
      plugins: [require("@tailwindcss/typography")],
      container: {
        center: true,
        padding: "1rem",
        screens: {
          sm: "100%",
          md: "728px",
          lg: "1024px",
          xl: "1250px",
          "2xl": "1250px",
        },
      },
    },
  },
  plugins: [],
};
