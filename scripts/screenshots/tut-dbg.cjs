const { open, add, moveNode, SEARCH } = require('./tut-common.cjs')
async function jsConnect(page, srcH, tgtH) {
  return page.evaluate(([srcH, tgtH]) => {
    const s = document.querySelector(`.react-flow__handle[data-handleid="${srcH}"]`)
    const t = document.querySelector(`.react-flow__handle[data-handleid="${tgtH}"]`)
    const a = s.getBoundingClientRect(), c = t.getBoundingClientRect()
    const opt = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: 1, view: window })
    s.dispatchEvent(new MouseEvent('mousedown', opt(a.x + 7, a.y + 7)))
    for (let i = 1; i <= 10; i++) {
      const x = a.x + 7 + (c.x + 7 - a.x - 7) * i / 10, y = a.y + 7 + (c.y + 7 - a.y - 7) * i / 10
      document.dispatchEvent(new MouseEvent('mousemove', opt(x, y)))
    }
    document.dispatchEvent(new MouseEvent('mouseup', opt(c.x + 7, c.y + 7)))
    return true
  }, [srcH, tgtH])
}
;(async () => {
  const { browser, page } = await open('?model=model_a')
  const q = await add(page, 'Qubit', 'Represents a single qubit used in the circuit.', 500, 400)
  await moveNode(page, q, 480, 420)
  const h = await add(page, 'Hadamard', 'Creates superposition.', 700, 420)
  const m = await add(page, 'Measurement', 'Measures a quantum state and returns its classical information and collapsed quantum state.', 900, 300)
  await jsConnect(page, 'quantumHandleGateOutput0'+q, 'quantumHandleGateInput0'+h)
  await page.waitForTimeout(300)
  await jsConnect(page, 'quantumHandleGateOutput0'+h, 'quantumHandleMeasurementInput0'+m)
  await page.waitForTimeout(500)
  console.log('edges', await page.$$eval('.react-flow__edge', e => e.length))
  await browser.close()
})()
