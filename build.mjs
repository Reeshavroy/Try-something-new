import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const encoded = readFileSync(new URL('./site.html.gz.b64', import.meta.url), 'utf8').replace(/\s+/g, '');
const html = gunzipSync(Buffer.from(encoded, 'base64'));

if (!html.subarray(0, 15).toString('utf8').toLowerCase().includes('<!doctype html')) {
  throw new Error('Recovered AXOM source is not a valid HTML document.');
}

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
if (existsSync('photo.jpg')) copyFileSync('photo.jpg', 'dist/photo.jpg');
console.log(`Built AXOM Workshop Intelligence: ${html.length.toLocaleString()} bytes.`);
