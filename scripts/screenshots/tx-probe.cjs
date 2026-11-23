const { openModeler, shot } = require('./lib.cjs')
;(async () => {
  const { browser, page } = await openModeler('?model=model_b')
  console.log(await page.$$eval('button[title]', bs => bs.map(b => b.title)))
  await page.screenshot({ path: 'tx-probe-0.png' })
  await page.locator('button[title^="Transformation of the model"]').click(); await page.waitForTimeout(1500)
  await page.screenshot({ path: 'tx-probe-1.png' })
  await browser.close()
})()
