const { openModeler, shot } = require('./lib.cjs')
const modal = p => p.locator('.modal-main').last()
;(async () => {
  const { browser, page } = await openModeler('?model=model_b')
  // context menu on node
  await page.mouse.click(1150, 346, { button: 'right' }); await page.waitForTimeout(700)
  await page.screenshot({ path: 'feat-ctx-full.png' })
  await page.keyboard.press('Escape'); await page.mouse.click(800, 800); await page.waitForTimeout(400)
  // context menu on edge
  await page.mouse.click(757, 450, { button: 'right' }); await page.waitForTimeout(700)
  await page.screenshot({ path: 'feat-ctx-edge-full.png' })
  await page.mouse.click(800, 800); await page.waitForTimeout(400)
  // test flows run
  await page.locator('button[title="Generate Test Flows"]').click(); await page.waitForTimeout(1000)
  await page.getByRole('button', { name: 'Generate Test Models' }).click(); await page.waitForTimeout(1500)
  const run = page.getByRole('button', { name: /^Run Tests/ })
  await run.click(); await page.waitForTimeout(8000)
  await page.screenshot({ path: 'feat-testflows-run.png' })
  await page.locator('.modal-main [aria-label=Close]').last().click(); await page.waitForTimeout(500)
  // experience mode panel
  await page.getByText('Experience Mode', { exact: true }).first().click(); await page.waitForTimeout(800)
  await page.screenshot({ path: 'feat-exp-full.png' })
  await browser.close()
})()
