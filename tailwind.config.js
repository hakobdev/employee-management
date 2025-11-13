/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        sm: "535px",
        md: "745px",
        lg: "890px",
      },
    },
  },
  plugins: [],
};
