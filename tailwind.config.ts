import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBlue: "#0C1A35",
        grayLoad: "#D9D9D9",
      },
      borderImage: {
        "gradient-active-tab":
          "linear-gradient(99.47deg, rgba(255, 255, 255, 0.2) 10.17%, rgba(255, 255, 255, 0) 40.66%, #C9D15E 67.15%)",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".gradient-active-tab": {
          border: "1px solid",
          "border-image-source":
            "linear-gradient(99.47deg, rgba(255, 255, 255, 0.2) 10.17%, rgba(255, 255, 255, 0) 40.66%, #C9D15E 67.15%)",
          "border-image-slice": "1",
        },
      });
    },
  ],
};
export default config;
