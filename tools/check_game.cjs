// Run from the repository root with @playwright/test, @axe-core/playwright and Chrome.
// node tools/check_game.cjs                 (localhost + offline preview)
// SITE_URL=https://ph7klw76.github.io/creative_teaching_methods/ node tools/check_game.cjs
// Optional CHECK_IMAGES names a folder outside the website for screenshots.
const { chromium } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const http = require('node:http');
let base = process.env.SITE_URL;
const offlineURL = pathToFileURL(path.resolve('docs/index.html')).href;
const server = http.createServer((req, res) => {
  const prefix = '/creative_teaching_methods/';
  const { pathname } = new URL(req.url, 'http://localhost');
  const rel = pathname.slice(prefix.length) || 'index.html';
  const target = path.resolve('docs', rel);
  if (
    !pathname.startsWith(prefix) ||
    !target.startsWith(path.resolve('docs') + path.sep) ||
    !fs.statSync(target, { throwIfNoEntry: false })?.isFile()
  )
    return res.writeHead(404).end();
  const types = {
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.html': 'text/html',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain',
    '.webp': 'image/webp',
    '.zip': 'application/zip',
  };
  res.writeHead(200, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
});
const id = 'physics-discovery-game';
const file = (name) => path.resolve('docs', id, name);
const canonical = (name) => fs.readFileSync(file(name), 'utf8').replaceAll('\r\n', '\n').trim();
const url = (name) => new URL(name, base).href;
const pictures = process.env.CHECK_IMAGES;
if (pictures) fs.mkdirSync(pictures, { recursive: true });
const errors = [];
const shot = async (page, label) => {
  if (pictures) await page.screenshot({ path: path.join(pictures, label + '.png'), fullPage: true });
};
async function fit(page) {
  assert.ok(
    await page.evaluate(() => {
      const dialog = document.querySelector('dialog[open]');
      return (
        document.documentElement.scrollWidth <= innerWidth + 1 &&
        (!dialog || dialog.scrollWidth <= dialog.clientWidth + 1)
      );
    }),
    'Overflow at ' + page.viewportSize().width,
  );
}
async function scan(page) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  for (const item of result.violations)
    errors.push([item.id, item.nodes.map((n) => [n.target, n.failureSummary])]);
}
async function download(page, selector, filename) {
  const event = page.waitForEvent('download');
  await page.locator(selector).click();
  const result = await event;
  assert.equal(result.suggestedFilename(), filename);
  return fs.readFileSync(await result.path());
}
async function builder(page) {
  // Use a local test double for both clipboard outcomes. Never overwrite a user's clipboard.
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          if (window.denyCopy) throw Error('Blocked');
          window.copied = text;
        },
      },
    }),
  );
  await page.goto(base);
  await shot(page, 'library');
  await page.locator('.discovery-shortcut').click();
  await page.locator('#detail-title').waitFor();
  assert.match(await page.title(), /discovery game/);
  const campaign = 'https://ph7klw76.github.io/physcis_game/';
  const example = page.locator('.campaign-example');
  assert.equal(await example.getAttribute('href'), campaign);
  assert.match(await example.innerText(), /The Unknown Universe/);
  assert.ok(await example.locator('img').evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }));
  if (process.env.SITE_URL) {
    const [game] = await Promise.all([page.waitForEvent('popup'), example.click()]);
    await game.waitForLoadState('domcontentloaded');
    assert.equal(game.url(), campaign);
    await game.locator('#root button').first().waitFor({ state: 'attached', timeout: 15000 });
    assert.match(await game.title(), /The Unknown Universe$/);
    await game.close();
    console.log('PASS · featured link launches The Unknown Universe in a separate tab');
  }
  const preview = page.locator('.game-preview textarea');
  assert.ok((await preview.inputValue()).includes(campaign));
  assert.equal(await preview.inputValue(), canonical('master-prompt.txt'));
  await page.locator('[data-copy]').click();
  assert.equal(await page.evaluate(() => document.activeElement.name), 'topic');
  await page.locator('.game-presets button').last().click();
  await page.locator('[data-copy]').click();
  assert.equal(
    await page.evaluate(() => window.copied),
    canonical('master-prompt.txt').replace('[your physics topic]', 'Quantum tunnelling'),
  );
  await shot(page, 'builder');
  await scan(page);
  await page.locator('.campaign-settings').click();
  assert.ok(await page.locator('.game-options').evaluate(el => el.open));
  const campaignText = await preview.inputValue();
  for (const phrase of ['Quantum tunnelling', 'ten-mission', '120 seconds', campaign])
    assert.ok(campaignText.includes(phrase), phrase);
  assert.ok(!campaignText.includes('30-minute'));
  await page.setViewportSize({ width: 390, height: 830 });
  await example.scrollIntoViewIfNeeded();
  await fit(page);
  await shot(page, 'featured-390');
  await page.setViewportSize({ width: 1360, height: 970 });
  const topic = 'Optics · λ, $& and <slits>';
  await page.locator('[name=topic]').fill(topic);
  await page.locator('[name=time]').fill('45 minutes');
  await page.locator('[name=level]').fill('Year 2');
  await page.locator('[name=goal]').fill('Identify a testable rival.');
  await page.locator('[name=notes]').fill('One phone per pair.');
  await page.selectOption('[name=format]', { index: 1 });
  assert.ok(!(await preview.inputValue()).includes('45 minutes'));
  assert.ok((await preview.inputValue()).includes('5-minute'));
  await page.selectOption('[name=format]', { index: 3 });
  await page.selectOption('[name=media]', { index: 2 });
  const text = await preview.inputValue();
  for (const phrase of [
    topic,
    '45 minutes',
    'Year 2',
    'Identify a testable rival.',
    'One phone per pair.',
    'ten-mission',
    '120 seconds',
  ])
    assert.ok(text.includes(phrase), phrase);
  assert.ok(!text.includes('30-minute') && !text.includes('Quantum tunnelling'));
  await page.locator('[data-copy]').press('Enter');
  assert.equal(await page.evaluate(() => window.copied), text);
  const custom = await download(page, '[data-save]', 'my-physics-game-prompt.txt');
  assert.equal(custom.toString('utf8').trim(), text);
  await page.evaluate(() => {
    window.denyCopy = true;
  });
  await page.locator('[data-copy]').click();
  assert.ok(await preview.evaluate((el) => el.selectionEnd - el.selectionStart === el.value.length));
  for (const w of [320, 390, 768, 1360]) {
    await page.setViewportSize({ width: w, height: 830 });
    await fit(page);
    if (w === 390) await shot(page, 'custom-390');
  }
  await scan(page);
  const zip = await download(page, '.game-kit .primary', id + '.zip');
  assert.ok(zip.equals(fs.readFileSync(path.resolve('docs', id + '.zip'))));
  const prompt = await download(page, '.game-kit a[href$="prompt.txt"]', 'master-prompt.txt');
  assert.equal(prompt.toString().replaceAll('\r\n', '\n').trim(), canonical('master-prompt.txt'));
  await page.locator('.game-help summary').click();
  const skill = await download(page, '.game-help a', 'SKILL.md');
  const source = fs.readFileSync(path.resolve('.agents', 'skills', id, 'SKILL.md'), 'utf8');
  assert.ok(skill.equals(Buffer.from(source.replaceAll('\r\n', '\n'))), 'Skill bytes including YAML metadata');
  await page.keyboard.press('Escape');
  await page.locator('dialog').waitFor({ state: 'hidden' });
  await page.fill('#search', 'critical thinking');
  assert.equal(await page.locator('article:visible a[href="#' + id + '"]').count(), 1);
  await page.fill('#search', '');
  const save = page.locator('article:has(a[href="#' + id + '"]) .save');
  await save.click();
  await page.locator('[data-filter="Saved"]').click();
  assert.equal(await page.locator('article:visible').count(), 1);
  await page.locator('[data-filter="All"]').click();
  await page.locator('article a[href="#' + id + '"]').click();
  assert.equal(await page.locator('.game-brief [name=topic]').inputValue(), '');
  await page.locator('#close').click();
  await page.locator('dialog').waitFor({ state: 'hidden' });
  await page.goto(url('#university-physics-course'));
  await page.getByText('Customise', { exact: true }).click();
  await page.fill('.brief [name=topic]', 'Tides');
  await page.locator('.example-link').click();
  await page.goBack();
  assert.equal(await page.locator('.brief [name=topic]').inputValue(), 'Tides');
  await page.goto(url('#name-picker'));
  await page.fill('#names', 'Group A\nGroup B');
  await page.click('#draw');
  assert.match(await page.textContent('output'), /1 left/);
  console.log('PASS · prompt, inputs, copy and fallback, three downloads, search, save, course and picker');
}

async function signal(page) {
  async function run(length, a, b) {
    await page
      .locator('.lengths label')
      .filter({ hasText: new RegExp('^' + length + ' m$') })
      .click();
    await page.fill('[name=a]', String(a));
    await page.fill('[name=b]', String(b));
    await page.fill('[name=plan]', 'Use a gap larger than the meter bound.');
    await page.locator('#test button').press('Enter');
  }
  async function answer(claim, first, second) {
    await page.selectOption('[name=claim]', claim);
    await page.fill('[name=first]', String(first));
    if (claim === 'AB') await page.fill('[name=second]', String(second));
    await page.fill('[name=reason]', 'Compare each forecast with the entire reading interval.');
    await page.locator('#commit').press('Enter');
  }
  for (const [n, w] of [
    [1, 1280],
    [2, 390],
    [3, 320],
    [4, 820],
  ]) {
    await page.setViewportSize({ width: w, height: 840 });
    await page.goto(url(id + '/play.html?case=' + n));
    await fit(page);
    await shot(page, 'signal-' + w);
    if (n === 1) await scan(page);
    await page.click('#test button');
    assert.equal(await page.locator('#rows tr').count(), 1);
    const early = JSON.parse(await download(page, '#export', 'late-signal-case-' + n + '.json'));
    assert.equal(early.submission, null);
    assert.equal(early.tests.length, 0);
    if (n === 1 || n === 2) {
      await run(95, 575, 570);
      assert.match(await page.textContent('#advice'), /overlap/);
      await page.click('#another');
      assert.ok(await page.isDisabled('[value="95"]'));
    }
    if (n === 1) await run(25, 225, 150);
    if (n === 2) await run(105, 625, 630);
    if (n === 3) await run(175, 975, 1050);
    if (n === 4) await run(25, 180, 200);
    assert.ok(!(await page.locator('body').innerText()).includes('850 ns'));
    await page.click('#proceed');
    await fit(page);
    if (n === 1) await answer('A', 850);
    if (n === 2) await answer('AB', 850, 900);
    if (n === 3) await answer('B', 900);
    if (n === 4) await answer('B', 900);
    await fit(page);
    assert.match(await page.textContent('#step'), n === 4 ? /paused/ : n === 2 ? /Hold/ : /synchronised/);
    const results = async () =>
      JSON.parse(await download(page, '#export', 'late-signal-case-' + n + '.json'));
    const original = await results();
    assert.equal(original.submission.success, n !== 4);
    assert.equal(original.tests.length, n <= 2 ? 2 : 1);
    await page.click('#practice');
    if (n === 2) await answer('AB', 700, 720);
    else if (n === 3) await answer('B', 720);
    else await answer('A', 700);
    const final = await results();
    assert.deepEqual(final.submission, original.submission);
    assert.equal(final.practice.success, true);
    if (n === 2) {
      await shot(page, 'both-fit');
      await scan(page);
    }
    const nextCase = (n % 4) + 1;
    await page.click('#next');
    await page.waitForURL(url(id + '/play.html?case=' + nextCase), { waitUntil: 'load' });
    await page.locator('#rows tr').first().waitFor({ state: 'visible' });
    assert.equal(await page.textContent('#scenario'), 'Case 0' + nextCase);
    assert.equal(await page.locator('#rows tr').count(), 1);
  }
  // Independent travel-time calculation in SI units for every spare in every scenario.
  const all = await page.evaluate(() =>
    scenarios.map((s) => lengths.map((L, i) => [s.fault, L, forecast(L), s.errors[i]])),
  );
  for (const row of all.flat()) {
    const [fault, L, p, err] = row;
    const a = (L / 2e8 + 1e-7) * 1e9,
      b = (L / (2e8 / 1.2)) * 1e9;
    assert.ok(Math.abs(p.A - a) < 1e-8 && Math.abs(p.B - b) < 1e-8);
    assert.ok(Math.abs(err) <= 5);
    assert.equal(Math.abs(p[fault] + err - p[fault === 'A' ? 'B' : 'A']) <= 5, [95, 105].includes(L));
  }
  console.log(
    'PASS · 16 model checks, four cases, ambiguous evidence, incorrect forecast, practice, notebook and reset',
  );
}

async function cooling(page) {
  for (const [time, width] of [
    [6, 390],
    [4, 1100],
    [8, 320],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url(id + '/cooling.html'));
    await fit(page);
    await shot(page, 'cooling-' + width);
    if (time === 6) await scan(page);
    const readings = await page.evaluate(() => [0, 2, 4, 6, 8].map((t) => physics(t)));
    for (const [i, [a, b]] of readings.entries()) {
      let gap = 60;
      for (let k = 0; k < i; k++) gap *= 0.8;
      assert.ok(Math.abs(20 + gap - b) < 1e-8 && a === 80 - 12 * i);
    }
    const submit = () => page.locator('#task form button:not([type])').press('Enter');
    await page.selectOption('#when', String(time));
    await page.fill('#why', 'Test for a difference larger than the error bounds.');
    await submit();
    await page.selectOption('#model', { index: time === 4 ? 3 : 1 });
    await page.fill('#evidence', 'P2 constrains the models.');
    await page.fill('#next', 'Measure at 7 min.');
    await submit();
    if (time === 4) await page.fill('#alt', '39');
    await page.fill('#x', time === 8 ? '39' : '50.6');
    await page.fill('#u', '1.5');
    await page.selectOption('#cue', time === 4 ? 'Hold cue' : 'Release cue');
    await page.fill('#reason', 'Three factors of 0.8.');
    await submit();
    assert.match(
      await page.textContent('#task h2'),
      time === 6 ? /colour change/ : time === 4 ? /another rehearsal/ : /pauses/,
    );
    if (time === 4) assert.ok(!(await page.innerText('#task')).includes('Release the cue'));
    const original = await page.innerText('#notes');
    await fit(page);
    await page.locator('#practice').press('Enter');
    if (time === 4) await page.fill('#alt', '36');
    await page.fill('#x', '47.6');
    await page.fill('#u', '1.5');
    await page.selectOption('#cue', 'Hold cue');
    await page.fill('#reason', 'The lower bound is 46.1.');
    await submit();
    assert.match(await page.textContent('#task h2'), /Good call/);
    const data = await download(page, '#save', 'colour-cue.txt');
    assert.equal(data.toString(), await page.textContent('#notes'));
    assert.ok(data.toString().startsWith(original));
    await fit(page);
    if (time === 8) await scan(page);
  }
  console.log('PASS · thermal recurrence, conclusive, unresolved and wrong forecasts, new room and export');
}

async function controls(browser) {
  const keyboard = await browser.newPage({ viewport: { width: 390, height: 800 } });
  keyboard.setDefaultTimeout(6000);
  await keyboard.goto(url(id + '/cooling.html'));
  const key = (k) => keyboard.keyboard.press(k);
  const tab = () => key('Tab');
  for (let i = 0; i < 4; i++) await tab();
  assert.equal(await keyboard.evaluate(() => document.activeElement.id), 'when');
  await key('ArrowDown');
  await tab();
  await key('Enter');
  await tab();
  await tab();
  await keyboard.keyboard.type('Reject A above 45.5 degrees.');
  await tab();
  await key('Enter');
  await tab();
  await tab();
  await key('ArrowDown');
  await tab();
  await keyboard.keyboard.type('P2 is 51.1. Only B fits.');
  await tab();
  await keyboard.keyboard.type('Try seven minutes.');
  await tab();
  await key('Enter');
  await tab();
  await keyboard.keyboard.type('50.6');
  await tab();
  await keyboard.keyboard.type('1.5');
  await tab();
  await key('ArrowDown');
  await tab();
  await keyboard.keyboard.type('At least 49.1 degrees.');
  await tab();
  await key('Enter');
  assert.match(await keyboard.textContent('#task h2'), /Jo gets/);
  await keyboard.close();
  const tap = await browser.newPage({
    viewport: { width: 360, height: 740 },
    hasTouch: true,
    isMobile: true,
  });
  tap.setDefaultTimeout(6000);
  await tap.goto(url('#' + id));
  await tap.locator('.game-presets button').first().tap();
  assert.equal(await tap.inputValue('.game-brief [name=topic]'), 'Pendulum clocks');
  await tap.goto(url(id + '/play.html'));
  await tap.locator('.lengths span').first().tap();
  await tap.fill('[name=a]', '225');
  await tap.fill('[name=b]', '150');
  await tap.locator('#test button').tap();
  await tap.locator('#another').tap();
  assert.match(await tap.innerText('#recap'), /25 m gave 228 ns/);
  await tap.goto(url(id + '/cooling.html'));
  await tap.locator('#compare').tap();
  await tap.fill('#why', 'I would reject A at 58 degrees.');
  await tap.locator('form button:not([type])').tap();
  assert.match(await tap.textContent('#task'), /Both still fit/);
  await tap.locator('#again').tap();
  assert.match(await tap.textContent('#task'), /1 left/);
  await tap.close();
  console.log('PASS · keyboard-only mission and emulated touch for the prompt and both games');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    if (!base) {
      const offline = await browser.newContext({ offline: true, reducedMotion: 'reduce' });
      const tab = await offline.newPage();
      tab.setDefaultTimeout(8000);
      await tab.goto(offlineURL + '#' + id);
      await tab.fill('[name=topic]', 'Polarisation');
      assert.ok((await tab.locator('.game-preview textarea').inputValue()).includes('Polarisation'));
      await offline.close();
      console.log('PASS · offline prompt builder');
      await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
      base = 'http://127.0.0.1:' + server.address().port + '/creative_teaching_methods/';
    }
    const context = await browser.newContext({
      reducedMotion: 'reduce',
      viewport: { width: 1360, height: 970 },
    });
    const page = await context.newPage();
    page.setDefaultTimeout(9000);
    page.on('pageerror', (e) => errors.push(e.message));
    await builder(page);
    await signal(page);
    await cooling(page);
    await controls(browser);
    assert.deepEqual(errors, []);
    console.log('PASS · no page errors or detected WCAG A/AA violations in scanned states at', base);
  } finally {
    await browser.close();
    if (server.listening) server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
