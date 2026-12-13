// Control structures: If-Then-Else example, rejected drop into a branch, palette entries.
// Needs a modeler build with the new control structure layout (MODELER_URL).
const { openWide, drop, dragTo, nodeHandles, jsConnect } = require('./cs-common.cjs')
const { shot } = require('./lib.cjs')
const box = (page, id) => page.locator(`.react-flow__node[data-id="${id}"]`).boundingBox()
;(async () => {
  const { browser, page } = await openWide(3000, 1500)
  const ife = await drop(page, 'If-Then', 'If-Then-Else', 1150, 250)
  const b = await drop(page, 'bit', 'bit', 450, 380)
  const q = await drop(page, 'Qubit Circuit', 'Qubit Circuit', 700, 850)
  const bh = (await nodeHandles(page, b))[0], qh = (await nodeHandles(page, q))[0]
  await jsConnect(page, bh, `classicalHandleInputInitialization0${ife}`)
  await jsConnect(page, qh, `quantumHandleInputInitialization0${ife}`)
  // output identifier of the bit and the condition of the If diamond
  await page.locator(`.react-flow__node[data-id="${b}"] input`).first().fill('b')
  await page.locator(`.react-flow__node[data-id="${ife}"] input[placeholder="Enter condition"]`).fill('b == 1')
  const x = await drop(page, 'Pauli-X', 'Pauli-X', 2500, 200)
  await dragTo(page, x, 1500, 520)
  const h = await drop(page, 'Hadamard', 'Hadamard (H)', 2500, 1200)
  await dragTo(page, h, 1500, 1000)
  await jsConnect(page, `quantumHandleSideThen0${ife}`, `quantumHandleGateInput0${x}`)
  await jsConnect(page, `quantumHandleGateOutput0${x}`, `quantumHandleDynamicOutput0${ife}`)
  await jsConnect(page, `quantumHandleSideElse0${ife}`, `quantumHandleGateInput0${h}`)
  await jsConnect(page, `quantumHandleGateOutput0${h}`, `quantumHandleDynamicOutputElse0${ife}`)
  const m = await drop(page, 'Measurement', 'Measurement', 2260, 560)
  const mh = await nodeHandles(page, m)
  console.log('measurement', mh)
  const out = (await nodeHandles(page, ife)).find(hd => hd.startsWith('quantumHandleOutputFinal'))
  const min = mh.find(hd => hd.startsWith('quantum') && /Input/.test(hd))
  if (out && min) await jsConnect(page, out, min)
  await page.mouse.click(1500, 1400) // deselect
  await page.waitForTimeout(500)
  const all = [ife, b, q, m]
  const bs = await Promise.all(all.map(id => box(page, id)))
  const x0 = Math.min(...bs.map(v => v.x)) - 30, y0 = Math.min(...bs.map(v => v.y)) - 30
  const x1 = Math.max(...bs.map(v => v.x + v.width)) + 30, y1 = Math.max(...bs.map(v => v.y + v.height)) + 30
  await shot(page, 'components/control-structure-if-else', { clip: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 } })

  // dropping a block that isn't allowed in a branch is rejected with a message
  await drop(page, 'Prepare State', 'Prepare State', 1300, 800).catch(() => {})
  await page.waitForTimeout(500)
  const msg = page.getByText('cannot be placed inside', { exact: false }).first()
  console.log('message shown:', await msg.count())
  if (await msg.count()) {
    const mb = await msg.boundingBox()
    console.log(JSON.stringify(mb))
    await shot(page, 'components/control-structure-rejected-drop', { clip: { x: mb.x - 60, y: mb.y - 40, width: Math.min(mb.width + 120, 1400), height: mb.height + 80 } })
  }
  await browser.close()
})()
