/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#effdf4",
          100: "#dcfce7",
          500: "#17a34a",
          600: "#13833e",
          700: "#166534"
        },
        mango: "#ffb020",
        berry: "#e83e8c",
        ink: "#13231a"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(18, 52, 32, 0.12)",
        lift: "0 20px 35px rgba(19, 131, 62, 0.18)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
