import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                lilacBg: "#E9E4DC",
                lilacGreen: "#1F3A2E",
                lilacAccent: "#7A7F45",
                lilacPurple: "#CFCBD6",
            },
        },
    },
    plugins: [],
};

export default config;
