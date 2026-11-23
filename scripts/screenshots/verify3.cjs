const { chromium } = require('playwright-core')
const { browserOptions } = require('./lib.cjs')
;(async () => {
  const b = await chromium.launch({ ...browserOptions })
  const p = await b.newPage({ viewport: { width: 1400, height: 1000 } })
  let bad = 0
  p.on('response', r => { if (r.status() >= 400) { bad++; console.log('bad', r.status(), r.url()) } })
  for (const path of ['tutorials/your-first-quantum-model','tutorials/hybrid-workflows-with-python','transformation-execution/python-implementations','features/openqasm-import-and-export','features/math-mode','help/faq']) {
    await p.goto(`http://localhost:9012/qonstruct-docs/docs/1.0/${path}/`, { waitUntil: 'networkidle' })
  }
  await p.goto('http://localhost:9012/qonstruct-docs/docs/1.0/tutorials/your-first-quantum-model/', { waitUntil: 'networkidle' })
  await p.locator('img[alt]').nth(2).scrollIntoViewIfNeeded()
  await p.screenshot({ path: 'v-tutorial-img.png' })
  console.log('bad responses', bad)
  await b.close()
})()
