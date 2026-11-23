const { openModeler, shot } = require('./lib.cjs')
const modal = p => p.locator('.modal-main').last()
const close = async p => { await p.locator('.modal-main [aria-label=Close]').last().click(); await p.waitForTimeout(500) }
;(async () => {
  const { browser, page } = await openModeler('?model=model_b')
  // AI algorithm detection
  await page.locator('button[title^="Detects from a natural"]').click(); await page.waitForTimeout(800)
  await shot(page, 'features/ai-based-algorithm-selection-step1', { locator: modal(page) })
  await page.getByRole('button', { name: 'Next' }).click(); await page.waitForTimeout(600)
  await page.locator('.modal-main textarea').fill('I want to find the shortest route that visits a set of delivery locations in a city exactly once.')
  await shot(page, 'features/ai-based-algorithm-selection-step2', { locator: modal(page) })
  await close(page)
  // Model generation
  await page.locator('button[title^="Generates from a natural"]').click(); await page.waitForTimeout(800)
  await page.locator('.modal-main textarea').fill('Create a circuit that prepares a Bell state on two qubits and measures both qubits.')
  await shot(page, 'features/ai-model-generation-prompt', { locator: modal(page) })
  await close(page)
  // Shortcuts
  await page.locator('[aria-label="Open shortcut help"]').click(); await page.waitForTimeout(800)
  await shot(page, 'components/shortcuts-dialog', { locator: modal(page) })
  await close(page)
  // Test flows
  await page.locator('button[title="Generate Test Flows"]').click(); await page.waitForTimeout(1000)
  await page.screenshot({ path: 'feat-testflows-full.png' })
  await shot(page, 'features/test-flows-dialog', { locator: modal(page) })
  await close(page)
  // Pattern dialogs
  await page.locator('button[title="Open Diagram"]').click(); await page.waitForTimeout(500)
  await page.getByText('Open Pattern Solution').click(); await page.waitForTimeout(3000)
  await page.screenshot({ path: 'feat-pattern-open.png' })
  await close(page)
  await page.locator('button[title="Upload to GitHub"]').click(); await page.waitForTimeout(500)
  await page.getByText('Upload Pattern Solution').click(); await page.waitForTimeout(3000)
  await page.screenshot({ path: 'feat-pattern-upload.png' })
  await close(page)
  await browser.close()
})()
