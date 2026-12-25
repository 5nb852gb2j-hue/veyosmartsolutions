import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';
import { key } from './indexnow-key.mjs';

const origin = 'https://veyosmartsolutions.com';
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const previousArg = args.indexOf('--previous');
const previous = previousArg === -1 ? null : resolve(args[previousArg + 1]);
const dist = resolve('dist');

async function sitemapUrls(dir) {
  const files = (await readdir(dir)).filter(name => /^sitemap-\d+\.xml$/.test(name));
  if (!files.length) throw new Error('Geen sitemap gevonden in ' + dir);
  const urls = new Set();
  for (const file of files) {
    const xml = await readFile(join(dir, file), 'utf8');
    for (const [, value] of xml.matchAll(/<loc>(.*?)<\/loc>/gs)) {
      const url = new URL(value.replaceAll('&amp;', '&'));
      if (url.origin !== origin || url.search || url.hash) {
        throw new Error('Onverwachte sitemap-URL: ' + value);
      }
      urls.add(url.href);
    }
  }
  if (!urls.size) throw new Error('Lege sitemap: ' + dir);
  return urls;
}

async function signature(dir, url) {
  const path = new URL(url).pathname.replace(/^\//, '');
  const file = path.endsWith('/') || path === '' ? join(dir, path, 'index.html') : join(dir, path);
  const html = await readFile(file, 'utf8');
  const hash = createHash('sha256').update(html);
  // Detect changes to local images and other referenced static assets, even if their URL is unchanged.
  const assets = new Set();
  for (const [, value] of html.matchAll(/\b(?:src|srcset|href)=["']([^"']+)["']/gi)) {
    for (const candidate of value.split(',')) {
      const ref = candidate.trim().split(/\s+/)[0];
      if (/^\/(?:images|_astro)\//.test(ref)) assets.add(ref);
    }
  }
  for (const asset of [...assets].sort()) {
    hash.update(asset);
    hash.update(await readFile(join(dir, asset.split(/[?#]/)[0])));
  }
  return hash.digest('hex');
}

const current = await sitemapUrls(dist);
const old = previous ? await sitemapUrls(previous) : new Set();
const changed = [];
for (const url of current) {
  if (!old.has(url) || await signature(dist, url) !== await signature(previous, url)) changed.push(url);
}
for (const url of old) if (!current.has(url)) changed.push(url);
console.log(`${changed.length} nieuwe, gewijzigde of verwijderde URL's:`);
for (const url of changed) console.log(url);
if (dryRun || !changed.length) process.exit(0);

// Never notify Bing about a deployment that is not yet live.
const sha = (await readFile(join(dist, 'seo-deployment.txt'), 'utf8')).trim();
if (!/^[a-f0-9]{40}$/i.test(sha)) throw new Error('Onbekende build-commit.');
const deadline = Date.now() + 8 * 60_000;
let ready = false;
while (Date.now() < deadline) {
  try {
    const r = await fetch(`${origin}/seo-deployment.txt?check=${Date.now()}`, {
      cache: 'no-store', signal: AbortSignal.timeout(15_000),
    });
    if (r.ok && (await r.text()).trim() === sha) { ready = true; break; }
  } catch (error) {
    console.log('Deployment nog niet bereikbaar:', error.message);
  }
  console.log('Wachten op Cloudflare…');
  await sleep(15_000);
}
if (!ready) throw new Error('De juiste commit is nog niet live. Start IndexNow later opnieuw.');
const keyLocation = `${origin}/${key}.txt`;
const verification = await fetch(keyLocation, { signal: AbortSignal.timeout(15_000) });
if (!verification.ok || (await verification.text()).trim() !== key) {
  throw new Error('De publieke IndexNow-sleutel is niet bereikbaar.');
}
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList: changed }),
  signal: AbortSignal.timeout(30_000),
});
if (![200, 202].includes(response.status)) {
  throw new Error(`IndexNow HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
}
console.log(`IndexNow heeft de melding ontvangen (HTTP ${response.status}). Indexering is niet gegarandeerd.`);
