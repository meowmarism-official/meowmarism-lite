const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { render } = require('../panel/core/ui/docs-ui');

const dir = path.join(__dirname, '..', 'panel', 'docs');
const topics = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));

test('every docs topic exists and its links lead to another topic', () => {
  const slugs = topics.map((t) => t.slug);
  assert.deepStrictEqual(fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort(), slugs.map((s) => `${s}.md`).sort());
  for (const slug of slugs) {
    const html = render(fs.readFileSync(path.join(dir, `${slug}.md`), 'utf8'));
    assert.match(html, /<h1>/, slug);
    for (const m of html.matchAll(/data-doc="([^"]+)"/g)) assert.ok(slugs.includes(m[1]), `${slug} links to ${m[1]}`);
  }
});

test('markdown from the docs is escaped and unsafe links are dropped', () => {
  const html = render('<img src=x onerror=alert(1)>\n\n[x](javascript:alert) `<b>`\n\n| a | b |\n|---|---|\n| `x\\|y` | 2 |');
  assert.ok(!html.includes('<img') && !html.includes('javascript:'));
  assert.ok(html.includes('<code>&lt;b&gt;</code>'));
  assert.ok(html.includes('<th>a</th>'));
});

test('the panel serves the docs to a logged-in user only', { skip: process.platform === 'win32' }, async () => {
  const harness = require('../test-support/harness');
  const h = await harness.start();
  try {
    assert.notStrictEqual((await fetch(`${h.base}/api/docs/api`)).status, 200);
    const cookie = await h.login();
    const list = await h.json(cookie, 'GET', '/api/docs');
    assert.strictEqual(list.body.topics.length, topics.length);
    const page = await fetch(`${h.base}/api/docs/proxy`, { headers: { Cookie: cookie } });
    assert.match(await page.text(), /^# Proxy/);
    assert.strictEqual((await h.json(cookie, 'GET', '/api/docs/nope')).status, 404);
  } finally { await h.stop(); }
});
