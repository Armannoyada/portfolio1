/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable dark mode with class strategy
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#5A5DF0",
          hover: "#4A4BD9",
        },
        accent: "#F48AFF",
        surface: "#F8FAFF",
        text: {
          main: "#1E1F24",
          secondary: "#6F7286"
        }
      },
      backdropBlur: {
        md: "14px",
      },
      boxShadow: {
        glass: "0 4px 40px rgba(45, 55, 85, 0.08)",
      },
      borderRadius: {
        xl: "18px",
      }
    },
  },
  plugins: [],
}
