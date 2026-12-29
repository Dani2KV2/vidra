// Verifică ce ține de telefon: puntea iOS (simulată), mersul fără internet, motorul de cod de rezervă și aspectul.
import { serve, browser } from './server.mjs';
const b = await browser(), errs = [];
const ok = (c, m) => { if (!c) errs.push(m) };
const phone = { viewport: { width: 390, height: 780 }, reducedMotion: 'reduce' };
const start = async pg => { await pg.fill('#onm', 'Test'); await pg.click('[data-a=go]') };
const go = async (name, f) => { try { await f() } catch (e) { errs.push(`${name}: ${String(e).split('\n')[0]}`) } };

// un iPhone simulat: aceleași apeluri pe care le face puntea Capacitor
const native = async (saved, grant = true) => {
  const cx = await b.newContext(phone);
  await cx.addInitScript(([saved, grant]) => {
    const log = window.__log = [], call = (n, r) => o => { log.push([n, o]); return Promise.resolve(r) };
    window.Capacitor = { isNativePlatform: () => true, Plugins: {
      Preferences: { get: call('get', { value: saved }), set: call('set') },
      Haptics: { impact: call('impact'), notification: call('notification') },
      LocalNotifications: { cancel: call('cancel'), schedule: call('schedule'), requestPermissions: call('ask', { display: grant ? 'granted' : 'denied' }) },
      Keyboard: { setAccessoryBarVisible: call('bar') } } };
  }, [saved, grant]);
  const pg = await cx.newPage(); pg.setDefaultTimeout(8000);
  pg.on('pageerror', e => errs.push('nativ: ' + e));
  return pg;
};
const calls = (pg, n) => pg.evaluate(n => __log.filter(x => x[0] === n).map(x => x[1]), n);

const testNative = async srv => {
  let pg = await native(null);
  await pg.goto(srv.url + '#test'); await start(pg);
  await pg.evaluate(() => vidra.A.tab('me'));
  await pg.click('[data-a=rem]'); await pg.waitForSelector('#remt');
  let s = (await calls(pg, 'schedule')).at(-1).notifications;
  ok(s.length === 13 || s.length === 14, `memento: ${s.length} notificări, nu 13-14`);
  ok(s.every(x => new Date(x.schedule.at) > Date.now()), 'memento în trecut');
  await pg.fill('#remt', '07:05'); await pg.waitForTimeout(50);
  s = (await calls(pg, 'schedule')).at(-1).notifications;
  ok(s.every(x => { const d = new Date(x.schedule.at); return d.getHours() === 7 && d.getMinutes() === 5 }), 'ora mementoului nu se schimbă');
  await pg.click('[data-a=tog][data-v=hap]');
  const h0 = (await calls(pg, 'notification')).length;
  await pg.evaluate(() => { vidra.A.play('py-0-0') });
  await pg.click('#chk'); await pg.click('[data-a=sel][data-v="0"]'); await pg.click('#chk');
  ok((await calls(pg, 'notification')).length === h0, 'vibrează deși e oprit');
  await pg.evaluate(() => { vidra.A.end(); vidra.A.tog('hap'); vidra.A.play('py-0-0') });
  await pg.click('#chk'); await pg.click('[data-a=sel][data-v="1"]'); await pg.click('#chk');
  ok((await calls(pg, 'notification')).at(-1)?.type === 'ERROR', 'nu vibrează la greșeală');
  await pg.waitForTimeout(600);
  ok(JSON.parse((await calls(pg, 'set')).at(-1).value).name === 'Test', 'progresul nu ajunge în memoria nativă');
  // plan: azi e făcut, deci primul memento e mâine și pomenește seria
  const p = await pg.evaluate(() => Dev.plan({ at: '18:30', done: true, streak: 3 }, new Date(2027, 0, 5, 10)).map(x => [new Date(x.schedule.at).getDate(), x.body]));
  ok(p.length === 13 && p[0][0] === 6 && /3 zile/.test(p[0][1]) && !/zile/.test(p[1][1]), 'plan greșit după o zi învățată');
  const late = await pg.evaluate(() => Dev.plan({ at: '18:30', done: false, streak: 3 }, new Date(2027, 0, 5, 20)).map(x => x.body));
  ok(late.length === 13 && !/zile/.test(late[0]), 'promite o serie deja pierdută');
  await pg.evaluate(() => vidra.A.wipe()); await pg.waitForTimeout(50);
  ok((await pg.evaluate(() => __log.filter(x => x[0] === 'cancel' || x[0] === 'schedule').at(-1)[0])) === 'cancel', 'mementourile rămân după ștergere');
  await pg.context().close();

  // iOS a golit localStorage: progresul revine din memoria nativă
  pg = await native(JSON.stringify({ v: 1, u: 5, reset: 0, on: true, name: 'Ana', xp: 120, done: { 'py-0-0': 3 }, days: {} }), false);
  await pg.goto(srv.url + '#test'); await pg.waitForSelector('nav');
  ok(await pg.evaluate(() => vidra.S.xp === 120 && vidra.S.remAt === '18:30'), 'progresul nativ nu se încarcă');
  await pg.evaluate(() => vidra.A.tab('me')); await pg.click('[data-a=rem]');
  await pg.waitForSelector('text=Notificările sunt oprite');
  ok(!(await pg.evaluate(() => vidra.S.rem)), 'memento pornit fără permisiune');
  await pg.click('[data-a=lic]'); await pg.waitForFunction(() => /Skulpt[^]*Open Font License[^]*Drifty/i.test(document.querySelector('#lict')?.textContent));
  await pg.context().close();
};

const testOffline = async () => {
  const srv = await serve(), cx = await b.newContext(phone), pg = await cx.newPage(); pg.setDefaultTimeout(15000);
  await pg.goto(srv.url); await start(pg);
  await pg.evaluate(() => navigator.serviceWorker.ready);
  await pg.waitForFunction(() => navigator.serviceWorker.controller);
  srv.stop();
  await pg.reload(); await pg.click('nav [data-v=code]');
  await pg.fill('#edt', 'print(6 * 7)'); await pg.click('#go');
  await pg.waitForFunction(() => /42/.test(document.querySelector('#res')?.textContent));
  ok(await pg.evaluate(() => document.fonts.load('800 20px "Baloo 2"', 'ș').then(f => f.length > 0)), 'fonturile lipsesc fără internet');
  ok(!(await pg.locator('[data-a=rem]').count()), 'mementoul apare în browser');
  await cx.close();
};

const testRunner = async () => {
  // blob-urile interzise: motorul trebuie să treacă pe eval
  const srv = await serve({ '/runner.js': "script-src 'self' 'unsafe-eval'" }), cx = await b.newContext(phone), pg = await cx.newPage();
  await pg.goto(srv.url + '#test');
  const r = await pg.evaluate(async () => [await vidra.run('js', 'console.log(2 + 3)'), await vidra.run('py', 'import math\nprint(math.sqrt(49))'), await vidra.run('py', 'print(x)'), await vidra.run('js', 'let a = ;')]);
  ok(r[0].out === '5\n' && !r[0].err, 'eval, JS: ' + JSON.stringify(r[0])); ok(/^7(\.0)?\n$/.test(r[1].out), 'eval, Python: ' + JSON.stringify(r[1]));
  ok(/not defined/.test(r[2].err) && r[3].err, 'eval, erori: ' + JSON.stringify(r.slice(2)));
  await cx.close(); srv.stop();
};

const testLook = async srv => {
  for (const colorScheme of ['light', 'dark']) {
    const pg = await native(null); await pg.setViewportSize({ width: 360, height: 640 }); await pg.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await pg.goto(srv.url + '#test'); await start(pg);
    const bg = await pg.evaluate(() => getComputedStyle(document.body).backgroundColor);
    ok(bg === (colorScheme === 'dark' ? 'rgb(11, 31, 39)' : 'rgb(255, 255, 255)'), `tema ${colorScheme}: fundal ${bg}`);
    await pg.evaluate(() => { vidra.S.rem = true });
    for (const t of ['path', 'train', 'code', 'me']) {
      await pg.evaluate(t => vidra.A.tab(t), t);
      const w = await pg.evaluate(() => { const m = document.querySelector('main'); return m.scrollWidth - m.clientWidth });
      ok(w <= 0, `${t}, ${colorScheme}: prea lat cu ${w}px la 360`);
    }
    await pg.context().close();
  }
};

const srv = await serve();
await Promise.all([go('nativ', () => testNative(srv)), go('offline', testOffline), go('motor', testRunner), go('aspect', () => testLook(srv))]);
srv.stop(); await b.close();
console.log(`telefon: ${errs.length} erori`); errs.forEach(e => console.log('✗', e));
process.exit(errs.length ? 1 : 0);
