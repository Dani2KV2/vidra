# Vidra învață cod

Aplicație iOS și web de învățat programare, în română: un traseu cu 48 de niveluri de Python și JavaScript, antrenamente, misiuni zilnice și un editor care rulează cod chiar pe telefon, fără internet.

## Pornire în browser
```bash
npm run dev
```
Apoi deschide http://localhost:8000.

## Pe iPhone, fără Mac
1. Pune proiectul într-un repository GitHub.
2. În GitHub: Actions → „IPA iOS” → Run workflow. La final descarci `Vidra-ipa`, care conține `Vidra.ipa`.
3. Instalează `Vidra.ipa` cu AltStore, SideStore sau Sideloadly, care îl semnează cu contul tău Apple. Cu un cont gratuit, semnătura ține 7 zile, apoi se reînnoiește din aceeași aplicație.

## Pe iPhone, cu Mac
Ai nevoie de Xcode 26 sau mai nou și de Node 24.
```bash
npm ci
npm run ios:sync
npm run ios:open
```
În Xcode: App → Signing & Capabilities → alege echipa ta, apoi apasă Run.

## App Store
Ai nevoie de Apple Developer Program. Schimbă întâi `ro.vidra.invatacod` cu un identificator al tău, în `capacitor.config.json` și în Xcode (Bundle Identifier).

## Ca pagină web
Pe GitHub Pages: o singură dată, Settings → Pages → Source → „GitHub Actions”. Apoi fiecare schimbare din `public/` ajunsă pe `main` se publică singură. Altfel, pune conținutul folderului `public/` pe orice server de fișiere statice, cu HTTPS. Pe iPhone: Safari → Partajare → „Adaugă pe ecranul principal”. După prima deschidere merge și fără internet.

## Verificare
```bash
npm run check   # răspunsurile din lecții și lista de fișiere offline
npm install && npx playwright install chromium
npm test        # și interfața, cap-coadă, plus funcțiile de telefon
```

Contextul pentru Claude Code este în `CLAUDE.md`. Componentele libere folosite și licențele lor sunt în `public/licenses/` și în aplicație, la Profil → Licențe.
