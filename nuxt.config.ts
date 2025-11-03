// https://nuxt.com/docs/api/configuration/nuxt-config
// export default defineNuxtConfig({
//   compatibilityDate: "2025-07-15",
//   devtools: { enabled: true },
//   modules: ["@nuxtjs/tailwindcss"],
//   css: ["./app/shared/styles/main.css", "./app/shared/styles/font.css"],
// });

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  alias: {
    "@": "/app",
    "@shared": "/app/shared",
  },
  devtools: { enabled: true },
  css: ["./app/shared/styles/main.css", "./app/shared/styles/font.css"],
  vite: {
    plugins: [tailwindcss()],
  },
});
