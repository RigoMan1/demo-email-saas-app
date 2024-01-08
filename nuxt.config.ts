export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    './modules/sui/module.ts',
    '@nuxtjs/eslint-module',
    '@nuxtjs/tailwindcss',
    '@vee-validate/nuxt',
    '@nuxt/image',
    '@pinia/nuxt',
    'nuxt-headlessui',
  ],
  sui: {
    icons: ['heroicons', 'heroicons-solid'],
  },
  components: {
    dirs: [
      {
        path: '~/components',
        global: true,
        pathPrefix: false,
      },
    ],
  },
  css: ['~/assets/styles/main.css'],
  veeValidate: {
    autoImports: true,
    componentNames: {
      Form: 'VeeForm',
      Field: 'VeeField',
      FieldArray: 'VeeFieldArray',
      ErrorMessage: 'VeeErrorMessage',
    },
  },
  tailwindcss: {
    exposeConfig: true,
    configPath: './tailwind.config.ts',
  },
  build: {
    transpile: ['vue-clerk', '@clerk/clerk-js'],
  },
  runtimeConfig: {
    public: {
      clerkPublishableKey: process.env.CLERK_PUBLISHABLE_KEY,
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
    },
    clerkSecretKey: process.env.CLERK_SECRET_KEY,
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  },
});
