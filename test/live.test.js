// Start the server first. BASE=https://your-app npm test
const test = require('node:test'), assert = require('node:assert'), WebSocket = require('ws');
const BASE = process.env.BASE || 'http://localhost:3000';

test('health', async () => assert.deepEqual(await (await fetch(BASE + '/api/health')).json(), { status: 'ok' }));

test('50 clients get the same balls, in order, with no gaps', async () => {
  const { matches: [m] } = await (await fetch(BASE + '/api/matches')).json();
  const results = await Promise.all(Array.from({ length: 50 }, () => new Promise((resolve, reject) => {
    const ws = new WebSocket(`${BASE.replace('http', 'ws')}/ws?matchId=demo&since=${m.seq}`), seqs = [];
    ws.on('error', reject);
    ws.on('message', d => {
      const b = JSON.parse(d);
      if (b.type === 'ball' && seqs.push(b.seq) === 3) { ws.close(); resolve(seqs); }
    });
  })));
  for (const seqs of results) assert.deepEqual(seqs, [m.seq + 1, m.seq + 2, m.seq + 3]);
});
