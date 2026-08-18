const { chromium } = require('C:/Users/User/.cache/codex-runtimes/codex-primary-runtime/dependencies/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto('file:///C:/Users/User/Documents/Codex/2026-08-14/figma-design-json-figma-rest-api/outputs/shinobi-landing/shinobi.html');
  await page.waitForTimeout(800);

  const problem = page.locator('.pf-problem-desktop');
  const audience = page.locator('.pf-audience-row');
  const counts = {
    problem: await problem.count(),
    audienceCards: await page.locator('.pf-audience-card').count(),
    audienceRows: await audience.count(),
  };

  if (counts.problem) {
    await problem.first().screenshot({ path: 'qa-problem.png' });
  }
  if (counts.audienceRows) {
    await audience.first().screenshot({ path: 'qa-audience.png' });
  }

  process.stdout.write(JSON.stringify(counts));
  await browser.close();
})();
