import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, "index.html"),
        admin: resolve(root, "admin.html"),
        kontak: resolve(root, "kontak.html"),
        layanan: resolve(root, "layanan.html"),
        portofolio: resolve(root, "portofolio.html"),
        request: resolve(root, "request.html"),
      },
    },
  },
});
