import { defineConfig } from "vite";
export default defineConfig({
  appType: "mpa",
  server: {
    host: "127.0.0.1",
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/storage/**",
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
    rollupOptions: { input: ["index.html", "katalog/index.html"] },
  },
});
