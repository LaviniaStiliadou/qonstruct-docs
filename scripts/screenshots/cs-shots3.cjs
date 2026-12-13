// Toolbar with the Test Flows button and the tabs of the Configuration dialog.
// Start the modeler with VITE_ENABLE_NODE_TESTING=true so that the button is shown.
const { openWide } = require('./cs-common.cjs')
const { shot } = require('./lib.cjs')
;(async () => {
  const { browser, page } = await openWide(1920, 1000)
  const btn = page.locator('button[title="Generate Test Flows"]')
  const b = await btn.boundingBox()
  await shot(page, 'features/test-flows-button', { clip: { x: 0, y: 0, width: b.x + b.width + 335, height: b.y + b.height + 12 } })
  // Configuration dialog
  await page.locator('button[title="Configuration"]').click(); await page.waitForTimeout(800)
  const tabs = { General: 'general', Execution: 'execution' }
  for (const [label, key] of Object.entries(tabs)) {
    await page.getByRole('tab', { name: label, exact: true }).click(); await page.waitForTimeout(400)
    const modal = page.locator('.modal-main:visible').filter({ hasText: 'Knowledge Bases' }).first()
    await shot(page, `components/configuration-${key}`, { locator: modal })
  }
  // info button tooltip on the General tab
  await page.getByRole('tab', { name: 'General', exact: true }).click(); await page.waitForTimeout(300)
  await page.locator('[role="img"][aria-label^="Explorer"]').hover(); await page.waitForTimeout(400)
  const modal = page.locator('.modal-main:visible').filter({ hasText: 'Knowledge Bases' }).first()
  await shot(page, 'components/configuration-info', { locator: modal })
  await browser.close()
})()
