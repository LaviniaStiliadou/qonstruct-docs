const { chromium } = require('playwright-core')
const { browserOptions } = require('./lib.cjs')
;(async () => {
  const b = await chromium.launch({ ...browserOptions })
  const p = await b.newPage({ viewport: { width: 1400, height: 1000 } })
  for (let i = 0; i < 30; i++) { try { await p.goto('http://localhost:9012/qonstruct-docs/docs/1.0/tutorials/your-first-quantum-model/'); break } catch { await p.waitForTimeout(1000) } }
  await p.waitForTimeout(1000)
  await p.screenshot({ path: 'v-tutorial.png' })
  await p.fill('#qonstruct-search', 'openqasm import')
  await p.waitForTimeout(1500)
  await p.screenshot({ path: 'v-search.png', clip: { x: 0, y: 0, width: 1400, height: 600 } })
  await b.close()
})()
