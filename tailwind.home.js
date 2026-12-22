export default {
  content: [
    "./src/Article.jsx",
    "./src/Blog.jsx",
    "./src/ProductInfo.jsx",
    "./src/Benefits.jsx",
    "./src/Carousel.jsx",
    "./src/Home.jsx",
    "./src/CatalogPage.jsx",
    "./src/Reviews.jsx",
    "./src/Shop.jsx",
  ],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter Variable", "sans-serif"] },
      colors: {
        navy: { DEFAULT: "#0A3D52", dark: "#072B3A" },
        coral: { DEFAULT: "#E84C30", hover: "#D13F24" },
        aqua: { DEFAULT: "#5BB5B5", soft: "#EAF5F5" },
        body: "#1E3A46",
        muted: "#5C7480",
      },
    },
  },
};
