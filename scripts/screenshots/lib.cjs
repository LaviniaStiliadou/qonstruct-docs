// Shared helper for taking modeler screenshots with the installed Microsoft Edge.
// Usage in a script placed in this folder:
//   const { openModeler, shot } = require('./lib.cjs')
//   const { browser, page } = await openModeler('?model=model_b')
//   await shot(page, 'tutorials/first-model-result')                 // full viewport
//   await shot(page, 'features/history-dialog', { locator: page.locator('.ant-modal-content') }) // element only
//   await browser.close()
const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

// Modeler to screenshot. Override with MODELER_URL, e.g. http://localhost:4242 for a local build.
const MODELER = process.env.MODELER_URL || 'https://low-code-modeler.lavinia-stiliadou.workers.dev'
// Uses the installed Microsoft Edge (Playwright finds it on Windows, macOS and Linux).
// Override with BROWSER_CHANNEL=chrome, or BROWSER_PATH=/path/to/browser.
const browserOptions = process.env.BROWSER_PATH
  ? { executablePath: process.env.BROWSER_PATH }
  : { channel: process.env.BROWSER_CHANNEL || 'msedge' }

const OUT = path.resolve(__dirname, '../../site/static/docs/[version]/assets/img')

async function openModeler(query = '', { width = 1920, height = 1000 } = {}) {
  const browser = await chromium.launch({
    ...browserOptions,
    headless: true
  })
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
  await page.goto(MODELER + query, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1500)
  return { browser, page }
}

async function shot(page, name, { locator, clip } = {}) {
  const file = path.join(OUT, `${name}.png`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  if (locator) await locator.screenshot({ path: file })
  else await page.screenshot({ path: file, clip })
  console.log('saved', file)
  return file
}

module.exports = { openModeler, shot, MODELER, OUT, browserOptions }
