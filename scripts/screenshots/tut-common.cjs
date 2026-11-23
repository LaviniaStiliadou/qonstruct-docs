const { chromium } = require('playwright-core')
const { browserOptions, MODELER } = require('./lib.cjs')
const SEARCH = 'input[placeholder="Search nodes..."]'

async function open(query = '') {
  const browser = await chromium.launch({ ...browserOptions, headless: true, args: ['--lang=en-US'] })
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1000 }, deviceScaleFactor: 1, locale: 'en-US' })
  const page = await ctx.newPage()
  await page.goto(MODELER + query, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1500)
  return { browser, page }
}

async function add(page, query, title, x, y) {
  const before = new Set(await page.$$eval('.react-flow__node', els => els.map(e => e.getAttribute('data-id'))))
  await page.fill(SEARCH, query)
  await page.waitForTimeout(400)
  const src = page.locator(`[draggable="true"][title="${title}"]`).first()
  const b = await src.boundingBox()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(x - 50, y, { steps: 5 })
  await page.mouse.move(x, y, { steps: 5 })
  await page.mouse.up()
  await page.waitForTimeout(600)
  await page.fill(SEARCH, '')
  const ids = await page.$$eval('.react-flow__node', els => els.map(e => e.getAttribute('data-id')))
  const fresh = ids.filter(i => !before.has(i))
  if (fresh.length !== 1) console.log('WARN add', query, 'new nodes:', fresh.length)
  return fresh[0]
}

async function moveNode(page, id, x, y) {
  const n = page.locator(`.react-flow__node[data-id="${id}"]`)
  const b = await n.boundingBox()
  await page.mouse.move(b.x + 20, b.y + 20)
  await page.mouse.down()
  await page.mouse.move(x + 10, y + 10, { steps: 10 })
  await page.mouse.move(x + 20, y + 20, { steps: 5 })
  await page.mouse.up()
  await page.waitForTimeout(400)
}

async function connectHandles(page, srcHandle, tgtHandle) {
  const s = page.locator(`.react-flow__handle[data-handleid="${srcHandle}"]`)
  const t = page.locator(`.react-flow__handle[data-handleid="${tgtHandle}"]`)
  const a = await s.boundingBox(), c = await t.boundingBox()
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move((a.x + c.x) / 2, (a.y + c.y) / 2, { steps: 10 })
  await page.mouse.move(c.x - 2, c.y + c.height / 2, { steps: 10 })
  await page.mouse.move(c.x + 1, c.y + c.height / 2, { steps: 3 })
  await page.waitForTimeout(150)
  await page.mouse.up()
  await page.waitForTimeout(500)
}

async function jsConnect(page, srcH, tgtH) {
  await page.evaluate(([srcH, tgtH]) => {
    const s = document.querySelector(`.react-flow__handle[data-handleid="${srcH}"]`)
    const t = document.querySelector(`.react-flow__handle[data-handleid="${tgtH}"]`)
    if (!s || !t) throw new Error('handle not found ' + srcH + ' / ' + tgtH)
    const a = s.getBoundingClientRect(), c = t.getBoundingClientRect()
    const opt = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: 1, view: window })
    const ax = a.x + a.width / 2, ay = a.y + a.height / 2, cx = c.x + c.width / 2, cy = c.y + c.height / 2
    s.dispatchEvent(new MouseEvent('mousedown', opt(ax, ay)))
    for (let i = 1; i <= 10; i++) document.dispatchEvent(new MouseEvent('mousemove', opt(ax + (cx - ax) * i / 10, ay + (cy - ay) * i / 10)))
    document.dispatchEvent(new MouseEvent('mouseup', opt(cx, cy)))
  }, [srcH, tgtH])
  await page.waitForTimeout(400)
}

async function connect(page, srcPrefix, srcId, tgtPrefix, tgtId) {
  return jsConnect(page, srcPrefix + srcId, tgtPrefix + tgtId)
}

async function handles(page) {
  return page.$$eval('.react-flow__handle', els => els.map(e => e.getAttribute('data-handleid')))
}

module.exports = { jsConnect, open, add, moveNode, connect, connectHandles, handles, SEARCH, MODELER }
