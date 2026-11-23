const fs = require('fs')
const { open, modal, openFile, shot, F } = require('./tx-common.cjs')
const D = 'transformation-execution/'
;(async () => {
  let { browser, page } = await open('?model=model_a')
  const json = fs.readFileSync(F + 'hypotenuse.json')
  await openFile(page, 'Open Diagram', 'hypotenuse.json', 'application/json', json)
  await shot(page, D + 'python-model-canvas', { clip: { x: 460, y: 210, width: 1000, height: 660 } })
  await page.locator('.react-flow__node[data-id="hypotenuse"]').click({ position: { x: 40, y: 15 } }); await page.waitForTimeout(800)
  await page.screenshot({ path: 'tx-b-panel.png' })
  // invalid variant
  const bad = JSON.parse(json)
  bad.nodes[2].data.requirements = 'numpy=1.26\nscipy>=1.11'
  bad.edges = bad.edges.slice(0, 1)
  bad.nodes[2].data.inputs = bad.nodes[2].data.inputs.slice(0, 1)
  await openFile(page, 'Open Diagram', 'bad.json', 'application/json', Buffer.from(JSON.stringify(bad)))
  await page.locator('button[title^="Transformation of the model"]').click(); await page.waitForTimeout(2500)
  await shot(page, D + 'validation-errors', { locator: modal(page) })
  await browser.close()
})()
