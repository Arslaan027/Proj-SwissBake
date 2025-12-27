/** @type {import('tailwindcss').Config} */
const { heroui } = require("@heroui/react");
import colors from "./src/assets/colors";

export default {
  // darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "10%, 30%, 50%, 70%, 90%": { transform: "translateX(-5px)" },
          "20%, 40%, 60%, 80%": { transform: "translateX(5px)" },
        },
      },
      animation: {
        shake: "shake 0.5s ease-in-out",
      },
    },
  },
  plugins: [require("daisyui"), heroui()],
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: colors.primary,
          secondary: colors.secondary,
          accent: colors.accent,
          neutral: colors.neutral,
          "base-100": colors.base100,
          "base-200": colors.base200,
          "base-300": colors.base300,
          "base-400": colors.base400,
          ".btn-eprimary": {
            display: "flex",
            "font-weight": "500",
            "align-items": "center",
            gap: "0.5rem",
            "justify-content": "center",
            "background-color": colors.primary,
            "border-radius": "0.5rem",
            padding: "0.5rem 1rem",
            color: "white",
            cursor: "pointer",
            transition: "all 0.3s ease-out",
            "box-shadow": `0 20px 25px -5px  ${colors.primary}99, 0 8px 10px -6px  ${colors.primary}55;`,
            "&:hover": {
              "box-shadow": `none`,
            },
          },
          ".btn-esecondary": {
            display: "flex",
            "font-weight": "500",
            "align-items": "center",
            gap: "0.5rem",
            "justify-content": "center",
            "background-color": colors.secondary,
            "border-radius": "0.5rem",
            padding: "0.5rem 1rem",
            color: "white",
            cursor: "pointer",
            transition: "all 0.3s ease-out",
            "box-shadow": `0 20px 25px -5px  ${colors.secondary}99, 0 8px 10px -6px  ${colors.secondary}55;`,
            "&:hover": { "box-shadow": `none` },
          },
        },
      },
      {
        dark: {
          primary: colors.primaryDark,
          secondary: colors.secondaryDark,
          accent: colors.accentDark,
          neutral: colors.neutralDark,
          "base-100": colors.base100Dark,
          "base-200": colors.base200Dark,
          "base-300": colors.base300Dark,
          "base-400": colors.base400Dark,
        },
      },

      "cupcake",
    ],
  },
};
