const fs = require('fs')
const { open, modal, openFile, shot, F } = require('./tx-common.cjs')
const FE = 'features/'
;(async () => {
  let { browser, page } = await open('?model=model_a')
  await openFile(page, 'Open OpenQASM', 'ghz.qasm', 'text/plain', fs.readFileSync(F + 'ghz.qasm'))
  await page.locator('button[title="fit view"]').click(); await page.waitForTimeout(800)
  await shot(page, FE + 'openqasm-file-import-result', { clip: { x: 390, y: 360, width: 1170, height: 380 } })
  await page.getByText('Experience Mode', { exact: true }).first().click(); await page.waitForTimeout(600)
  await page.locator('tr', { hasText: 'QASM Editor' }).getByRole('button').first().click(); await page.waitForTimeout(500)
  await page.getByText('Experience Mode', { exact: true }).first().click(); await page.waitForTimeout(600)
  await page.getByRole('button', { name: 'QASM', exact: true }).click(); await page.waitForTimeout(600)
  const code = 'OPENQASM 3.0;\ninclude "stdgates.inc";\n\nqubit[3] q;\nbit[3] c;\n\nh q[0];\ncx q[0], q[1];\ncx q[1], q[2];\nc = measure q;'
  await page.locator('textarea').last().fill(code); await page.waitForTimeout(600)
  await page.getByRole('button', { name: /Apply to Canvas/ }).click(); await page.waitForTimeout(700)
  await page.locator('button[title="fit view"]').click(); await page.waitForTimeout(5000)
  await shot(page, FE + 'openqasm-apply-to-canvas', { clip: { x: 355, y: 70, width: 1565, height: 930 } })
  await browser.close()
})()
