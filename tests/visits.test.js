// Run with: npm run test:api
const test = require('node:test');
const assert = require('node:assert');
const handler = require('../api/visits');

const BROWSER = 'Mozilla/5.0 Firefox/140';
let store;
let sent;

// Just enough redis for the commands the handler sends
const run = ([name, key, ...args]) => {
  sent.push([name, key, ...args]);
  if (name === 'PFADD') return (store[key] = store[key] || new Set()).add(args[0]) && 1;
  if (name === 'PFCOUNT') return store[key] ? store[key].size : 0;
  if (name === 'SET') return store[key] ? null : (store[key] = '1') && 'OK';
  if (name === 'INCR') return (store[key] = Number(store[key] || 0) + 1);
  if (name === 'GET') return store[key] ?? null;
  if (name === 'MGET') return [key, ...args].map((k) => store[k] ?? null);
  throw new Error(`unexpected ${name}`);
};

test.beforeEach(() => {
  store = {};
  sent = [];
  process.env.VERCEL_ENV = 'production';
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.test';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test-token';
  global.fetch = async (_url, { body }) => ({
    ok: true,
    json: async () => JSON.parse(body).map((command) => ({ result: run(command) })),
  });
});

const call = async (method, { ip = '1.1.1.1', ua = BROWSER, post } = {}) => {
  const out = {};
  const res = {
    setHeader: () => res,
    status: (code) => ((out.status = code), res),
    json: (body) => ((out.body = body), res),
  };
  await handler(
    { method, query: post === undefined ? {} : { post }, headers: { 'x-real-ip': ip, 'user-agent': ua } },
    res
  );
  return out;
};

test('one person counts once, two people count twice', async () => {
  await call('POST');
  assert.equal((await call('POST')).body.visitors, 1);
  assert.equal((await call('POST', { ip: '2.2.2.2' })).body.visitors, 2);
});

test('bots and previews read without counting', async () => {
  assert.equal((await call('POST', { ua: 'Googlebot/2.1' })).body.visitors, 0);
  process.env.VERCEL_ENV = 'preview';
  assert.equal((await call('POST')).body.visitors, 0);
  assert.equal((await call('POST', { post: '6' })).body.views[6], 0);
});

test('a post view counts once a day and continues the existing total', async () => {
  store['blog:views:6'] = '40';
  assert.equal((await call('POST', { post: '6' })).body.views[6], 41);
  assert.equal(Number((await call('POST', { post: '6' })).body.views[6]), 41);
});

test('GET returns everything and writes nothing', async () => {
  store['blog:views:13'] = '7';
  const { body } = await call('GET');
  assert.equal(body.views[13], 7);
  assert.equal(body.views[2], 0);
  assert.deepEqual(sent.map(([name]) => name), ['PFCOUNT', 'MGET']);
});

test('works with the REACT_APP_ names already set in Vercel', async () => {
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  process.env.REACT_APP_UPSTASH_REDIS_REST_URL = 'https://old-name.test';
  process.env.REACT_APP_UPSTASH_REDIS_REST_TOKEN = 'old-name-token';
  const { fetch } = global;
  let request;
  global.fetch = (url, options) => {
    request = { url, auth: options.headers.Authorization };
    return fetch(url, options);
  };
  assert.equal((await call('POST')).body.visitors, 1);
  assert.deepEqual(request, { url: 'https://old-name.test/pipeline', auth: 'Bearer old-name-token' });
});

test('ip addresses are never stored', async () => {
  await call('POST');
  await call('POST', { post: '6' });
  assert.ok(!JSON.stringify(sent).includes('1.1.1.1'));
});

test('bad input is refused, and an outage is reported rather than faked', async () => {
  assert.equal((await call('POST', { post: 'x' })).status, 400);
  assert.equal((await call('DELETE')).status, 405);
  assert.equal(sent.length, 0);
  const logged = console.error;
  console.error = () => {};
  global.fetch = async () => ({ ok: false, status: 500 });
  const down = await call('POST');
  console.error = logged;
  assert.equal(down.status, 503);
  assert.equal(down.body.visitors, undefined);
});
