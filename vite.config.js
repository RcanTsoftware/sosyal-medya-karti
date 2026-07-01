import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import adapter from "@sveltejs/adapter-static";
import tailwindcss from "@tailwindcss/vite"; // Yeni eklenen çizgi

export default defineConfig({
  plugins: [
    tailwindcss(), // Tailwind'i Vite eklentisi olarak en başa yerleştiriyoruz
    sveltekit({
      adapter: adapter({
        pages: "build",
        assets: "build",
        fallback: "404.html",
        precompress: false,
        strict: true,
      }),
    }),
  ],
});
