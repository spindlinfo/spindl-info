// NODE_PATH may point to a local Playwright installation.
const {
  chromium
} = require('playwright')
const assert = require('node:assert/strict')
const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path')
const root = path.resolve(__dirname, '..')
const server = http.createServer((req, res) => {
  const file = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname)
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404);
    res.end();
    return
  }
  res.setHeader('content-type', ({
    html: 'text/html; charset=utf-8',
    js: 'text/javascript',
    mjs: 'text/javascript',
    css: 'text/css',
    json: 'application/json',
    png: 'image/png'
  })[file.split('.').pop()] || 'text/plain')
  fs.createReadStream(file).pipe(res)
})
async function run() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const url = 'http://127.0.0.1:' + server.address().port + '/'
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: true
  })
  try {
    for (const lang of ['cs', 'de', 'pl', 'en'])
      for (const width of [360, 390, 430]) {
        const page = await browser.newPage({
          viewport: {
            width,
            height: 820
          },
          hasTouch: true,
          isMobile: true,
          timezoneId: 'America/New_York'
        })
        page.setDefaultTimeout(4500)
        const errors = []
        page.on('pageerror', e => {
          errors.push(e.message);
          console.error(e.message)
        })
        await page.route('**/*', r => r.request().url().startsWith(url) ? r.continue() : r.abort())
        await page.clock.setFixedTime(new Date('2026-12-21T07:00:00Z'))
        await page.goto(url + 'index.html?lang=' + lang)
        await page.locator('#lnk-bus').tap()
        await page.waitForSelector('#up')
        assert.equal(await page.locator('html').getAttribute('lang'), lang)
        if (process.env.BUS_SCREEN && lang === 'cs' && width === 390) await page.screenshot({
          path: 'front.png'
        })
        await page.locator('#from').fill('P3')
        await page.locator('#fromList [data-choose="2155"]').tap()
        await page.locator('#to').fill('Spindlerbaude')
        await page.locator('#toList [data-choose="21337"]').tap()
        const first = page.locator('#results article').first()
        assert.match(await first.innerText(), /08:35.*08:52/s)
        if (process.env.BUS_SCREEN && lang === 'cs' && width === 390) await page.screenshot({
          path: 'result.png'
        })
        await first.locator('summary').first().tap()
        assert.equal(await first.locator('.point').count(), 10)
        assert.match(await first.locator('.foot a').first().getAttribute('href'), /end=15.*50/)
        assert.match(await first.locator('.foot a').last().getAttribute('href'), /travelmode=walking/)
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
        await page.locator('#swap').tap()
        assert.match(await first.innerText(), /09:00.*09:14/s)
        await page.locator('#tomorrow').tap()
        assert.equal(await page.locator('#day').inputValue(), '2026-12-22')
        await page.context().grantPermissions([])
        await page.locator('#near').tap()
        await page.waitForFunction(() => document.querySelector('#message').textContent.includes('.'))
        await page.locator('#from').fill('Labská')
        await page.locator('#fromList [data-choose="2150"]').tap()
        await first.waitFor()
        await page.context().setGeolocation({
          latitude: 50.7343,
          longitude: 15.6086
        })
        await page.context().grantPermissions(['geolocation'])
        await page.locator('#loc').tap()
        await page.waitForSelector('#nearby article')
        assert.match(await page.locator('#nearby article').first().innerText(), /Medvědín/)
        await page.goto(url + 'spindlerovka.html?lang=' + lang)
        await page.locator('#bus-trip').tap()
        await page.waitForSelector('#up')
        assert.match(await page.locator('#to').inputValue(), /Špindlerova bouda/)
        await page.goto(url + 'skipasy.html?lang='+lang)
        await page.locator('a[href^="doprava.html"]').tap()
        await page.waitForSelector('#up')
        await page.locator('#where').tap()
        assert.equal(await page.locator('#chips button').count(),13)
        await page.locator('#chips button[data-target="2150"]').tap()
        await page.locator('#from').fill('Lomnice')
        await page.locator('#fromList [data-choose="23377"]').tap()
        await first.waitFor()
        assert.ok(await page.locator('#results .change').count()>0)
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
        assert.deepEqual(errors, [])
        console.log(lang, width, 'OK')
        await page.close()
      }
  } finally {
    await browser.close()
  }
}
run().catch(e => {
  console.error(e);
  process.exitCode = 1
}).finally(() => server.close())
