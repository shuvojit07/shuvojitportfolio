/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],

  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 6s linear infinite",
      },
    },
  },

  plugins: [require("daisyui")],

  daisyui: {
    themes: ["dark"], // dark theme enabled safely
  },
};
