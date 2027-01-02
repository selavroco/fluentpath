import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const baseDir = (() => { const p = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); return p.endsWith(path.sep) ? p : p + path.sep; })();
let failed = false;
function run(cmd, args, label) {
  try { execFileSync(cmd, args, { cwd: baseDir, stdio: 'pipe' }); console.log('PASS', label); }
  catch (e) { failed = true; console.log('FAIL', label, String(e.stderr || e.message).slice(0, 400)); console.log(String(e.stdout || '').slice(-2000)); }
}
for (const f of ['app.js', 'server.js', 'admin.js', 'sw.js', 'xray.js', 'data.js']) run('node', ['--check', f], 'syntax ' + f);
const app = fs.readFileSync(baseDir + 'app.js', 'utf8');
const i = app.indexOf('var TR =');
const j = app.indexOf('var CURRENT_LANG', i);
const ctx = {};
vm.runInNewContext(app.slice(i, j) + ';this.TR=TR;', ctx);
function flat(o, pre = '') { const out = {}; for (const k of Object.keys(o)) { const v = o[k], key = pre ? pre + '.' + k : k; if (v && typeof v === 'object') Object.assign(out, flat(v, key)); else out[key] = v; } return out; }
const en = flat(ctx.TR.en), langs = ['ru', 'uz'].map(l => flat(ctx.TR[l]));
langs.forEach((cur, idx) => {
  const miss = Object.keys(en).filter(k => !(k in cur));
  const empty = Object.entries(cur).filter(([, v]) => !String(v).trim()).map(([k]) => k);
  if (miss.length || empty.length) { failed = true; console.log('FAIL i18n', ['ru','uz'][idx], 'missing', miss.slice(0, 10), 'empty', empty.slice(0, 10)); }
  else console.log('PASS i18n parity', ['ru','uz'][idx], Object.keys(en).length, 'keys');
});
const html = fs.readFileSync(baseDir + 'index.html', 'utf8');
const brandBad = /Fluentpath/i.test((html.match(/<title>[^<]*<\/title>/) || [''])[0]) || /Fluentpath/i.test((html.match(/property="og:title" content="[^"]*"/) || [''])[0]);
if (brandBad) { failed = true; console.log('FAIL brand title/og contains Fluentpath'); } else console.log('PASS brand title/og');
if (!html.includes('rel="manifest"')) { failed = true; console.log('FAIL manifest link'); } else console.log('PASS manifest link');
const sw = fs.readFileSync(baseDir + 'sw.js', 'utf8'), tags = new Set([...html.matchAll(/\?v=([\d-]+)/g), ...sw.matchAll(/\?v=([\d-]+)/g)].map(m => m[1]));
const coreMissing = [...sw.matchAll(/'((?:assets|[a-z]+\.(?:js|css|html))[^'?]*)/g)].map(m => m[1]).filter(f => !fs.existsSync(baseDir + f));
if (tags.size !== 1 || coreMissing.length) { failed = true; console.log('FAIL one asset version, all cached files exist', [...tags], coreMissing); } else console.log('PASS one asset version, all cached files exist');
run('node', ['scripts/check-learning.mjs'], 'learning scenarios (data, scoring, persistence, wiring)');
run('node', ['scripts/check-xray.mjs'], 'Essay X-Ray rules (catches, no false alarms, drills)');
run('node', ['scripts/check-seo.mjs'], 'SEO pages (canonical, hreflang, sitemap, robots)');
run('node', ['scripts/check-pricing.mjs'], 'monetization honesty (no fake discounts/guarantees/proof)');
console.log(failed ? 'RESULT: FAIL' : 'RESULT: PASS');
process.exit(failed ? 1 : 0);
