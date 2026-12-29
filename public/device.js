// Legătura cu telefonul: vibrații, memento zilnic, copie de siguranță a progresului și mers fără internet.
// În browser, fără Capacitor, funcțiile native nu fac nimic, iar aplicația merge la fel.
const Dev = (() => {
  const nat = !!window.Capacitor?.isNativePlatform?.();
  const P = nat ? window.Capacitor.Plugins : {};
  const KEY = 'vidra1', IDS = [...Array(14).keys()].map(i => 100 + i);
  const quiet = p => Promise.resolve(p).catch(() => {});

  // iOS poate goli localStorage, așa că în aplicație progresul are o copie în memoria nativă.
  let wait, last;
  const flush = () => { clearTimeout(wait); if (last != null && P.Preferences) { const value = last; last = null; quiet(P.Preferences.set({ key: KEY, value })) } };
  const store = json => { if (!nat) return; last = json; clearTimeout(wait); wait = setTimeout(flush, 400) };
  const load = async () => {
    if (!P.Preferences) return null;
    const late = new Promise(r => setTimeout(r, 1500, null));
    try { return JSON.parse((await Promise.race([P.Preferences.get({ key: KEY }), late]))?.value || 'null') } catch { return null }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush() });

  const buzz = kind => { if (P.Haptics) quiet(kind === 'tap' ? P.Haptics.impact({ style: 'LIGHT' }) : P.Haptics.notification({ type: kind === 'ok' ? 'SUCCESS' : 'ERROR' })) };

  // Mementourile se pun pentru 14 zile și se refac la fiecare folosire: cine a învățat azi nu mai e anunțat azi,
  // iar cine nu mai deschide aplicația nu e sâcâit la nesfârșit.
  const plan = ({ at, done, streak }, now = new Date) => {
    const [h, m] = at.split(':').map(Number);
    return IDS.flatMap((id, i) => {
      const d = new Date(now); d.setDate(d.getDate() + i); d.setHours(h, m, 0, 0);
      if (d - now < 60e3 || (i === 0 && done)) return [];
      const alive = streak > 0 && i === (done ? 1 : 0);
      return [{ id, title: alive ? 'Seria ta te așteaptă' : 'Hai pe râu, câteva minute',
        body: alive ? `Ai o serie de ${streak === 1 ? '1 zi' : streak + (streak % 100 > 0 && streak % 100 < 20 ? '' : ' de') + ' zile'}. Un nivel scurt o ține în viață.` : 'Vidra te așteaptă la următorul nivel de cod.',
        schedule: { at: d } }];
    });
  };
  let line = Promise.resolve();
  const remind = o => { const N = P.LocalNotifications; if (N) line = line.then(async () => {
    await N.cancel({ notifications: IDS.map(id => ({ id })) });
    const notifications = o.on ? plan(o) : [];
    if (notifications.length) await N.schedule({ notifications });
  }).catch(() => {}); return line };
  const allow = async () => { try { return (await P.LocalNotifications.requestPermissions()).display === 'granted' } catch { return false } };

  if (nat) quiet(P.Keyboard?.setAccessoryBarVisible({ isVisible: true }));
  else if ('serviceWorker' in navigator && !window.claude && location.hash !== '#test') quiet(navigator.serviceWorker.register('sw.js'));
  return { nat, store, load, buzz, plan, remind, allow };
})();
