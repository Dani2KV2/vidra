// Rulează codul din fiecare lecție cu python3 și node și compară rezultatul cu răspunsul din lecție.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const dir = new URL('../public/', import.meta.url);
const src = ['py.js', 'js.js'].map(f => fs.readFileSync(new URL(f, dir), 'utf8')).join('\n');
const COURSES = new Function(src + ';return COURSES')();
let bad = 0, n = 0;
const fail = (...a) => { bad++; console.log('✗', ...a) };
const exec = (lang, code) => {
  const r = lang === 'py'
    ? spawnSync('python3', ['-I', '-c', code], { encoding: 'utf8', timeout: 5000 })
    : spawnSync('node', ['--input-type=module', '-e', code], { encoding: 'utf8', timeout: 5000 });
  if (r.error?.code === 'ENOENT') { console.error(`Lipsește ${lang === 'py' ? 'python3' : 'node'}`); process.exit(2) }
  return { out: (r.stdout || '').trimEnd(), err: (r.stderr || '').trim().split('\n').find(x => /Error/.test(x)) || '' };
};
for (const c of COURSES) c.units.forEach((u, i) => u.l.forEach((l, j) => l.e.forEach((e, k) => {
  const id = [c.id, i, j, k].join('-');
  n++;
  if (e.k === 'P' || e.k === 'C') {
    const want = e.k === 'P' ? e.a : e.e, r = exec(c.lang, e.k === 'P' ? e.c : e.sol);
    // la „ultimul număr” se cere doar ultimul rând
    if (r.out !== want && !(e.k === 'P' && r.out.split('\n').pop() === want)) fail(id, 'aștept', JSON.stringify(want), 'primesc', JSON.stringify(r.out), r.err);
  }
  if (e.k === 'F') {
    let b = 0;
    const code = e.c.replace(/___/g, () => e.a[b++]);
    if (b !== e.a.length) fail(id, 'numărul de spații libere nu se potrivește');
    const r = exec(c.lang, code);
    if (r.err) fail(id, r.err);
  }
  if (e.k === 'O') { const r = exec(c.lang, e.l.join('\n')); if (r.err) fail(id, r.err) }
  if (e.k === 'B' && !(e.n < e.c.split('\n').length)) fail(id, 'rândul greșit nu există');
  if (e.k === 'M' && new Set(e.p.map(x => x[1])).size !== e.p.length) fail(id, 'perechi cu același răspuns');
  if (e.k === 'Q' && new Set(e.o).size !== e.o.length) fail(id, 'variante identice');
})));
// sw.js trebuie să știe toate fișierele, altfel aplicația nu merge fără internet
const sw = fs.readFileSync(new URL('sw.js', dir), 'utf8').match(/FILES = \[([^]*?)\]/)[1].match(/'[^']+'/g).map(x => x.slice(1, -1));
const real = fs.readdirSync(dir, { recursive: true }).map(x => x.replaceAll('\\', '/')).filter(x => /\.\w+$/.test(x) && !/(^|\/)\./.test(x) && x !== 'sw.js').map(x => x === 'index.html' ? './' : x);
for (const f of real) if (!sw.includes(f)) fail('sw.js nu are', f);
for (const f of sw) if (!real.includes(f)) fail('sw.js cere un fișier lipsă:', f);
console.log(`${n} exerciții verificate, ${bad} probleme`);
process.exit(bad ? 1 : 0);
