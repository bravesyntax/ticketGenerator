module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}", // Adjust the paths to match your project structure
  ],
  theme: {
    extend: {
      colors: {
        neutral: {
          0: "hsl(0, 0%, 100%)",
          300: "hsl(252, 6%, 83%)",
          500: "hsl(245, 15%, 58%)",
          700: "hsl(245, 19%, 35%)",
          900: "hsl(248, 70%, 10%)",
        },
        orange: {
          500: "hsl(7, 88%, 67%)",
          700: "hsl(7, 71%, 60%)",
        },
      },
      fontWeight: {
        400: 400,
        500: 500,
        700: 700,
        800: 800,
      },
      backgroundImage: {
        "gradient-text":
          "linear-gradient(90deg, hsl(7, 86%, 67%), hsl(0, 0%, 100%))",
      },
    },
  },
  plugins: [],
};
