import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { join } from 'path';

const BASE = 'http://localhost:8080/vervearray.html';
const OUT = join(process.cwd(), 'screenshots');

const captures = [
  { name: '01-intro-landing', run: async (page) => {
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#c').click({ force: true });
    await page.waitForTimeout(5000);
  }},
  { name: '02-infinity-transition', run: async (page) => {
    await page.mouse.wheel(0, 1400);
    await page.waitForTimeout(2200);
  }},
  { name: '03-infinity-monument', run: async (page) => {
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(2200);
  }},
  { name: '04-origin', run: async (page) => {
    await page.evaluate(() => window.navTo(1));
    await page.waitForTimeout(2500);
  }},
  { name: '05-mission', run: async (page) => {
    await page.evaluate(() => window.navTo(2));
    await page.waitForTimeout(2500);
  }},
  { name: '06-process', run: async (page) => {
    await page.evaluate(() => window.navTo(3));
    await page.waitForTimeout(2500);
  }},
  { name: '07-contact', run: async (page) => {
    await page.evaluate(() => window.navTo(4));
    await page.waitForTimeout(2000);
    await page.getByText('TRANSMIT', { exact: false }).waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(1200);
  }},
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const cap of captures) {
  await cap.run(page);
  const path = join(OUT, `${cap.name}.png`);
  await page.screenshot({ path, fullPage: false });
  console.log('saved', path);
}

await browser.close();
console.log('done', OUT);
