const { open } = require('./tut-common.cjs')
;(async () => {
  for (const m of process.argv.slice(2)) {
    const { browser, page } = await open('?model=' + m)
    await page.screenshot({ path: 'tut-look-' + m + '.png' })
    await browser.close()
  }
})()
