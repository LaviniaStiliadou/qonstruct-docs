const fs = require('fs')
const { open, modal, openFile, shot, F } = require('./tx-common.cjs')
;(async () => {
  let { browser, page } = await open('?model=model_b')
  await page.locator('#optimizeWidth').check(); await page.locator('#optimizeDepth').check(); await page.waitForTimeout(300)
  await page.locator('#width').fill('5'); await page.locator('#depth').fill('20'); await page.waitForTimeout(300)
  const h = await page.getByText('Optimization', { exact: true }).boundingBox()
  await shot(page, 'transformation-execution/model-information-optimization', { clip: { x: 1590, y: h.y - 15, width: 310, height: 250 } })
  // OpenQASM file import
  await openFile(page, 'Open OpenQASM', 'ghz.qasm', 'text/plain', fs.readFileSync(F + 'ghz.qasm'))
  await page.screenshot({ path: 'tx-d-import.png' })
  console.log(await page.$$eval('.react-flow__node', els => els.map(e => e.className.split(' ')[1])))
  // Experience mode panel
  await page.getByText('Experience Mode', { exact: true }).first().click(); await page.waitForTimeout(800)
  await page.screenshot({ path: 'tx-d-exp.png' })
  await browser.close()
})()
