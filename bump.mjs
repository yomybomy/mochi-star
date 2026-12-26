// 앱 파일 목록과 버전을 service-worker.js에 써 넣는다. 사용법: node bump.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const ls = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? ls(d + '/' + e.name) : [d + '/' + e.name]);
const files = ['index.html', 'style.css', 'app.js', 'manifest.webmanifest', ...['js', 'icons', 'assets'].flatMap(ls)].filter(f => !/\.txt$|\/\./.test(f)).sort();
const h = createHash('sha256');
for (const f of files) h.update(f).update(readFileSync(f));
const ver = h.digest('hex').slice(0, 10);
let s = readFileSync('service-worker.js', 'utf8');
s = s.replace(/const VERSION = .*;/, `const VERSION = '${ver}';`).replace(/const FILES = \[[\s\S]*?\];/, `const FILES = ${JSON.stringify(['./', ...files], null, 2)};`);
writeFileSync('service-worker.js', s);
console.log('버전', ver, '파일', files.length + 1);
