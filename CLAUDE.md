# Vidra învață cod

Aplicație de învățat Python și JavaScript, în română, pentru iPhone: pachet iOS prin Capacitor 9 sau pagină web (Safari → ecranul principal).
Fără build, fără framework, fără server propriu: fișierele din `public/` sunt chiar aplicația.

## Comenzi
- `npm run dev`: pornește aplicația pe http://localhost:8000. Nu merge deschisă ca `file://`, fiindcă folosește un Web Worker.
- `npm run check`: rulează codul din toate lecțiile cu `python3` și `node` și compară cu răspunsurile. Rapid, fără dependențe npm.
- `npm test`: `check`, apoi joacă toate cele 48 de niveluri în Chromium (`play.mjs`) și verifică funcțiile de telefon (`device.mjs`). Prima dată: `npm install && npx playwright install chromium`, sau `CHROME=/cale/chrome npm test`.
- `npm run ios:sync`: copiază `public/` în proiectul Xcode. Cere Node 24. Se rulează după orice schimbare, înainte de build.
- `npm run icons`: regenerează iconițele și ecranul de pornire din desenul vidrei.

Rulează `npm run check` după orice schimbare în lecții și `npm test` după orice schimbare în `index.html`, `runner.js`, `device.js` sau `sw.js`.

## Structură
- `public/index.html`: stiluri, desene SVG, stare, ecrane și logică.
- `public/py.js`, `public/js.js`: cursurile (32 + 16 niveluri). `py.js` definește și funcțiile T, Q, F, O, B, P, M, C.
- `public/runner.js`: worker care rulează codul scris de utilizator. JavaScript direct, Python prin Skulpt.
- `public/skulpt.min.js`, `public/stdlib.js`: Skulpt 1.2.0 și o parte din biblioteca lui standard. Nu se editează.
- `public/device.js`: obiectul `Dev`: vibrații, memento zilnic, copia nativă a progresului, pornirea service worker-ului. Fără Capacitor nu face nimic.
- `public/sw.js`: mersul fără internet în browser. Orice fișier nou din `public/` trebuie trecut în `FILES`.
- `public/licenses/`: licențele componentelor, afișate în Profil → Licențe. Trebuie să rămână în aplicație.
- `ios/`: proiectul Xcode. `ios/App/App/public` și `CapApp-SPM/Package.swift` sunt generate, nu se editează.
- `.github/workflows/ios.yml`: construiește un IPA nesemnat pe un Mac Intel de la GitHub, cu Xcode 26. Cele ARM (`xcode-27`, `macos-26`) stăteau la coadă și jobul pica.
- Capacitor e fixat la 9.1.1: de la 9.2.0 folosește API-uri iOS 27.1 și cere Xcode 27.
- `.github/workflows/pages.yml`: publică `public/` pe GitHub Pages la fiecare schimbare de pe `main`.

## Formatul lecțiilor
`T` teorie, `Q` grilă (prima variantă e cea corectă, se amestecă la afișare), `F` completează `___`, `O` ordonează rândurile, `B` găsește rândul greșit (numărat de la 0), `P` scrie rezultatul, `M` potrivește perechi, `C` scrie cod.
- `C(titlu, cerință, cod de pornire, rezultat așteptat, soluție, [regex-uri obligatorii], indiciu)`
- În texte, `|cod|` devine cod în linie, deci caracterul `|` nu poate apărea altfel.
- La `O` trebuie să existe o singură ordine corectă.
- Al patrulea nivel din fiecare unitate este proiectul (`proj:1`).
- ID-ul unui nivel este `curs-unitate-nivel`, de exemplu `py-3-1`. Progresul salvat depinde de el: adaugă la final, nu reordona.

## Stare
- Totul stă în obiectul `S`, salvat în `localStorage` sub cheia `vidra1`. Schimbările de format trebuie să citească și datele vechi.
- În Claude, `window.claude.use('db' | 'user' | 'sample')` sincronizează progresul și dă explicațiile. În afara lui Claude acestea lipsesc, iar aplicația trebuie să meargă la fel fără ele.
- Cu `#test` în adresă, `window.vidra` expune starea și acțiunile pentru teste.

- În aplicația iOS, `S` are și o copie în Preferences, fiindcă iOS poate goli `localStorage`. La pornire cele două se unesc cu `merge`.
- Mementoul (`S.rem`, `S.remAt`) se programează pe 14 zile și se reface la pornire, la revenirea în aplicație și după fiecare nivel.

## Limitele motorului Python
Skulpt acoperă lecțiile, dar nu tot Python 3: fără fișiere, fără pip, bibliotecă standard redusă (random, math, datetime, json, re, collections, itertools, functools și altele, vezi `stdlib.js`). O buclă infinită este oprită după câteva secunde.

## Reguli
- Textele interfeței sunt în română, cu diacritice (ș și ț cu virgulă).
- Numele, personajul, grafica și lecțiile sunt originale. Nu adăuga materiale din alte aplicații (SideMe, Duolingo etc.).
- Fără reclame și fără plăți. Liga compară doar săptămânile utilizatorului; nu inventa alți jucători.
- Aspectul trebuie să meargă la 360 px lățime, în tema deschisă și în cea întunecată.
- Minimul este iOS 16: fără `light-dark()` și alte funcții CSS sau JS mai noi. Culorile temei întunecate sunt scrise de două ori, la începutul stilurilor.

## Ce nu există încă
- O verificare pe un iPhone real (IPA-ul se construiește, dar totul a fost testat doar în Chromium, cu puntea nativă simulată).
- Notificări în varianta web.
- Alte limbaje pe lângă Python și JavaScript.
