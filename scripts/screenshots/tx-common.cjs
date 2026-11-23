const { chromium } = require('playwright-core')
const { MODELER, shot, browserOptions } = require('./lib.cjs')
const F = require('path').join(__dirname, 'fixtures') + '/'
async function open(query = '') {
  const browser = await chromium.launch({ ...browserOptions, headless: true, args: ['--lang=en-US'] })
  const page = await browser.newPage({ viewport: { width: 1920, height: 1000 }, deviceScaleFactor: 1, locale: 'en-US' })
  await page.goto(MODELER + query, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1500)
  page.on('dialog', d => { console.log('DIALOG', d.message()); d.dismiss() })
  return { browser, page }
}
const modal = p => p.locator('.modal-main').last()
async function openFile(page, menuItem, name, mimeType, buffer) {
  await page.locator('button[title="Open Diagram"]').click(); await page.waitForTimeout(400)
  const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.getByText(menuItem, { exact: true }).last().click()])
  await fc.setFiles({ name, mimeType, buffer })
  await page.waitForTimeout(1500)
}
module.exports = { open, modal, openFile, shot, F }
