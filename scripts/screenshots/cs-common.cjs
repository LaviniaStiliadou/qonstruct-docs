// Shared helpers for the control structure and configuration screenshots (cs-*.cjs).
const { open, jsConnect, handles } = require('./tut-common.cjs')
const SEARCH = 'input[placeholder^="Search blocks"]'

// Drags a palette entry (found by search text and its visible name) to canvas position (x, y).
async function drop(page, query, name, x, y) {
  const before = new Set(await page.$$eval('.react-flow__node', els => els.map(e => e.getAttribute('data-id'))))
  await page.fill(SEARCH, query)
  await page.waitForTimeout(500)
  const src = page.locator('[draggable="true"]').filter({ hasText: name }).first()
  const b = await src.boundingBox()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(x - 50, y, { steps: 5 })
  await page.mouse.move(x, y, { steps: 5 })
  await page.mouse.up()
  await page.waitForTimeout(700)
  await page.fill(SEARCH, '')
  const ids = await page.$$eval('.react-flow__node', els => els.map(e => e.getAttribute('data-id')))
  const fresh = ids.filter(i => !before.has(i))
  if (fresh.length !== 1) console.log('WARN drop', query, 'new nodes:', fresh.length)
  return fresh[0]
}

async function nodeHandles(page, id) {
  return page.$$eval(`.react-flow__node[data-id="${id}"] .react-flow__handle`, els => els.map(e => e.getAttribute('data-handleid')))
}

module.exports = { open, drop, jsConnect, handles, nodeHandles, SEARCH }

// Opens the modeler with a larger viewport and the side panels collapsed, for wide models.
const { chromium } = require('playwright-core')
const { browserOptions, MODELER } = require('./lib.cjs')
async function openWide(width = 2400, height = 1250) {
  const browser = await chromium.launch({ ...browserOptions, headless: true, args: ['--lang=en-US'] })
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, locale: 'en-US' })
  const page = await ctx.newPage()
  await page.goto(MODELER, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1500)
  return { browser, page }
}
module.exports.openWide = openWide

// Drags a node on the canvas so that its top-left corner lands at (x, y). Only a drag on the
// canvas places a block inside a control structure; a drop from the palette doesn't.
async function dragTo(page, id, x, y) {
  const b = await page.locator(`.react-flow__node[data-id="${id}"]`).boundingBox()
  await page.mouse.move(b.x + 8, b.y + 8)
  await page.mouse.down()
  await page.mouse.move(x + 8, y + 8, { steps: 15 })
  await page.mouse.move(x + 10, y + 10, { steps: 3 })
  await page.mouse.up()
  await page.waitForTimeout(600)
}
module.exports.dragTo = dragTo
