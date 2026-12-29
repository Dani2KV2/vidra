// Desenează iconița și ecranul de pornire din vidra aplicației: npm run icons
import fs from 'node:fs';
import { serve, browser, root } from '../tests/server.mjs';
const ios = new URL('../ios/App/App/Assets.xcassets/', import.meta.url), srv = await serve(), b = await browser();
const pg = await b.newPage({ viewport: { width: 1024, height: 1024 } });
await pg.goto(srv.url + '#test');
const otter = await pg.evaluate(() => vidra.otter('ok'));
fs.mkdirSync(root + 'icons', { recursive: true });
const wave = (y, c) => `<path fill="${c}" d="M0 ${y}q64-46 128 0t128 0 128 0 128 0V512H0z"/>`;
// scale: cât de mare e desenul (varianta maskable lasă margini)
const art = scale => `<svg viewBox="0 0 512 512" style="position:absolute;inset:0;width:100%;height:100%"><rect width="512" height="512" fill="#0b4a5a"/><circle cx="256" cy="230" r="${215 * scale}" fill="#35a9bd"/><g transform="translate(256 250) scale(${scale}) translate(-256 -250)"><svg x="66" y="52" width="380" height="405">${otter}</svg></g>${wave(400, '#7fd0da')}${wave(432, '#ff6a48')}<path fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="m224 458-20 17 20 17m64-34 20 17-20 17"/></svg>`;
const shot = async (size, body, bg, files) => {
  await pg.setViewportSize({ width: size, height: size });
  await pg.setContent(`<body style="margin:0;background:${bg};height:100vh;position:relative;overflow:hidden">${body}</body>`);
  const png = await pg.screenshot({ type: 'png' });
  for (const f of files) fs.writeFileSync(f, png);
};
const ic = n => root + `icons/${n}.png`;
await shot(1024, art(1), '#0b4a5a', [new URL('AppIcon.appiconset/AppIcon-512@2x.png', ios)]);
for (const n of [180, 192, 512]) await shot(n, art(1), '#0b4a5a', [ic(n)]);
await shot(512, art(.8), '#0b4a5a', [ic('512-maskable')]);
await shot(2732, `<div style="position:absolute;width:620px;left:1056px;top:1036px">${otter}</div>`, '#0b4a5a', ['', '-1', '-2'].map(x => new URL(`Splash.imageset/splash-2732x2732${x}.png`, ios)));
await b.close(); srv.stop();
