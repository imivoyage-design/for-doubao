import fs from 'node:fs';
import zlib from 'node:zlib';
const names=fs.readdirSync('.').filter(n=>/^payload-\d+\.txt$/.test(n)).sort();
if(!names.length)throw Error('Missing site payload');
const data=names.map(n=>fs.readFileSync(n,'utf8')).join('');
fs.mkdirSync('public',{recursive:true});
fs.writeFileSync('public/index.html',zlib.gunzipSync(Buffer.from(data,'base64')));
console.log('Built campus defense demo');
