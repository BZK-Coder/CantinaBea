export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { primary: "#ffffff", secondary: "#2F5130", yellow: "#E07B1F", cream: "#F6E8D0", pink: "#D94A7B", ink: "#3B2A1A" },
      fontFamily: { poppins: ["Nunito", "sans-serif"], script: ["Pacifico", "cursive"] },
    },
    screens: { xs: "480px", ss: "620px", sm: "768px", md: "1060px", lg: "1200px", xl: "1700px" },
  },
  plugins: [],
};
