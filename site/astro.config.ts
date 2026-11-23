import { defineConfig } from 'astro/config'
import astroBrokenLinksChecker from 'astro-broken-links-checker'
import { docs } from './src/libs/astro'
import { getConfig } from './src/libs/config'

const isDev = process.env.NODE_ENV === 'development'

const site = isDev
  ? 'http://localhost:9001'
  : 'https://laviniastiliadou.github.io/qonstruct-docs'

export default defineConfig({
  site,
  base: '/qonstruct-docs/',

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
