import type { HTMLAttributes } from 'astro/types'
import { getVersionedDocsPath } from '@libs/path'

// The Bootstrap CSS & JS bundles are copied from the `bootstrap` npm package to `/docs/${docs_version}/dist/` during
// the build (see `copyBootstrap()` in `src/libs/astro.ts`).

export function getVersionedBsCssProps() {
  const bsCssLinkHref = `/dist/css/bootstrap${import.meta.env.PROD ? '.min' : ''}.css`

  const bsCssLinkProps: HTMLAttributes<'link'> = {
    href: getVersionedDocsPath(bsCssLinkHref),
    rel: 'stylesheet'
  }

  return bsCssLinkProps
}

export function getVersionedBsJsProps() {
  const bsJsScriptSrc = `/dist/js/bootstrap.bundle${import.meta.env.PROD ? '.min' : ''}.js`

  const bsJsLinkProps: HTMLAttributes<'script'> = {
    src: getVersionedDocsPath(bsJsScriptSrc)
  }

  return bsJsLinkProps
}
