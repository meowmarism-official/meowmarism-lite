// Compressed dumps of the panel's databases: once a day and on demand, the newest ones are kept.
const fs = require('fs');
const path = require('path');

const NAME_RE = /^db-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z\.sql\.gz$/;
const KEEP = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

const timeOf = (name) => Date.parse(name.slice(3, -7).replace(/T(\d\d)-(\d\d)-(\d\d)-(\d{3})Z$/, 'T$1:$2:$3.$4Z'));

// engine: { status(), readCreds(), dump(file) }
function createDbBackups({ engine, dir, keep = KEEP, now = Date.now, log = () => {} }) {
  let running = null;
  let lastError = null;

  function list() {
    let names = [];
    try { names = fs.readdirSync(dir).filter((n) => NAME_RE.test(n)); } catch (_) {}
    return names.sort().reverse().map((name) => ({ name, at: timeOf(name), bytes: fs.statSync(path.join(dir, name)).size }));
  }

  const file = (name) => (NAME_RE.test(name) && fs.existsSync(path.join(dir, name)) ? path.join(dir, name) : null);

  async function write() {
    if (!engine.status().running) throw new Error('the database is not running');
    if (!Object.keys(engine.readCreds().databases).length) throw new Error('there is no database to back up yet');
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    const name = `db-${new Date(now()).toISOString().replace(/[:.]/g, '-')}.sql.gz`;
    const target = path.join(dir, name);
    try {
      await engine.dump(`${target}.part`);
      fs.renameSync(`${target}.part`, target);
    } catch (err) {
      fs.rmSync(`${target}.part`, { force: true });
      throw err;
    }
    for (const old of list().slice(keep)) fs.rmSync(path.join(dir, old.name), { force: true });
    return list().find((b) => b.name === name);
  }

  function create() {
    if (!running) {
      running = write()
        .then((made) => { lastError = null; log(`database backup written: ${made.name}`); return made; })
        .catch((err) => { lastError = err.message; throw err; })
        .finally(() => { running = null; });
    }
    return running;
  }

  // Backs up when the newest dump is a day old; safe to call often.
  async function runDue() {
    if (!engine.status().running || !Object.keys(engine.readCreds().databases).length) return false;
    const newest = list()[0];
    if (newest && now() - newest.at < DAY_MS) return false;
    try { await create(); return true; } catch (err) { log(`database backup failed: ${err.message}`); return false; }
  }

  return { list, file, create, runDue, status: () => ({ keep, running: !!running, error: lastError }) };
}

module.exports = { createDbBackups, KEEP };
