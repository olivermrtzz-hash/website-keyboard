import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  await page.screenshot({
    path: 'C:\\Users\\olive\\AppData\\Local\\hermes\\cache\\scratch\\keebvibe-fullpage.png',
    fullPage: true,
    type: 'png',
  });

  console.log('Screenshot saved: keebvibe-fullpage.png');
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
