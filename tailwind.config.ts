import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "teatro-bordeaux": {
          "50": "#fbe9ed",
          "100": "#f7d4dc",
          "200": "#f0a8b9",
          "300": "#e87d96",
          "400": "#e05273",
          "500": "#d92650",
          "600": "#ad1f40",
          "700": "#821730",
          "800": "#570f20",
          "900": "#2b0810",
          "950": "#390a15" // Impostato a #390a15 per lo sfondo bordeaux scuro teatrale
        },
        "sangue-rosso": {
          "50": "#fdeae7",
          "100": "#fcd6cf",
          "200": "#f8ada0",
          "300": "#f58470",
          "400": "#f25b40",
          "500": "#ee3211",
          "600": "#bf280d",
          "700": "#8f1e0a",
          "800": "#5f1407",
          "900": "#300a03",
          "950": "#210702"
        },
        "mistero-ciano": {
          "50": "#e8fbfc",
          "100": "#d1f7fa",
          "200": "#a3eff5",
          "300": "#75e8f0",
          "400": "#47e0eb",
          "500": "#19d8e6",
          "600": "#14adb8",
          "700": "#0f828a",
          "800": "#0a565c",
          "900": "#052b2e",
          "950": "#041e20"
        },
        "oro-lusso": {
          "50": "#fef8e6",
          "100": "#fdf1ce",
          "200": "#fbe49d",
          "300": "#fad66b",
          "400": "#f8c83a",
          "500": "#f6bb09",
          "600": "#c59507",
          "700": "#947005",
          "800": "#624b04",
          "900": "#312502",
          "950": "#221a01"
        }
      },
      fontFamily: {
        serif: ["var(--font-cinzel)", "serif"],
        sans: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
