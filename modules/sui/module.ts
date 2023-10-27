import { defineNuxtModule, addPlugin, createResolver, addComponentsDir, installModule } from '@nuxt/kit'
import { generateGridSafelist } from './safelist'


// Module options TypeScript interface definition
export interface ModuleOptions {
  icons?: string[] | boolean
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@rigo/sui',
    configKey: 'sui'
  },
  // Default configuration options of the Nuxt module
  defaults: {
    icons: false
  },
  async setup(options, nuxt) {
    const resolver = createResolver(import.meta.url)
    const componentPath = './runtime/components';

    nuxt.options.css.push(resolver.resolve('./runtime/styles/main.css'))

    // Tailwind Module Config
    nuxt.hook('tailwindcss:config', (tailwindConfig) => {
      if (options.icons !== false) {
        const { iconsPlugin, getIconCollections } = require('@egoist/tailwindcss-icons')
        tailwindConfig.plugins?.push(iconsPlugin({ collections: getIconCollections(options.icons as any[]) }))
      }

      tailwindConfig.safelist = tailwindConfig.safelist || []
      tailwindConfig.safelist.push(...generateGridSafelist())
    })

    // Modules
    await installModule('@nuxtjs/tailwindcss', {
      exposeConfig: true,
      config: {
        plugins: [],
        content: {
          files: [
            resolver.resolve('./runtime', 'components/**/*.{vue,mjs,ts,tsx}'),
            resolver.resolve('./runtime', '*.{mjs,js,ts,tsx}')
          ],
        }
      }
    })

    addComponentsDir({
      path: resolver.resolve(`${componentPath}`),
      global: true,
      extensions: ['.vue', '.tsx'],
      pathPrefix: false,
    })

    // Do not add the extension since the `.ts` will be transpiled to `.mjs` after `npm run prepack`
    addPlugin(resolver.resolve('./runtime/plugin'))
  }
})