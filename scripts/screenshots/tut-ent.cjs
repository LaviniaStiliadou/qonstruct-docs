const { shot } = require('./lib.cjs')
const { open, add, moveNode, connect, SEARCH } = require('./tut-common.cjs')
const QUBIT = 'Represents a single qubit used in the circuit.'
const MEAS = 'Measures a quantum state and returns its classical information and collapsed quantum state.'

async function toggleExp(page, row) {
  await page.getByText('Experience Mode', { exact: true }).click()
  await page.waitForTimeout(500)
  await page.locator('tr', { hasText: row }).locator('button').first().click()
  await page.waitForTimeout(500)
  await page.getByText('Experience Mode', { exact: true }).click()
  await page.waitForTimeout(500)
}

;(async () => {
  // 1) Bell state built from the palette
  {
    const { browser, page } = await open('?model=model_a')
    const q0 = await add(page, 'Qubit', QUBIT, 500, 400)
    await moveNode(page, q0, 420, 330)
    const q1 = await add(page, 'Qubit', QUBIT, 440, 560)
    const h = await add(page, 'Hadamard', 'Creates superposition.', 600, 330)
    const cx = await add(page, 'CNOT', 'Controlled NOT.', 780, 330)
    const mg = await add(page, 'Merger', 'Merges qubits.', 960, 360)
    const m = await add(page, 'Measurement', MEAS, 1160, 280)
    await connect(page, 'quantumHandleGateOutput0', q0, 'quantumHandleGateInput0', h)
    await connect(page, 'quantumHandleGateOutput0', h, 'quantumHandleGateInput0', cx)
    await connect(page, 'quantumHandleGateOutput0', q1, 'quantumHandleGateInput1', cx)
    await connect(page, 'quantumHandleGateOutput0', cx, 'quantumHandleMergerInput0', mg)
    await connect(page, 'quantumHandleGateOutput1', cx, 'quantumHandleMergerInput1', mg)
    await connect(page, 'quantumHandleMergerOutput0', mg, 'quantumHandleMeasurementInput0', m)
    console.log('bell edges', await page.$$eval('.react-flow__edge', e => e.length))
    await page.mouse.click(700, 900)
    await page.waitForTimeout(500)
    await page.screenshot({ path: 'tut-ent-bell-full.png' })
    await shot(page, 'tutorials/entanglement-bell-circuit', { clip: { x: 380, y: 250, width: 1110, height: 470 } })
    await browser.close()
  }
  // 2) Math Mode circuit editor on an empty canvas
  {
    const { browser, page } = await open('?model=model_a')
    await toggleExp(page, 'Math Mode')
    await page.getByText(/Math Mode ⟩/).first().click()
    await page.waitForTimeout(1500)
    const addSel = page.locator('select', { has: page.locator('option[value="h"]') }).last()
    await addSel.selectOption('h')
    await page.getByRole('button', { name: '+ Add' }).click()
    await page.waitForTimeout(400)
    await addSel.selectOption({ label: 'CNOT · 4×4' })
    await page.getByRole('button', { name: '+ Add' }).click()
    await page.waitForTimeout(1000)
    await shot(page, 'tutorials/entanglement-math-mode', { clip: { x: 1440, y: 70, width: 480, height: 740 } })
    await page.getByRole('button', { name: /Create on canvas/ }).click()
    await page.waitForTimeout(3000)
    await page.screenshot({ path: 'tut-ent-created.png' })
    // collapse the recognized Bell group
    const collapse = page.locator('[title^="Collapse to the compact low-code model"]').first()
    console.log('collapse buttons', await page.locator('[title^="Collapse"]').count())
    await page.getByText(/^Properties$/).first().click().catch(() => {})
    await page.waitForTimeout(500)
    await page.screenshot({ path: 'tut-ent-created2.png' })
    if (await collapse.count()) {
      page.once('dialog', d => d.accept())
      await collapse.click()
      await page.waitForTimeout(1500)
      await page.screenshot({ path: 'tut-ent-collapsed.png' })
    }
    await browser.close()
  }
  // 3) GHZ example
  {
    const { browser, page } = await open('?model=model_f')
    await shot(page, 'tutorials/entanglement-ghz', { clip: { x: 380, y: 320, width: 1150, height: 440 } })
    await browser.close()
  }
})()
