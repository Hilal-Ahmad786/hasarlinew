/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
    theme: {
      container: { center: true, padding: "1rem", screens: { "2xl": "1280px" } },
      extend: {
        colors: {
          // Primary brand: PETROL / TEAL (clean, automotive)
          brand: {
            50:"#E6F7F9",100:"#C8EFF2",200:"#9ADFE6",300:"#6CCFD9",400:"#39BBCB",
            500:"#169EAD",600:"#0F6C74",700:"#0B555B",800:"#083D41",900:"#062D31"
          },
          // Accent for CTAs: VOLT (neon-lime) — used sparingly for actions only
          accent: {
            50:"#F7FFE3",100:"#EEFFC7",200:"#DEFF8F",300:"#CBFF55",400:"#BFF73E",
            500:"#A8F10F",600:"#94D80D",700:"#78B70A",800:"#5D9708",900:"#4A7A06"
          },
          // Neutrals
          ink: "#0E1116",      // deep graphite for dark surfaces (header top bar / footer)
          surface: "#F6F8FB",  // page background (light, clean)
          metal: "#BFC6CD"     // subtle metallic accent (borders/icons if needed)
        },
        fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
        boxShadow: {
          card: "0 8px 28px rgba(14,17,22,.08)",
          header: "0 10px 24px rgba(14,17,22,.10)"
        },
      },
    },
    plugins: [],
  };
  