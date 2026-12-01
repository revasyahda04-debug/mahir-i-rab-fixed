import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { fontFamily: { arabic: ["Amiri", "serif"] } } },
  plugins: []
};
export default config;
