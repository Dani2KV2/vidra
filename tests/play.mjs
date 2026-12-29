// Joacă toate nivelurile prin interfață, într-un ecran de telefon.
import { serve, browser } from './server.mjs';
const srv = await serve(), b = await browser();
const errs = [];
let n = 0, code = 0;
// fiecare curs se joacă în pagina lui, în același timp
const course = async nr => {
  const pg = await b.newPage({ viewport: { width: 390, height: 780 }, reducedMotion: 'reduce' });
  pg.setDefaultTimeout(10000);
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(srv.url + '#test');
  await pg.fill('#onm', 'Test');
  await pg.click('[data-a=go]');
  const ids = await pg.evaluate(() => COURSES.map(c => [c.id, vidra.flat(c).map(x => x.id)]));
  for (const [c, ls] of [ids[nr]]) {
    await pg.evaluate(c => vidra.A.course(c), c);
    for (const id of ls) {
      await pg.click(`[data-a=node][data-v="${id}"]`);
      await pg.click('[data-a=play]');
      for (let i = 0; i < 60; i++) {
        const st = await pg.evaluate(() => { const L = vidra.L; return L && !L.end2 ? { e: vidra.exo(L.q[L.i]), s: L.s } : null });
        if (!st) break;
        const { e, s } = st;
        if (e.k === 'Q') await pg.click('[data-a=sel][data-v="0"]');
        if (e.k === 'B') await pg.click(`[data-a=sel][data-v="${e.n}"]`);
        if (e.k === 'F') { const used = []; for (const a of e.a) { const k = s.pool.findIndex((x, i) => x === a && !used.includes(i)); used.push(k); await pg.click(`[data-a=put][data-v="${k}"]`) } }
        if (e.k === 'O') for (const k of e.l.keys()) await pg.click(`[data-a=pck][data-v="${k}"]`);
        if (e.k === 'M') for (const k of e.p.keys()) { await pg.click(`[data-v="a${k}"]`); await pg.click(`[data-v="b${k}"]`) }
        if (e.k === 'P') await pg.fill('#ans', e.a);
        if (e.k === 'C') await pg.fill('#cx', e.sol);
        if (e.k !== 'M') await pg.click('#chk');
        if (e.k !== 'T') await pg.click('[data-a=next]', { timeout: 30000 });
      }
      const stars = await pg.evaluate(id => vidra.S.done[id], id);
      if (stars !== 3) { errs.push(`${id}: ${stars} stele, nu 3`) }
      n++;
      await pg.click('.full .btn');
      if (await pg.locator('.ovl').count()) await pg.click('[data-a=close]');
    }
  }
  for (const t of ['path', 'train', 'code', 'me']) {
    await pg.evaluate(t => vidra.A.tab(t), t);
    const w = await pg.evaluate(() => document.querySelector('main').scrollWidth - document.querySelector('main').clientWidth);
    if (w > 0) errs.push(`ecranul ${t} e prea lat cu ${w}px`);
  }
  return ids.length;
};
const safe = nr => course(nr).catch(e => { errs.push(String(e)); return 0 });
const total = 2;
if (Math.max(...await Promise.all([...Array(total).keys()].map(safe))) > total) errs.push('există cursuri nejucate: mărește total');
console.log(`${n} niveluri terminate, ${errs.length} erori`);
errs.forEach(e => console.log('✗', e));
if (errs.length) code = 1;
await b.close(); srv.stop(); process.exit(code);
