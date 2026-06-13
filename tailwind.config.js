// tailwind.config.js
module.exports = {
  content: [
    "./frontend/src/**/*.{js,jsx,ts,tsx}",
    "./frontend/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(220, 70%, 55%)",
        secondary: "hsl(210, 40%, 95%)",
        accent: "hsl(14, 80%, 55%)"
      }
    }
  },
  plugins: []
};
