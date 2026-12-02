import fs from 'node:fs';
import zlib from 'node:zlib';

const root = new URL('./', import.meta.url);
const payloads = fs.readdirSync(root).filter(name => /^payload-\d+\.txt$/.test(name)).sort();
if (payloads.length === 0) throw new Error('Missing site payload');
const base64 = payloads.map(name => fs.readFileSync(new URL(name, root), 'utf8')).join('');
const html = zlib.gunzipSync(Buffer.from(base64, 'base64'));
const output = new URL('public/', root);
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(new URL('index.html', output), html);
fs.copyFileSync(new URL('favicon.svg', root), new URL('favicon.svg', output));
console.log('Built campus defense demo');
