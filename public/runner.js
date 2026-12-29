// Rulează cod Python (Skulpt) sau JavaScript într-un worker, separat de interfață.
// Skulpt 1.2.0 (skulpt.org), licență MIT/PSF.
// Codul este încărcat prin importScripts pe un blob, ca să nu depindă de eval.
// Unde blob-ul nu e permis (unele WebView-uri), rămâne eval-ul original, păstrat înainte ca Skulpt să primească altul.
const direct = self.eval;
let blobs = true;
const load = src => {
  if (!blobs) return void direct(src);
  const u = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
  try { importScripts(u) } finally { URL.revokeObjectURL(u) }
};
try { load('self.__blob = 1') } catch {}
blobs = self.__blob === 1;
self.window = self;
let pyReady = false;
function initPy() {
  if (pyReady) return;
  importScripts('skulpt.min.js', 'stdlib.js');
  // Skulpt produce un text JS și îl evaluează; îl trecem prin blob.
  self.eval = src => {
    const m = src.match(/([\w$.]+)\s*;\s*$/);
    if (!m) throw new Error('modul necunoscut');
    self.__v = undefined;
    load('self.__v = (function(){' + src.slice(0, m.index) + '\nreturn ' + m[1] + ';})();');
    return self.__v;
  };
  pyReady = true;
}
const show = (v, top) => {
  if (typeof v === 'string') return top ? v : "'" + v + "'";
  if (typeof v === 'function') return '[Function]';
  if (Array.isArray(v)) return '[ ' + v.map(x => show(x)).join(', ') + ' ]';
  if (v && typeof v === 'object') return v instanceof Error ? String(v) : '{ ' + Object.entries(v).map(([k, x]) => k + ': ' + show(x)).join(', ') + ' }';
  return Object.is(v, -0) ? '-0' : String(v);
};
self.onmessage = async ({ data: { id, lang, code, stdin } }) => {
  let out = '', input = (stdin || '').split('\n');
  const write = t => { if (out.length < 20000) out += t };
  const done = err => postMessage({ id, out, err });
  try {
    if (lang === 'py') {
      initPy();
      Sk.configure({
        output: write, __future__: Sk.python3, execLimit: 4000,
        inputfun: () => input.length ? input.shift() : '', inputfunTakesPrompt: true,
        read: f => { if (!Sk.builtinFiles.files[f]) throw 'lipsește ' + f; return Sk.builtinFiles.files[f] }
      });
      await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
    } else {
      const con = (...a) => write(a.map(x => show(x, true)).join(' ') + '\n');
      self.console = { log: con, error: con, warn: con, info: con };
      self.__f = null;
      self.onerror = e => { self.__e = e; return true };
      load('self.__f = async () => {\n' + code + '\n};');
      if (!self.__f) throw new SyntaxError('codul nu poate fi citit; verifică parantezele și ghilimelele');
      await self.__f();
    }
    done(null);
  } catch (e) { done((e && e.toString ? e.toString() : String(e)).replace(/Failed to execute 'importScripts' on 'WorkerGlobalScope': /, '')) }
};
postMessage({ ready: true });
