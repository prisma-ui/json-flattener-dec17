import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const name = readdirSync('/input')[0];
const rows = JSON.parse(readFileSync('/input/' + name, 'utf8'));
const columns = new Set();
const flat = new Array(rows.length);
function walk(obj, prefix, out) {
  for (const key of Object.keys(obj)) {
    const v = obj[key];
    const col = prefix ? prefix + '.' + key : key;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, col, out);
    } else {
      columns.add(col);
      out.set(col, v === null ? '' : Array.isArray(v) ? JSON.stringify(v) : typeof v === 'string' ? v : String(v));
    }
  }
}
for (let i = 0; i < rows.length; i++) {
  const out = new Map();
  walk(rows[i], '', out);
  flat[i] = out;
}
const header = [...columns].sort();
const NEEDS = /[",\n\r]/;
const escCache = new Map();
function esc(s) {
  let r = escCache.get(s);
  if (r === undefined) {
    r = NEEDS.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
    if (escCache.size < 65536) escCache.set(s, r);
  }
  return r;
}
const lines = new Array(rows.length + 1);
lines[0] = header.map(esc).join(',');
for (let i = 0; i < rows.length; i++) {
  const out = flat[i];
  const cells = new Array(header.length);
  for (let j = 0; j < header.length; j++) {
    const v = out.get(header[j]);
    cells[j] = v === undefined ? '' : esc(v);
  }
  lines[i + 1] = cells.join(',');
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.replace(/\.in$/, '') + '.out', lines.join('\n') + '\n');
