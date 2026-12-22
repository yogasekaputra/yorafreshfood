import react from "@vitejs/plugin-react";
export default {
  plugins: [react()],
  appType: "custom",
  server: {
    fs: {
      deny: [
        "**/.env*",
        "**/*.{crt,pem,key}",
        "**/.cms-dist/**",
        "**/cms-admin/**",
        "**/.git/**",
        "**/storage/**",
        "**/server/**",
        "**/scripts/**",
        "**/master.json",
        "**/assets/**",
        "**/docs/**",
      ],
    },
  },
  build: {
    copyPublicDir: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: ["index.html", "katalog/index.html", "blog/index.html"],
    },
  },
};
