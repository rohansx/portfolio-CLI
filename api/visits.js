// Visitor and blog view counts. Runs on Vercel, so the Upstash token never reaches the browser.
//
// GET  /api/visits         -> { visitors, views }   reads only
// POST /api/visits         -> { visitors }          counts this person once a month
// POST /api/visits?post=6  -> { views: { 6: n } }   counts this person once a day per post
const { createHmac } = require('crypto');

// Must match the ids of the posts in src/blogs
const POST_IDS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'];
const BOTS = /bot|crawl|spider|preview|headless|lighthouse|curl|wget|python/i;
const DAY_SECONDS = 86400;

// The REACT_APP_ names are the ones already set in Vercel. create-react-app can copy those
// into the public bundle, so build:vercel fails if the token turns up there.
const config = () => ({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.REACT_APP_UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REACT_APP_UPSTASH_REDIS_REST_TOKEN,
});

async function redis(commands) {
  const { url, token } = config();
  const response = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`upstash answered ${response.status}`);
  const results = await response.json();
  const failed = results.find((r) => r.error);
  if (failed) throw new Error(`upstash: ${failed.error}`);
  return results.map((r) => r.result);
}

// A scrambled id that can't be turned back into an ip address, and differs every period.
const visitorId = (req, period) =>
  createHmac('sha256', config().token)
    .update(`${period}|${req.headers['x-real-ip'] || ''}|${req.headers['user-agent']}`)
    .digest('hex')
    .slice(0, 32);

// Bots and preview deployments can read the counts but don't change them.
const isCounted = (req) =>
  process.env.VERCEL_ENV === 'production' &&
  Boolean(req.headers['user-agent']) &&
  !BOTS.test(req.headers['user-agent']);

async function countVisitor(req, month) {
  const key = `visitors:${month}`;
  const add = isCounted(req) ? [['PFADD', key, visitorId(req, month)]] : [];
  const results = await redis([...add, ['PFCOUNT', key]]);
  return results[results.length - 1];
}

async function countView(req, post, day) {
  const key = `blog:views:${post}`;
  if (isCounted(req)) {
    const seen = `blog:seen:${post}:${visitorId(req, day)}`;
    const [isNew] = await redis([['SET', seen, '1', 'NX', 'EX', DAY_SECONDS]]);
    if (isNew) return (await redis([['INCR', key]]))[0];
  }
  return Number((await redis([['GET', key]]))[0]) || 0;
}

async function readAll(month) {
  const [visitors, views] = await redis([
    ['PFCOUNT', `visitors:${month}`],
    ['MGET', ...POST_IDS.map((id) => `blog:views:${id}`)],
  ]);
  return {
    visitors,
    views: Object.fromEntries(POST_IDS.map((id, i) => [id, Number(views[i]) || 0])),
  };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method not allowed' });
  }
  const { post } = req.query;
  if (post !== undefined && !POST_IDS.includes(post)) {
    return res.status(400).json({ error: 'unknown post' });
  }

  const day = new Date().toISOString().slice(0, 10);
  const month = day.slice(0, 7);
  try {
    if (req.method === 'GET') return res.status(200).json(await readAll(month));
    if (post) return res.status(200).json({ views: { [post]: await countView(req, post, day) } });
    return res.status(200).json({ visitors: await countVisitor(req, month) });
  } catch (error) {
    console.error('visits:', error);
    return res.status(503).json({ error: 'counts unavailable' });
  }
};
