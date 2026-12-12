const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../online.js'), 'utf8');
const legacyKey = 'fish-farmer-reference-v1';
const legacyProfile = 'fish-farmer-telegram-profile-v1';

function harness({ id, entries = {}, respond } = {}) {
  const timers = new Map(), requests = [], notices = [], scripts = [];
  let nextTimer = 0;
  const window = {
    Telegram: id ? { WebApp: { initData: 'test-session', initDataUnsafe: { user: { id } } } } : null,
    dispatchEvent: event => notices.push(event.detail)
  };
  vm.runInNewContext(source, {
    window,
    localStorage: { getItem: key => JSON.stringify(entries[key] ?? null) },
    document: { createElement: () => ({}), body: { appendChild: script => scripts.push(script) } },
    console: { error() {} },
    AbortController, Blob, CustomEvent,
    setTimeout(callback, delay) {
      timers.set(++nextTimer, { callback, delay });
      return nextTimer;
    },
    clearTimeout: handle => timers.delete(handle),
    fetch: async (_url, options) => {
      const request = JSON.parse(options.body);
      requests.push({ ...request, keepalive: options.keepalive });
      return respond
        ? respond(request, options)
        : { ok: true, json: async () => ({ player: { telegram_id: id } }) };
    }
  });
  return {
    online: window.FishFarmerOnline, requests, notices, scripts,
    runTimer(delay) {
      const scheduled = [...timers].find(([, timer]) => timer.delay === delay);
      assert.ok(scheduled, `Expected a timer at ${delay} ms`);
      timers.delete(scheduled[0]);
      return scheduled[1].callback();
    }
  };
}

test('only the matching Telegram player can reuse the legacy farm', async () => {
  const entries = { [legacyKey]: { coins: 750 }, [legacyProfile]: { telegram_id: 1 } };
  const [owner, other, guest] = [harness({ id: 1, entries }), harness({ id: 2, entries }), harness({ entries })];
  await Promise.all([owner.online.ready, other.online.ready, guest.online.ready]);
  assert.equal(owner.requests[0].farmState.coins, 750);
  assert.deepEqual(other.requests[0].farmState, {});
  assert.equal(guest.online.initialFarm(), null);
  assert.equal(guest.requests.length, 0);
  assert.notEqual(owner.online.saveKey, other.online.saveKey);
});

test('a guest retains an unassociated legacy save', async () => {
  const guest = harness({ entries: { [legacyKey]: { coins: 750 } } });
  await guest.online.ready;
  assert.equal(guest.online.initialFarm().coins, 750);
});

test('an aborted bootstrap still loads the local account and does not send saves', async () => {
  const h = harness({
    id: 1,
    entries: { [`${legacyKey}:telegram:1`]: { coins: 700 } },
    respond: (_request, { signal }) => new Promise((_, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason), { once: true });
    })
  });
  h.runTimer(8000);
  assert.equal(await h.online.ready, null);
  await Promise.resolve();
  assert.match(h.scripts[0].src, /^game\.js\?/);
  assert.equal(h.online.initialFarm().coins, 700);
  h.online.scheduleSave('{"coins":701}');
  await h.online.flushSave();
  assert.equal(h.requests.length, 1);
});

test('close-time saves skip the debounce and never overtake a pending request', async () => {
  let completeFirst;
  const h = harness({
    id: 1,
    respond: request => request.farmState.coins === 1
      ? new Promise(resolve => { completeFirst = resolve; })
      : { ok: true, json: async () => ({ player: { telegram_id: 1, farm_state: { coins: 700 } } }) }
  });
  await h.online.ready;
  assert.equal(h.online.initialFarm().coins, 700);
  h.online.scheduleSave('{"coins":1}');
  const first = h.online.flushSave();
  h.online.scheduleSave('{"coins":2}');
  h.online.scheduleSave('{"coins":3}');
  await h.online.flushSave();
  assert.deepEqual(h.requests.map(r => r.action), ['bootstrap', 'save']);
  completeFirst({ ok: true, json: async () => ({}) });
  await first;
  await h.runTimer(0);
  assert.deepEqual(h.requests.slice(1).map(r => r.farmState.coins), [1, 3]);
  assert.ok(h.requests.slice(1).every(r => r.keepalive));
});

test('a temporary save failure retries the newest snapshot', async () => {
  let saveRequests = 0;
  let rejectFirst;
  const h = harness({
    id: 1,
    respond: request => request.action === 'save' && ++saveRequests === 1
      ? new Promise(resolve => { rejectFirst = () => resolve({ ok: false, status: 503 }); })
      : { ok: true, json: async () => ({ player: { telegram_id: 1 } }) }
  });
  await h.online.ready;
  h.online.scheduleSave('{"coins":1}');
  const first = h.online.flushSave();
  h.online.scheduleSave('{"coins":2}');
  rejectFirst();
  await first;
  assert.equal(h.notices.length, 1);
  await h.runTimer(2000);
  assert.deepEqual(h.requests.slice(1).map(r => r.farmState.coins), [1, 2]);
});
