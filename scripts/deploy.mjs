// npm run deploy
// 1. checks the code  2. bumps the app version  3. deploys hosting + database rules  4. verifies the database and the live site
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const read = f => readFileSync(f, 'utf8');
const fail = msg => { console.error('\n✗ ' + msg); process.exit(1); };
const step = msg => console.log('\n▸ ' + msg);

step('Checking the code');
try {
  for (const m of read('index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1]);
  for (const f of ['cards.js', 'online.js', 'sw.js', 'firebase-config.js']) new Function(read(f));
  JSON.parse(read('database.rules.json')); JSON.parse(read('firebase.json')); JSON.parse(read('manifest.json'));
} catch (e) { fail('Syntax error: ' + e.message); }
const dbUrl = read('firebase-config.js').match(/databaseURL:\s*"([^"]+)"/)?.[1];
if (!dbUrl) fail('databaseURL is missing in firebase-config.js');
console.log('  OK');

step('Checking the cards (no answer may appear twice in a language)');
const W = new Function(read('cards.js') + ';return W')();
for (const lang of ['sv', 'en', 'es']) {
  const seen = new Map(); let n = 0;
  for (const level of Object.keys(W)) for (const [cipher, answer] of W[level][lang]) {
    const key = answer.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
    if (!cipher || !key) fail(`Empty card in ${lang}/${level}`);
    if (seen.has(key)) fail(`"${answer}" is in both ${lang}/${seen.get(key)} and ${lang}/${level}`);
    seen.set(key, level); n++;
  }
  console.log(`  ${lang}: ${n} unique cards`);
}

step('Bumping the app version (installed phones will be offered the update)');
const before = read('sw.js');
const m = before.match(/decrypted-v(\d+)\.(\d+)\.(\d+)/);
if (!m) fail('No VERSION found in sw.js');
const version = `decrypted-v${m[1]}.${m[2]}.${+m[3] + 1}`;
writeFileSync('sw.js', before.replace(m[0], version));
console.log('  ' + m[0] + ' → ' + version);

step('Deploying hosting and database rules');
try { execSync('firebase deploy --only hosting,database', { stdio: 'inherit' }); }
catch { writeFileSync('sw.js', before); fail('Deploy failed. Version restored. Logged in? Run: firebase login'); }

step('Testing the database');
const call = (path, method = 'GET', body) => fetch(`${dbUrl}/${path}`, { method, body: body && JSON.stringify(body) });
const room = 'rooms/ZZ' + Array.from({ length: 2 }, () => 'QXZJ'[Math.floor(Math.random() * 4)]).join('');
let bad = 0;
const check = (ok, label) => { console.log(`  ${ok ? '✓' : '✗'} ${label}`); if (!ok) bad++; };
if ((await call(room + '.json').then(r => r.json())) !== null) fail('Test room name is in use, run again.');
check((await call(room + '.json', 'PUT', { state: { phase: 'lobby' } })).ok, 'a room can be created');
check((await call(room + '.json').then(r => r.json()))?.state?.phase === 'lobby', 'a room can be read');
check((await call(room + '.json', 'DELETE')).ok, 'a room can be deleted');
check((await call('.json')).status === 401, 'the whole database cannot be read');
check((await call('rooms.json')).status === 401, 'rooms cannot be listed');

step('Checking the live site');
const site = 'https://' + JSON.parse(read('firebase.json')).hosting.site + '.web.app';
// the CDN can need a few seconds after a release, so try again before calling it a failure
const eventually = async test => {
  for (let i = 0; i < 10; i++) {
    if (await test().catch(() => false)) return true;
    await new Promise(r => setTimeout(r, 3000));
  }
  return false;
};
const live = f => fetch(`${site}/${f}`, { cache: 'no-store' }).then(r => r.text());
check(await eventually(async () => (await live('sw.js')).includes(version)), `${site} serves ${version}`);
check(await eventually(async () => (await live('online.js')) === read('online.js')), 'online.js is up to date');

if (bad) fail(bad + ' check(s) failed.');
console.log('\n✓ Deployed: ' + site + '\n  Remember to commit sw.js and your changes to git.');
