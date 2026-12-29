// Lecțiile de JavaScript, în același format ca py.js.
COURSES.push({id:'js',lang:'js',name:'JavaScript',d:'Limbajul paginilor web',units:[
{n:'Bazele',d:'Consolă, valori, operatori',l:[
{n:'console.log',e:[
T('Primul mesaj','|console.log()| afișează o valoare. Textul stă între ghilimele simple sau duble, iar rândul se termină de obicei cu |;|.','console.log("Salut!");'),
Q('Ce afișează codul?','console.log("Bună", 7);',['|Bună 7|','|Bună, 7|','|Bună7|'],'Valorile separate prin virgulă apar cu un spațiu între ele.'),
F('Completează','console.___("Hei");',['log'],['print','write'],'Comanda este |console.log|.'),
B('Pe ce rând e greșeala?','console.log("unu");\nConsole.log("doi");\nconsole.log("trei");',1,'JavaScript ține cont de majuscule: |console|, cu c mic.'),
C('Două rânduri','Afișează |Salut| și apoi |Învăț JavaScript|.','','Salut\nÎnvăț JavaScript','console.log("Salut");\nconsole.log("Învăț JavaScript");',['console'],'Două apeluri |console.log|.')]},
{n:'let și const',e:[
T('Două feluri de cutii','|let| creează o variabilă pe care o poți schimba. |const| creează una fixă.','let scor = 0;\nscor = 10;\nconst nume = "Ana";'),
Q('Ce se întâmplă?','const x = 1;\nx = 2;\nconsole.log(x);',['eroare','|2|','|1|'],'O constantă nu poate primi altă valoare.'),
F('Alege cuvintele potrivite: PI nu se schimbă, raza da','___ PI = 3.14;\n___ raza = 2;\nraza = 3;\nconsole.log(PI * raza);',['const','let'],['def','set'],'|const| pentru ce rămâne fix, |let| pentru ce se schimbă.'),
P('Ce afișează codul?','let a = 3;\na = a + 4;\nconsole.log(a);','7','3 + 4, pus înapoi în |a|.'),
P('Ce afișează codul?','const n = 5;\nconsole.log(`Am ${n} mere`);','Am 5 mere','Între apostrofuri inverse, |${n}| devine valoarea lui n.')]},
{n:'Tipuri și comparații',e:[
T('Trei semne de egal','|===| compară și valoarea, și tipul. |==| convertește pe ascuns și dă surprize, deci folosește |===|.','console.log(5 === 5);\nconsole.log(5 === "5");'),
P('Ce afișează codul?','console.log(5 === "5");','false','Un număr și un text nu sunt de același tip.'),
P('Ce afișează codul?','console.log("5" + 2);','52','Când un operand e text, |+| lipește.'),
M('Potrivește valoarea cu tipul',[['"salut"','string'],['42','number'],['true','boolean'],['undefined','nicio valoare dată']]),
Q('Ce afișează |console.log(7 % 3)|?',null,['|1|','|2|','|2.33|'],'|%| dă restul împărțirii.')]},
{n:'Proiect: scorul meciului',proj:1,e:[
T('Ce construiești','Un rezumat de meci generat din variabile, cu text în apostrofuri inverse.','console.log(`${a} - ${b}`);'),
C('Tabela','Afișează |Lupii 3 - 1 Urșii| din cele patru variabile.','const e1 = "Lupii", e2 = "Urșii";\nconst g1 = 3, g2 = 1;\n','Lupii 3 - 1 Urșii','const e1 = "Lupii", e2 = "Urșii";\nconst g1 = 3, g2 = 1;\nconsole.log(`${e1} ${g1} - ${g2} ${e2}`);',['e1','g1'],'Pune fiecare variabilă în |${...}|.'),
C('Total goluri','Afișează |Goluri: 4|, calculat din variabile.','const g1 = 3, g2 = 1;\n','Goluri: 4','const g1 = 3, g2 = 1;\nconsole.log(`Goluri: ${g1 + g2}`);',['g1\\s*\\+\\s*g2|g2\\s*\\+\\s*g1'],'Calculul merge direct în acolade: |${g1 + g2}|.')]}]},
{n:'Decizii și bucle',d:'if, for, while',l:[
{n:'if și else',e:[
T('Acolade, nu spații','Condiția stă în paranteze, iar codul ei între acolade. |&&| înseamnă „și”, iar două bare verticale înseamnă „sau”.','if (ora < 12) {\n  console.log("Dimineață");\n} else {\n  console.log("După-amiază");\n}'),
Q('Ce afișează codul?','const n = 8;\nif (n > 5 && n < 10) {\n  console.log("da");\n} else {\n  console.log("nu");\n}',['|da|','|nu|','nimic'],'8 trece de ambele condiții.'),
F('Completează','const varsta = 20;\n___ (varsta >= 18) {\n  console.log("major");\n} ___ {\n  console.log("minor");\n}',['if','else'],['elif','when'],'La fel ca în Python, dar cu paranteze și acolade.'),
P('Ce afișează codul?','const x = 3;\nconsole.log(x > 2 ? "mare" : "mic");','mare','Forma scurtă: condiție |?| dacă da |:| dacă nu.'),
B('Afișează mereu „egal”. Care rând e greșit?','let a = 1;\nif (a = 2) {\n  console.log("egal");\n}',1,'Un singur |=| schimbă valoarea. Pentru comparație: |a === 2|.')]},
{n:'Bucla for',e:[
T('Start, condiție, pas','|for| are trei părți: de unde pornești, cât timp continui și ce schimbi la fiecare pas. |i++| înseamnă plus 1.','for (let i = 0; i < 3; i++) {\n  console.log(i);\n}'),
Q('Ce afișează codul?','for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}',['1, 2, 3','1, 2','0, 1, 2, 3'],'|<=| include și 3.'),
F('Numără de la 0 la 4','for (let i = 0; i ___ 5; i___) {\n  console.log(i);\n}',['<','++'],['>','--'],'Continui cât timp |i < 5| și crești cu 1.'),
P('Ce afișează codul?','let s = 0;\nfor (const x of [5, 6, 7]) {\n  s += x;\n}\nconsole.log(s);','18','|for...of| trece prin valorile listei.'),
O('Afișează suma de la 1 la 4',['let s = 0;','for (let i = 1; i <= 4; i++) {','  s += i;','}','console.log(s);'],'Suma pornește de la 0 înainte de buclă și se afișează după ea.')]},
{n:'while și break',e:[
T('Până când...','|while| merge ca în Python. |break| oprește bucla, |continue| sare un pas.','let n = 10;\nwhile (n > 0) {\n  n -= 4;\n}\nconsole.log(n);'),
P('Ce afișează codul?','let n = 10;\nwhile (n > 0) {\n  n -= 4;\n}\nconsole.log(n);','-2','10, 6, 2, -2. Abia la -2 se oprește.'),
Q('Ce afișează codul?','for (let i = 0; i < 5; i++) {\n  if (i === 1) continue;\n  if (i === 3) break;\n  console.log(i);\n}',['0, 2','0, 1, 2','0, 2, 4'],'1 e sărit, iar la 3 bucla se oprește.'),
B('Bucla nu se termină. Care rând e greșit?','let i = 0;\nwhile (i < 3) {\n  console.log(i);\n  i--;\n}',3,'|i| scade, deci rămâne mereu sub 3. Trebuie |i++|.'),
C('Numărătoare inversă','Afișează 3, 2, 1 și apoi |Start!|, cu o buclă.','','3\n2\n1\nStart!','for (let i = 3; i > 0; i--) {\n  console.log(i);\n}\nconsole.log("Start!");',['for|while'],'Pornește de la 3 și scade cu |i--|.')]},
{n:'Proiect: parola',proj:1,e:[
T('Ce construiești','Un verificator de parole: lungimea textului este |text.length|, iar |text.includes("x")| spune dacă îl conține pe x.','console.log("vidra".length);'),
P('Încălzire: ce afișează?','console.log("parola123".includes("123"));','true','Textul conține 123.'),
C('Slabă sau bună','Afișează |bună| dacă parola are cel puțin 8 caractere, altfel |slabă|.','const parola = "vidra2026";\n','bună','const parola = "vidra2026";\nif (parola.length >= 8) {\n  console.log("bună");\n} else {\n  console.log("slabă");\n}',['length'],'Compară |parola.length| cu 8.'),
C('Verifică mai multe','Pentru fiecare parolă din listă afișează |parola: bună| sau |parola: slabă|.','const parole = ["abc", "castravete9"];\n','abc: slabă\ncastravete9: bună','const parole = ["abc", "castravete9"];\nfor (const p of parole) {\n  console.log(`${p}: ${p.length >= 8 ? "bună" : "slabă"}`);\n}',['for|forEach','length'],'O buclă |for...of| cu verificarea înăuntru.')]}]},
{n:'Funcții și liste',d:'Unelte pe care le combini',l:[
{n:'Funcții',e:[
T('Două forme','Poți scrie |function nume() {}| sau forma săgeată. Când săgeata are o singură expresie, rezultatul se întoarce automat.','function dublu(x) {\n  return x * 2;\n}\nconst triplu = x => x * 3;'),
P('Ce afișează codul?','const patrat = n => n * n;\nconsole.log(patrat(6));','36','6 înmulțit cu 6.'),
F('Completează funcția','___ suma(a, b) {\n  ___ a + b;\n}\nconsole.log(suma(1, 2));',['function','return'],['def','give'],'|function| o definește, |return| dă rezultatul.'),
Q('Ce afișează codul?','const f = x => { x + 1; };\nconsole.log(f(1));',['|undefined|','|2|','|1|'],'Cu acolade ai nevoie de |return| scris explicit.'),
P('Ce afișează codul?','const salut = (n = "tu") => `Hei, ${n}`;\nconsole.log(salut());','Hei, tu','Se folosește valoarea implicită.')]},
{n:'Liste (array)',e:[
T('Liste în JavaScript','|push()| adaugă la final, |pop()| scoate ultimul, iar lungimea este |.length|, fără paranteze.','const a = [1, 2];\na.push(3);\nconsole.log(a.length);'),
P('Ce afișează codul?','const a = ["x", "y", "z"];\nconsole.log(a[a.length - 1]);','z','Ultima poziție este lungimea minus 1.'),
M('Potrivește',[['a.push(4)','adaugă la final'],['a.pop()','scoate ultimul'],['a.length','câte elemente are'],['a.includes(4)','conține 4?']]),
F('Lipește cuvintele cu un spațiu','const c = ["bun", "venit"];\nconsole.log(c.___(" "));',['join'],['push','split'],'|join| lipește elementele cu separatorul ales.'),
Q('De ce merge codul, deși |a| e constantă?','const a = [1];\na.push(2);\nconsole.log(a.length);',['se schimbă conținutul, nu variabila','listele nu pot fi constante','|push| face o listă nouă'],'|const| fixează legătura cu lista, nu și ce e în ea.')]},
{n:'map, filter, reduce',e:[
T('Transformă, alege, adună','|map| schimbă fiecare element, |filter| le păstrează pe cele care trec testul, |reduce| le strânge într-o singură valoare.','console.log([1, 2, 3].map(x => x * 10).join(" "));'),
P('Ce afișează codul?','console.log([1, 2, 3].map(x => x + 1).join("-"));','2-3-4','Fiecare element crește cu 1.'),
P('Ce afișează codul?','console.log([5, 12, 8].filter(x => x > 6).length);','2','Trec 12 și 8.'),
F('Păstrează numerele pare','const p = [1, 2, 3, 4].___(x => x % 2 ___ 0);\nconsole.log(p.join(","));',['filter','==='],['map','='],'|filter| alege, iar comparația se face cu |===|.'),
P('Ce afișează codul?','console.log([1, 2, 3].reduce((s, x) => s + x, 10));','16','Suma pornește de la 10: 10 + 1 + 2 + 3.'),
C('Prețuri cu reducere','Afișează prețurile înjumătățite, separate prin virgulă și spațiu.','const preturi = [10, 40, 25];\n','5, 20, 12.5','const preturi = [10, 40, 25];\nconsole.log(preturi.map(p => p / 2).join(", "));',['map|for'],'|map| pentru împărțire, |join(", ")| pentru afișare.')]},
{n:'Proiect: coșul',proj:1,e:[
T('Ce construiești','Un coș de cumpărături: total, produse scumpe și transport gratuit.','const total = preturi.reduce((s, p) => s + p, 0);'),
C('Totalul','Scrie funcția |total(cos)|, care întoarce suma prețurilor.','\nconsole.log(total([20, 35, 5]));\nconsole.log(total([]));','60\n0','const total = cos => cos.reduce((s, p) => s + p, 0);\nconsole.log(total([20, 35, 5]));\nconsole.log(total([]));',['total'],'La |reduce| dă și valoarea de start 0, ca să meargă pe coșul gol.'),
C('Transportul','Dacă suma e de cel puțin 100, transportul e 0, altfel 15. Afișează |De plată: 95|.','const cos = [30, 50];\n','De plată: 95','const cos = [30, 50];\nconst suma = cos.reduce((s, p) => s + p, 0);\nconst transport = suma >= 100 ? 0 : 15;\nconsole.log(`De plată: ${suma + transport}`);',['100'],'Suma e 80, deci se adaugă 15.')]}]},
{n:'Obiecte',d:'Date cu structură',l:[
{n:'Proprietăți',e:[
T('Date cu nume','Un obiect ține perechi nume-valoare. Le citești cu punct.','const elev = { nume: "Ana", nota: 9 };\nconsole.log(elev.nume);'),
P('Ce afișează codul?','const p = { x: 2, y: 5 };\np.x = 10;\nconsole.log(p.x + p.y);','15','|p.x| devine 10, plus 5.'),
Q('Ce afișează codul?','const o = { a: 1 };\nconsole.log(o.b);',['|undefined|','eroare','|null|'],'O proprietate care nu există dă |undefined|, nu eroare.'),
F('Scoate valorile în variabile','const joc = { titlu: "Go", an: 2016 };\nconst { ___, an } ___ joc;\nconsole.log(titlu, an);',['titlu','='],['joc','=>'],'Se numește destructurare: numele din acolade trebuie să fie ale proprietăților.'),
P('Ce afișează codul?','const a = { n: 1 };\nconst b = a;\nb.n = 9;\nconsole.log(a.n);','9','|a| și |b| arată spre același obiect.')]},
{n:'Metode și clase',e:[
T('Obiecte care fac ceva','|this| este obiectul pe care ai apelat metoda. Clasele au un |constructor|, ca |__init__| din Python.','class Bec {\n  constructor() { this.aprins = false; }\n  comuta() { this.aprins = !this.aprins; }\n}'),
P('Ce afișează codul?','const c = {\n  n: 0,\n  plus() { this.n++; }\n};\nc.plus();\nc.plus();\nconsole.log(c.n);','2','Fiecare apel crește |this.n| cu 1.'),
F('Completează clasa','class Joc {\n  ___(titlu) {\n    ___.titlu = titlu;\n  }\n}\nconsole.log(new Joc("Go").titlu);',['constructor','this'],['init','self'],'În JavaScript: |constructor| și |this|.'),
B('Pe ce rând e greșeala?','class Punct {\n  constructor(x) { this.x = x; }\n}\nconst p = Punct(3);\nconsole.log(p.x);',3,'Obiectele se creează cu |new|: |new Punct(3)|.'),
C('Contor','Scrie clasa |Contor| cu |n| pornit de la 0 și metoda |plus()|.','\nconst c = new Contor();\nc.plus();\nc.plus();\nc.plus();\nconsole.log(c.n);','3','class Contor {\n  constructor() { this.n = 0; }\n  plus() { this.n++; }\n}\nconst c = new Contor();\nc.plus();\nc.plus();\nc.plus();\nconsole.log(c.n);',['class|function'],'|constructor() { this.n = 0; }|')]},
{n:'Liste de obiecte și await',e:[
T('Date ca din aplicații','Datele vin des ca listă de obiecte. |await| așteaptă ceva care durează, cum ar fi un răspuns de la un server.','const elevi = [{ n: "Ana", nota: 9 }, { n: "Dan", nota: 6 }];\nconsole.log(elevi.find(e => e.nota > 8).n);'),
P('Ce afișează codul?','const e = [{ n: "Ana" }, { n: "Dan" }];\nconsole.log(e.map(x => x.n).join(" și "));','Ana și Dan','|map| scoate numele, |join| le lipește.'),
O('Ia datele, așteaptă, apoi afișează',['const ia = async () => 42;','const rezultat = await ia();','console.log(rezultat);'],'Funcția întâi, apoi aștepți rezultatul, apoi îl afișezi.'),
F('Sortează crescător după preț','const p = [{ pret: 9 }, { pret: 4 }];\np.___((a, b) => a.pret ___ b.pret);\nconsole.log(p[0].pret);',['sort','-'],['order','+'],'|a - b| dă ordinea crescătoare.'),
Q('Ce primești fără |await|?','const ia = async () => 5;\nconst x = ia();\nconsole.log(x === 5);',['|false|, |x| e o promisiune','|true|','eroare'],'O funcție |async| întoarce un |Promise| până îl aștepți.')]},
{n:'Proiect final: lista de sarcini',proj:1,e:[
T('Ce construiești','Inima unei aplicații de sarcini: adaugi, bifezi și vezi ce a rămas.','const sarcini = [{ text: "Teme", gata: false }];'),
C('Ce a rămas','Afișează doar textele sarcinilor neterminate, pe rânduri separate.','const sarcini = [\n  { text: "Teme", gata: true },\n  { text: "Sport", gata: false },\n  { text: "Citit", gata: false }\n];\n','Sport\nCitit','const sarcini = [\n  { text: "Teme", gata: true },\n  { text: "Sport", gata: false },\n  { text: "Citit", gata: false }\n];\nsarcini.filter(s => !s.gata).forEach(s => console.log(s.text));',['gata'],'|filter(s => !s.gata)|, apoi afișează fiecare |text|.'),
C('Bifează','Scrie |bifeaza(text)|, care pune |gata: true| la sarcina cu acel text. La final afișează |Gata: 1/2|, calculat din listă.','const sarcini = [{ text: "Teme", gata: false }, { text: "Sport", gata: false }];\n\n\nbifeaza("Sport");\n','Gata: 1/2','const sarcini = [{ text: "Teme", gata: false }, { text: "Sport", gata: false }];\nfunction bifeaza(text) {\n  const s = sarcini.find(s => s.text === text);\n  if (s) s.gata = true;\n}\nbifeaza("Sport");\nconst n = sarcini.filter(s => s.gata).length;\nconsole.log(`Gata: ${n}/${sarcini.length}`);',['bifeaza','filter|for|reduce'],'Găsește sarcina cu |find|, apoi numără-le pe cele gata.')]}]}
]});
