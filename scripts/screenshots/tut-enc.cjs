const { shot } = require('./lib.cjs')
const { open, add, moveNode, connect, handles, SEARCH } = require('./tut-common.cjs')
const MEAS = 'Measures a quantum state and returns its classical information and collapsed quantum state.'
async function toggleExp(page, row) {
  await page.getByText('Experience Mode', { exact: true }).click(); await page.waitForTimeout(500)
  await page.locator('tr', { hasText: row }).locator('button').first().click(); await page.waitForTimeout(500)
  await page.getByText('Experience Mode', { exact: true }).click(); await page.waitForTimeout(500)
}
;(async () => {
  {
    const { browser, page } = await open('?model=model_a')
    const n = await add(page, 'Number', 'Integer value (whole number) or floating-point number (decimal).', 500, 400)
    await moveNode(page, n, 400, 330)
    const b = await add(page, 'Basis Encoding', 'Encodes classical bits into computational basis quantum states.', 880, 330)
    const m = await add(page, 'Measurement', MEAS, 1250, 330)
    console.log((await handles(page)).join('\n'))
    await page.locator(`.react-flow__node[data-id="${n}"] input`).first().fill('5')
    await connect(page, 'classicalHandleDataTypeOutput0', n, 'classicalHandleStatePreparationInput0', b)
    const hs = await handles(page)
    const bOut = hs.find(x => x.includes(b) && /Output/i.test(x))
    const mIn = hs.find(x => x.includes(m) && /Input/i.test(x))
    const { jsConnect } = require('./tut-common.cjs')
    await jsConnect(page, bOut, mIn)
    await page.locator(`.react-flow__node[data-id="${m}"] input[placeholder="e.g. 1,2,3"]`).fill('0,1,2')
    console.log('edges', await page.$$eval('.react-flow__edge', e => e.length))
    await page.mouse.click(700, 950); await page.waitForTimeout(500)
    await page.locator('.react-flow__controls-fitview').click(); await page.waitForTimeout(800)
    await page.screenshot({ path: 'tut-enc-basis-full.png' })
    await shot(page, 'tutorials/encoding-basis', { clip: { x: 395, y: 315, width: 1135, height: 445 } })
    // expand to circuit
    await page.locator(`.react-flow__node[data-id="${b}"]`).getByText(/Circuit/).first().click()
    await page.waitForTimeout(1500)
    await page.mouse.click(700, 950); await page.waitForTimeout(500)
    await page.locator('.react-flow__controls-fitview').click(); await page.waitForTimeout(800)
    await page.screenshot({ path: 'tut-enc-basis-circuit-full.png' })
    await shot(page, 'tutorials/encoding-basis-circuit', { clip: { x: 395, y: 340, width: 1135, height: 400 } })
    await browser.close()
  }
  {
    const { browser, page } = await open('?model=model_i')
    await page.screenshot({ path: 'tut-enc-angle-full.png' })
    await shot(page, 'tutorials/encoding-angle', { clip: { x: 390, y: 330, width: 1140, height: 420 } })
    await browser.close()
  }
  {
    const { browser, page } = await open('?model=model_j')
    await shot(page, 'tutorials/encoding-amplitude', { clip: { x: 390, y: 340, width: 1140, height: 400 } })
    await browser.close()
  }
  {
    const { browser, page } = await open('?model=model_k')
    await toggleExp(page, 'Compact Visualization')
    await page.fill(SEARCH, 'Encode')
    await page.waitForTimeout(600)
    const tiles = await page.$$eval('[draggable="true"]', els => els.map(e => e.getAttribute('title')))
    console.log('compact search Encode:', tiles)
    await page.fill(SEARCH, '')
    await page.screenshot({ path: 'tut-enc-ev-full.png' })
    await shot(page, 'tutorials/encoding-encode-value', { clip: { x: 390, y: 340, width: 1140, height: 400 } })
    await browser.close()
  }
})()
