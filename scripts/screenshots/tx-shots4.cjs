const fs = require('fs')
const { open, modal, openFile, shot, F } = require('./tx-common.cjs')
const D = 'transformation-execution/'
;(async () => {
  let { browser, page } = await open('?model=model_a')
  const json = fs.readFileSync(F + 'hypotenuse.json')
  await openFile(page, 'Open Diagram', 'hypotenuse.json', 'application/json', json)
  await page.locator('.react-flow__node[data-id="hypotenuse"]').click({ position: { x: 40, y: 15 } }); await page.waitForTimeout(800)
  await shot(page, D + 'python-implementation-panel', { clip: { x: 1594, y: 420, width: 306, height: 560 } })
  await page.keyboard.press('Escape'); await page.waitForTimeout(500)
  for (const [t, first, n] of [['Open Diagram', 'Open Pattern Solution', 'menu-open-diagram'], ['Save Diagram', 'Save as SVG', 'menu-save-diagram'], ['Upload to GitHub', 'Upload Pattern Solution', 'menu-upload-github']]) {
    await page.locator(`button[title="${t}"]`).click(); await page.waitForTimeout(500)
    const b = await page.locator(`button[title="${t}"]`).boundingBox()
    const m = await page.getByText(first, { exact: true }).boundingBox()
    const x = Math.min(b.x, m.x) - 30
    await shot(page, D + n, { clip: { x, y: 0, width: Math.max(b.x + b.width, m.x + m.width) - x + 60, height: m.y + m.height + 60 } })
    await page.keyboard.press("Escape"); await page.waitForTimeout(600)
  }
  console.log(await page.locator('#optimizeWidth').count())
  await page.locator('#optimizeWidth').check(); await page.locator('#optimizeDepth').check(); await page.waitForTimeout(300)
  await page.locator('#width').fill('5'); await page.locator('#depth').fill('20'); await page.waitForTimeout(300)
  await page.screenshot({ path: 'tx-c-meta.png' })
  await page.locator('button[title="Execute the transformed models"]').click(); await page.waitForTimeout(3000)
  await page.screenshot({ path: 'tx-c-history.png' })
  await shot(page, D + 'history-dialog', { locator: modal(page) })
  await page.getByText('Execution', { exact: true }).click(); await page.waitForTimeout(500)
  await shot(page, D + 'history-execution-tab', { locator: modal(page) })
  await browser.close()
})()
