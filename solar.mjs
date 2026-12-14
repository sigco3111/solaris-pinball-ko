import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: 1280, height: 800 } })
const errs = []
p.on('pageerror', e => errs.push(String(e).slice(0,200)))
p.on('console', m => { if (m.type()==='error') errs.push(m.text().slice(0,200)) })
await p.goto('http://localhost:8901/index.html', { waitUntil: 'load', timeout: 20000 })
await p.waitForTimeout(6000)
await p.screenshot({ path: '/tmp/solar-1.png' })
// press space to launch a ball
await p.keyboard.press('Space')
await p.waitForTimeout(3000)
await p.screenshot({ path: '/tmp/solar-2.png' })
console.log('errors:', errs.length, errs.slice(0,5))
await b.close()
