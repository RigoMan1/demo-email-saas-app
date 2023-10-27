import { defineNuxtPlugin } from "#app";
import { createSUI } from "./framework";

export default defineNuxtPlugin((nuxtApp) => {
  const sui = createSUI({}) as any;

  nuxtApp.vueApp.use(sui);

  return {
    provide: {
      sui,
    },
  };
});
