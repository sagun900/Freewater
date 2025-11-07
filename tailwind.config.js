/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
    },
    extend: {
      colors: {
        blue: {
          50: "#EBF5FF",
          100: "#D0E4FF",
          200: "#A3CCFF",
          300: "#75B4FF",
          400: "#4B9CFF",
          500: "#1E82FF",   // FreeWater blue
          600: "#0066E6",
          700: "#004DB3",
          800: "#003380",
          900: "#001A4D",
        },
        green: {
          500: "#28C76F",   // eco green accent
        },
        gray: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          800: "#1F2937",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        smooth: "0 4px 20px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};
