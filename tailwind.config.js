/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        appleDark: "#111111",
        appleGray: "#86868b",
        appleBlue: "#0071e3",
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        email: "640px",
      },
    },
  },
  plugins: [],
};
