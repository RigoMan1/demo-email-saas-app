import { clerkPlugin } from 'vue-clerk'

export default defineNuxtPlugin((nuxtApp) => {
  const publishableKey = useRuntimeConfig().public.clerkPublishableKey as string

  nuxtApp.vueApp.use(clerkPlugin, {
    publishableKey,
  })
})
