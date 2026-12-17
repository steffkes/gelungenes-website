// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/plausible"],
  // Domain setzt app/plugins/plausible-domain.client.js aus dem Hostnamen
  plausible: {},
});
