/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        navy:       "#0B1F3B",
        blue:       "#2F6BFF",
        teal:       "#2ED3B7",
        "light-blue": "#EAF1FF",
        bg:         "#F6F8FC",
        "text-main": "#1D2433",
        "text-muted": "#5B6575",
        "card-bg":  "#FFFFFF",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        full: "9999px",
      },
      boxShadow: {
        card:  "0 2px 16px 0 rgba(11,31,59,0.08)",
        btn:   "0 4px 14px 0 rgba(47,107,255,0.30)",
        float: "0 8px 32px 0 rgba(11,31,59,0.14)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
