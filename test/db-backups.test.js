const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createDbBackups } = require('../panel/db-backups');
const { bufferPoolMb } = require('../panel/runtime/mariadb');

function rig({ running = true, databases = { srv_a: {} }, fail = false } = {}) {
  const dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'dbb-')), 'out');
  const clock = { at: Date.UTC(2026, 0, 1) };
  const state = { fail };
  const engine = {
    status: () => ({ running }),
    readCreds: () => ({ databases }),
    dump: async (file) => { fs.writeFileSync(file, 'dump'); if (state.fail) throw new Error('boom'); },
  };
  return { dir, clock, state, backups: createDbBackups({ engine, dir, keep: 3, now: () => clock.at }) };
}

test('a backup is due once a day and only the newest ones are kept', async () => {
  const t = rig();
  for (let day = 0; day < 5; day++) {
    assert.strictEqual(await t.backups.runDue(), true);
    t.clock.at += 60 * 60 * 1000;
    assert.strictEqual(await t.backups.runDue(), false);
    t.clock.at += 23 * 60 * 60 * 1000;
  }
  const list = t.backups.list();
  assert.strictEqual(list.length, 3);
  assert.ok(list[0].at > list[1].at && list[0].bytes === 4);
});

test('a failed dump leaves no file and is reported', async () => {
  const t = rig({ fail: true });
  await assert.rejects(() => t.backups.create(), /boom/);
  assert.deepStrictEqual(fs.readdirSync(t.dir), []);
  assert.strictEqual(t.backups.status().error, 'boom');
  t.state.fail = false;
  await t.backups.create();
  assert.strictEqual(t.backups.status().error, null);
});

test('nothing is dumped without a running database or without databases', async () => {
  for (const options of [{ running: false }, { databases: {} }]) {
    const t = rig(options);
    assert.strictEqual(await t.backups.runDue(), false);
    await assert.rejects(() => t.backups.create());
    assert.deepStrictEqual(t.backups.list(), []);
  }
});

test('only backup names reach a file', async () => {
  const t = rig();
  const made = await t.backups.create();
  assert.ok(t.backups.file(made.name));
  for (const bad of ['../db.json', 'x.sql.gz', `${made.name}.part`, '']) assert.strictEqual(t.backups.file(bad), null);
});

test('the cache grows only on hosts with plenty of memory', () => {
  assert.deepStrictEqual([bufferPoolMb(8 * 1024 ** 3), bufferPoolMb(62 * 1024 ** 3), bufferPoolMb(8 * 1024 ** 3, '1024'), bufferPoolMb(62 * 1024 ** 3, 'junk')], [128, 512, 1024, 512]);
});
