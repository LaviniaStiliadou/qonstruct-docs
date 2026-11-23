const fs = require('fs')
const { open, modal, openFile, shot, F } = require('./tx-common.cjs')
const D = 'transformation-execution/'
;(async () => {
  let { browser, page } = await open('?model=model_a')
  const json = fs.readFileSync(F + 'hypotenuse.json')
  await openFile(page, 'Open Diagram', 'hypotenuse.json', 'application/json', json)
  await shot(page, D + 'python-model-canvas', { clip: { x: 460, y: 210, width: 1000, height: 640 } })
  await page.locator('.react-flow__node[data-id="hypotenuse"]').click({ position: { x: 40, y: 15 } }); await page.waitForTimeout(800)
  await shot(page, D + 'python-implementation-panel', { clip: { x: 1585, y: 420, width: 318, height: 560 } })
  await browser.close();
  ({ browser, page } = await open('?model=model_b'))
  await page.locator('button[title^="Transformation of the model"]').click(); await page.waitForTimeout(2500)
  await shot(page, D + 'validation-warnings', { locator: modal(page) })
  await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(800)
  await shot(page, D + 'send-request-qasm', { locator: modal(page) })
  await page.getByRole('button', { name: 'Cancel' }).click(); await page.waitForTimeout(500)
  // menus
  for (const [t, n] of [['Open Diagram', 'menu-open-diagram'], ['Save Diagram', 'menu-save-diagram'], ['Upload to GitHub', 'menu-upload-github']]) {
    await page.locator(`button[title="${t}"]`).click(); await page.waitForTimeout(500)
    const b = await page.locator(`button[title="${t}"]`).boundingBox()
    await shot(page, D + n, { clip: { x: b.x - 10, y: 0, width: 300, height: 230 } })
    await page.keyboard.press('Escape'); await page.mouse.click(1000, 600); await page.waitForTimeout(400)
  }
  // model information optimization
  await page.locator('#optimizeWidth').check(); await page.locator('#optimizeDepth').check(); await page.waitForTimeout(300)
  await page.locator('#width').fill('5'); await page.locator('#depth').fill('20'); await page.waitForTimeout(300)
  await page.screenshot({ path: 'tx-c-meta.png' })
  // history
  await page.locator('button[title="Execute the transformed models"]').click(); await page.waitForTimeout(3000)
  await page.screenshot({ path: 'tx-c-history.png' })
  await shot(page, D + 'history-dialog', { locator: modal(page) })
  await page.getByText('Execution', { exact: true }).click(); await page.waitForTimeout(500)
  await shot(page, D + 'history-execution-tab', { locator: modal(page) })
  await browser.close()
})()
