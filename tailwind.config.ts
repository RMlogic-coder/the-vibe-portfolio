import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { paper: "#F5EBDD", ink: "#211C19", vermilion: "#F04427" } } },
  plugins: []
};
export default config;
