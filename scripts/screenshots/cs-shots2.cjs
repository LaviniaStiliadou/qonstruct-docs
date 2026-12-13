// Control structures: Repeat example, Then/Else separation message, palette entries.
const { openWide, drop, dragTo, nodeHandles, jsConnect } = require('./cs-common.cjs')
const { shot } = require('./lib.cjs')
const box = (page, id) => page.locator(`.react-flow__node[data-id="${id}"]`).boundingBox()
async function clipAround(page, ids, pad = 30) {
  const bs = await Promise.all(ids.map(id => box(page, id)))
  const x0 = Math.min(...bs.map(v => v.x)) - pad, y0 = Math.min(...bs.map(v => v.y)) - pad
  const x1 = Math.max(...bs.map(v => v.x + v.width)) + pad, y1 = Math.max(...bs.map(v => v.y + v.height)) + pad
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 }
}
;(async () => {
  // Repeat
  {
    const { browser, page } = await openWide(3400, 1750)
    const r = await drop(page, 'Repeat', 'Repeat', 1000, 300)
    console.log('repeat', JSON.stringify(await box(page, r)), await nodeHandles(page, r))
    const n = await drop(page, 'Number', 'Number', 380, 250)
    const q = await drop(page, 'Qubit Circuit', 'Qubit Circuit', 700, 900)
    console.log('n', await nodeHandles(page, n))
    await jsConnect(page, (await nodeHandles(page, n))[0], `classicalHandleInputInitialization${r}-0`)
    await jsConnect(page, (await nodeHandles(page, q))[0], `quantumHandleInputInitialization${r}-0`)
    await page.locator(`.react-flow__node[data-id="${r}"] input[placeholder="Enter condition"]`).fill('3')
    const rb = await box(page, r)
    const h = await drop(page, 'Hadamard', 'Hadamard (H)', 2750, 120)
    await dragTo(page, h, rb.x + rb.width / 2 - 55, rb.y + rb.height / 2 - 20)
    console.log('repeat handles', await nodeHandles(page, r))
    await jsConnect(page, `quantumHandleOutputInitialization${r}-0`, `quantumHandleGateInput0${h}`)
    await jsConnect(page, `quantumHandleGateOutput0${h}`, `quantumHandleInputDynamic${r}-0`)
    const rb2 = await box(page, r)
    const m = await drop(page, 'Measurement', 'Measurement', rb2.x + rb2.width + 40, rb2.y + 250)
    const min = (await nodeHandles(page, m)).find(hd => hd.startsWith('quantumHandleMeasurementInput'))
    const out = (await nodeHandles(page, r)).find(hd => hd.startsWith(`quantumHandleOutputDynamic`))
    if (out && min) await jsConnect(page, out, min)
    await page.mouse.click(600, 1700); await page.waitForTimeout(500)
    for (const id of [r, n, q, m]) console.log('box', JSON.stringify(await box(page, id)))
    if (process.env.DEBUG_SHOT) await page.screenshot({ path: process.env.DEBUG_SHOT })
    await shot(page, 'components/control-structure-repeat', { clip: await clipAround(page, [r, n, q, m], 12) })
    await browser.close()
  }
  if (process.env.ONLY_REPEAT) return
  // Then and Else are separate: connecting a Then block to the Else lane is rejected
  {
    const { browser, page } = await openWide(3000, 1500)
    const ife = await drop(page, 'If-Then', 'If-Then-Else', 1150, 250)
    const q = await drop(page, 'Qubit Circuit', 'Qubit Circuit', 700, 850)
    await jsConnect(page, (await nodeHandles(page, q))[0], `quantumHandleInputInitialization0${ife}`)
    const x = await drop(page, 'Pauli-X', 'Pauli-X', 2500, 200)
    await dragTo(page, x, 1500, 520)
    await jsConnect(page, `quantumHandleGateOutput0${x}`, `quantumHandleDynamicOutputElse0${ife}`)
    const msg = page.getByText('belongs to the', { exact: false }).first()
    console.log('area message', await msg.count(), await msg.textContent().catch(() => ''))
    if (await msg.count()) {
      const mb = await msg.boundingBox()
      await shot(page, 'components/control-structure-area-message', { clip: { x: mb.x - 60, y: mb.y - 40, width: mb.width + 120, height: mb.height + 80 } })
    }
    await browser.close()
  }
  // palette entries
  {
    const { browser, page } = await openWide(1920, 1000)
    await page.getByText('Control Structure Elements', { exact: true }).click()
    await page.waitForTimeout(600)
    const head = await page.getByText('Control Structure Elements', { exact: true }).boundingBox()
    const items = page.locator('[draggable="true"]')
    const last = await items.last().boundingBox()
    await shot(page, 'components/palette-control-structures', { clip: { x: 5, y: head.y - 12, width: 340, height: last.y + last.height - head.y + 24 } })
    await browser.close()
  }
})()
