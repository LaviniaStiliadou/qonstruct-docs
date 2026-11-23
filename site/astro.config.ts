import { defineConfig } from 'astro/config'
import astroBrokenLinksChecker from 'astro-broken-links-checker'
import { docs } from './src/libs/astro'
import { getConfig } from './src/libs/config'
import { basePath } from './src/libs/path'

const isDev = process.env.NODE_ENV === 'development'

const site = isDev ? 'http://localhost:9001' : new URL(getConfig().baseURL).origin

export default defineConfig({
  site,
  base: basePath,

  build: {
    assets: `docs/${getConfig().docs_version}/assets`
  },

  integrations: [
    docs(),
    astroBrokenLinksChecker({
      checkExternalLinks: false,
      cacheExternalLinks: false,
      throwError: false,
      linkCheckerDir: '.link-checker'
    })
  ],

  markdown: {
    smartypants: false,
    syntaxHighlight: 'prism'
  }
})
