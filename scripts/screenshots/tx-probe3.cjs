const { openModeler, shot } = require('./lib.cjs')
const { add, handles, SEARCH } = require('./tut-common.cjs')
;(async () => {
  const { browser, page } = await openModeler('?model=model_a')
  const op = await add(page, 'Custom', 'Encapsulates a reusable classical computation defined by the user.', 1250, 500)
  const rc = async (label) => { await page.locator(`.react-flow__node[data-id="${op}"]`).click({ button: 'right', position: {x: 30, y: 15} }); await page.waitForTimeout(400); await page.getByText(label, { exact: true }).click(); await page.waitForTimeout(400) }
  await rc('Add Classical Input'); await rc('Add Classical Input'); await rc('Add Classical Output')
  const n1 = await add(page, 'Number', 'Integer value (whole number) or floating-point number (decimal).', 600, 250)
  console.log(await handles(page))
  console.log(await page.$$eval(`.react-flow__node[data-id="${n1}"] input, .react-flow__node[data-id="${n1}"] textarea`, els => els.map(e => [e.tagName, e.placeholder, e.value, e.id, e.name])))
  console.log(await page.$$eval(`.react-flow__node[data-id="${op}"] input`, els => els.map(e => [e.tagName, e.placeholder, e.value, e.id, e.name])))
  await page.screenshot({ path: 'tx-probe-3.png' })
  await browser.close()
})()
