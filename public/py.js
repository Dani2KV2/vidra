// Lecțiile de Python. În texte, |cod| devine cod în linie.
// T teorie · Q grilă (prima variantă e corectă) · F completează · O ordonează · B găsește greșeala · P scrie rezultatul · M potrivește · C scrie cod
const T=(t,x,c)=>({k:'T',t,x,c}),Q=(q,c,o,w)=>({k:'Q',q,c,o,w}),F=(q,c,a,d,w)=>({k:'F',q,c,a,d,w}),O=(q,l,w)=>({k:'O',q,l,w}),B=(q,c,n,w)=>({k:'B',q,c,n,w}),P=(q,c,a,w)=>({k:'P',q,c,a,w}),M=(q,p)=>({k:'M',q,p}),C=(t,x,s,e,sol,must,h)=>({k:'C',t,x,s,e,sol,must,h});
const COURSES=[];
COURSES.push({id:'py',lang:'py',name:'Python',d:'Cel mai prietenos început',units:[
{n:'Primii pași',d:'Afișezi, reții, calculezi',l:[
{n:'Salut, lume!',e:[
T('Vorbește cu ecranul','|print()| afișează pe ecran ce pui între paranteze. Textul se scrie între ghilimele.','print("Salut, lume!")'),
Q('Ce afișează codul?','print("Bună!")',['|Bună!|','|"Bună!"|','|print Bună!|'],'Ghilimelele arată unde începe și unde se termină textul. Ele nu apar pe ecran.'),
F('Completează ca să afișeze Pa!','___("Pa!")',['print'],['show','text'],'|print| este comanda de afișare din Python.'),
B('Pe ce rând e greșeala?','print("Unu")\nprint("Doi)\nprint("Trei")',1,'Lipsește ghilimeaua de la final: |print("Doi")|.'),
O('Pune rândurile în ordine, ca să afișeze numărătoarea 3, 2, 1, Start!',['print(3)','print(2)','print(1)','print("Start!")'],'Python execută rândurile de sus în jos.'),
C('Primul tău program','Afișează pe două rânduri: |Salut| și apoi |Eu învăț Python|.','','Salut\nEu învăț Python','print("Salut")\nprint("Eu învăț Python")',['print'],'Ai nevoie de două comenzi |print|, fiecare pe rândul ei.')]},
{n:'Variabile',e:[
T('Cutii cu etichetă','O variabilă ține minte o valoare sub un nume. O creezi cu |=|, apoi o folosești prin numele ei, fără ghilimele.','nume = "Ana"\nprint(nume)'),
Q('Ce afișează codul?','oras = "Cluj"\nprint(oras)',['|Cluj|','|oras|','|"Cluj"|'],'Fără ghilimele, Python caută valoarea din variabilă.'),
F('Reține vârsta într-o variabilă și afișeaz-o','varsta ___ 14\nprint(___)',['=','varsta'],['==','"varsta"'],'|=| pune valoarea în variabilă, iar numele ei fără ghilimele o citește.'),
P('Ce afișează codul?','x = 5\nx = 8\nprint(x)','8','A doua atribuire înlocuiește valoarea veche.'),
Q('Care nume de variabilă este valid?',null,['|scor_final|','|2scor|','|scor final|'],'Numele nu pot începe cu o cifră și nu pot conține spații.'),
B('Pe ce rând e greșeala?','animal = "vidră"\nprint(animl)\nprint("gata")',1,'Numele e scris greșit: variabila se numește |animal|.')]},
{n:'Numere și calcule',e:[
T('Python e și calculator','|+| adună, |-| scade, |*| înmulțește, |/| împarte. |//| dă câtul întreg, |%| restul, iar |**| ridică la putere.','print(7 + 3)\nprint(7 // 2)\nprint(7 % 2)'),
M('Potrivește operația cu rezultatul',[['10 // 3','3'],['10 % 4','2'],['2 ** 3','8'],['3 * 2','6']]),
P('Ce afișează codul?','a = 4\nb = 3\nprint(a * b + 1)','13','Întâi înmulțirea: 12, apoi se adună 1.'),
Q('Ce afișează codul?','print("2" + "3")',['|23|','|5|','eroare'],'Între ghilimele sunt texte, iar |+| le lipește.'),
F('Mărește scorul cu 10','scor = 50\nscor = scor ___ 10\nprint(scor)',['+'],['=','%'],'Calculezi |scor + 10| și pui rezultatul înapoi în |scor|.'),
P('Ce afișează codul?','print((2 + 3) * 2)','10','Parantezele se calculează primele.')]},
{n:'Proiect: bonul de la magazin',proj:1,e:[
T('Ce construiești','Un mic bon: calculezi totalul din preț și cantitate și îl afișezi. |print| poate primi mai multe valori, separate prin virgulă, și pune spațiu între ele.','print("Total:", 12, "lei")'),
P('Încălzire: ce afișează?','pret = 5\nprint("Preț:", pret)','Preț: 5','Virgula din |print| pune automat un spațiu.'),
C('Bonul','Un caiet costă 6 lei și cumperi 4. Pune valorile în variabilele |pret| și |cantitate|, calculează totalul și afișează |Total: 24 lei|.','pret = 6\ncantitate = 4\n','Total: 24 lei','pret = 6\ncantitate = 4\ntotal = pret * cantitate\nprint("Total:", total, "lei")',['\\*'],'|total = pret * cantitate|, apoi |print("Total:", total, "lei")|.'),
C('Restul','Plătești cu 50 de lei. Afișează totalul și restul, pe două rânduri, calculate din variabile.','pret = 6\ncantitate = 4\nplatit = 50\n','Total: 24 lei\nRest: 26 lei','pret = 6\ncantitate = 4\nplatit = 50\ntotal = pret * cantitate\nprint("Total:", total, "lei")\nprint("Rest:", platit - total, "lei")',['-'],'Restul este |platit - total|.')]}]},
{n:'Lucrul cu textul',d:'Șiruri, litere și formatare',l:[
{n:'f-string-uri',e:[
T('Text cu variabile în el','Pune un |f| înaintea ghilimelelor și scrie variabila între acolade. Python o înlocuiește cu valoarea ei.','nume = "Vlad"\nprint(f"Salut, {nume}!")'),
Q('Ce afișează codul?','n = 3\nprint(f"Am {n} mere")',['|Am 3 mere|','|Am {n} mere|','|Am n mere|'],'|{n}| devine valoarea variabilei.'),
F('Completează f-string-ul','zi = "luni"\nprint(___"Azi e {___}")',['f','zi'],['s','"zi"'],'|f| în față, numele variabilei între acolade.'),
P('Ce afișează codul?','a = 2\nprint(f"{a} + {a} = {a + a}")','2 + 2 = 4','Între acolade poți pune și un calcul.'),
B('Pe ce rând e greșeala? Ar trebui să apară numele.','nume = "Ioana"\nvarsta = 15\nprint("Salut, {nume}")\nprint(f"Ai {varsta} ani")',2,'Lipsește |f|, deci apare textul |{nume}| exact așa.')]},
{n:'Litere și bucăți',e:[
T('Fiecare literă are un număr','Numărătoarea începe de la 0. |[0]| e prima literă, |[-1]| ultima. |[0:3]| ia literele 0, 1 și 2, fără poziția 3.','s = "vidra"\nprint(s[0], s[-1], s[0:3])'),
P('Ce afișează codul?','s = "Python"\nprint(s[1])','y','Pozițiile încep de la 0: P este 0, y este 1.'),
Q('Ce afișează |print("soare"[-1])|?',null,['|e|','|r|','|s|'],'|-1| înseamnă ultima literă.'),
P('Ce afișează codul?','s = "calculator"\nprint(s[0:4])','calc','Se iau pozițiile 0, 1, 2 și 3.'),
F('Afișează câte litere are cuvântul','cuvant = "barcă"\nprint(___(cuvant))',['len'],['size','count'],'|len()| spune câte caractere are un text.'),
M('Pentru |s = "mare"|, potrivește',[['s[0]','m'],['s[-1]','e'],['s[1:3]','ar'],['len(s)','4']])]},
{n:'Metode de text',e:[
T('Texte care se transformă','Metodele se scriu după punct: |upper()| face litere mari, |lower()| mici, |replace()| înlocuiește, |strip()| taie spațiile de la capete.','print("hei".upper())\nprint("pisică".replace("p", "P"))'),
M('Potrivește metoda cu rezultatul',[['"Ana".upper()','ANA'],['"Ana".lower()','ana'],['"Ana".replace("n", "d")','Ada'],['"Ana".count("a")','1']]),
F('Taie spațiile de la capete','s = "  salut  "\nprint(s.___())',['strip'],['cut','lower'],'|strip()| elimină spațiile de la început și de la sfârșit.'),
P('Ce afișează codul?','print("ha" * 3)','hahaha','Un text înmulțit cu un număr se repetă.'),
Q('Ce afișează codul?','s = "hei"\ns.upper()\nprint(s)',['|hei|','|HEI|','eroare'],'Metoda dă un text nou, dar nu îl schimbă pe cel vechi. Ar trebui |s = s.upper()|.'),
C('Strigă!','Afișează conținutul variabilei |mesaj| cu litere mari, urmat de |!!!|.','mesaj = "am reușit"\n','AM REUȘIT!!!','mesaj = "am reușit"\nprint(mesaj.upper() + "!!!")',['upper'],'Lipește textele cu |+| sau folosește un f-string.')]},
{n:'Proiect: cartea de vizită',proj:1,e:[
T('Ce construiești','O carte de vizită cu chenar, generată din variabile. |"=" * 10| îți dă linia de sus dintr-o mișcare.','print("=" * 10)'),
F('Încălzire: o linie de 5 steluțe','print("*" ___ 5)',['*'],['+','x'],'|*| repetă textul.'),
C('Cartea','Afișează trei rânduri: o linie de 12 semne |=|, apoi |ANA POP - 16 ani|, apoi iar linia. Numele trebuie făcut cu litere mari din variabilă.','nume = "Ana Pop"\nvarsta = 16\n','============\nANA POP - 16 ani\n============','nume = "Ana Pop"\nvarsta = 16\nprint("=" * 12)\nprint(f"{nume.upper()} - {varsta} ani")\nprint("=" * 12)',['upper'],'Rândul din mijloc: |print(f"{nume.upper()} - {varsta} ani")|.'),
C('Inițialele','Afișează inițialele din |prenume| și |nume|, fiecare cu punct după ea.','prenume = "Mihai"\nnume = "Ionescu"\n','M.I.','prenume = "Mihai"\nnume = "Ionescu"\nprint(f"{prenume[0]}.{nume[0]}.")',['\\[0\\]'],'Prima literă este |prenume[0]|.')]}]},
{n:'Decizii',d:'Programul alege singur',l:[
{n:'Adevărat sau fals',e:[
T('Întrebări cu da sau nu','O comparație dă |True| sau |False|. |==| înseamnă egal, |!=| diferit, iar |<|, |>|, |<=|, |>=| compară mărimi.','print(5 > 3)\nprint(5 == 3)'),
M('Potrivește comparația cu sensul',[['a == b','a este egal cu b'],['a != b','a diferă de b'],['a >= b','a e cel puțin b'],['a < b','a e mai mic decât b']]),
P('Ce afișează codul?','x = 7\nprint(x >= 7)','True','7 este mai mare sau egal cu 7.'),
Q('Care verifică dacă |x| este egal cu 10?',null,['|x == 10|','|x = 10|','|x => 10|'],'Un singur |=| pune o valoare. Două o compară.'),
P('Ce afișează codul?','print("Ana" == "ana")','False','Literele mari și mici sunt diferite pentru Python.')]},
{n:'if, elif, else',e:[
T('Dacă... altfel...','Codul de sub |if| rulează doar când condiția e adevărată. Rândurile lui încep cu 4 spații, iar condiția se termină cu |:|.','if ploaie:\n    print("Ia umbrela")\nelse:\n    print("Ia ochelarii")'),
Q('Ce afișează codul?','nota = 9\nif nota >= 9:\n    print("Excelent")\nelif nota >= 5:\n    print("Bine")\nelse:\n    print("Mai încearcă")',['|Excelent|','|Bine|','|Excelent| și |Bine|'],'Se execută doar prima ramură adevărată.'),
F('Completează decizia','ora = 23\n___ ora > 22:\n    print("Noapte bună")\n___:\n    print("Mai stăm")',['if','else'],['when','then'],'|if| pune condiția, |else| prinde restul cazurilor.'),
B('Pe ce rând e greșeala?','temp = 30\nif temp > 25\n    print("Cald")\nelse:\n    print("Răcoare")',1,'După condiție trebuie două puncte: |if temp > 25:|.'),
O('Construiește programul care afișează dacă ai trecut',['nota = 6','if nota >= 5:','    print("Trecut")','else:','    print("Picat")'],'Variabila întâi, apoi |if| cu rândul lui, apoi |else| cu al lui.'),
P('Ce afișează codul?','x = 4\nif x > 5:\n    print("mare")\nprint("gata")','gata','|print("gata")| nu e sub |if|, deci rulează mereu.')]},
{n:'and, or, not',e:[
T('Condiții combinate','|and| cere ca ambele să fie adevărate, |or| măcar una, iar |not| inversează răspunsul.','varsta = 15\nprint(varsta > 12 and varsta < 18)'),
M('Potrivește expresia cu rezultatul',[['True and False','False'],['False or True','True'],['not (3 > 5) and 1 == 1','True, ambele părți țin'],['not True or False','False, nicio parte nu ține']]),
F('Intri doar dacă ai bilet și ești la timp','bilet = True\nla_timp = True\nif bilet ___ la_timp:\n    print("Intră")',['and'],['or','not'],'Ambele condiții trebuie să fie adevărate.'),
P('Ce afișează codul?','zi = "sâmbătă"\nprint(zi == "sâmbătă" or zi == "duminică")','True','Prima parte e adevărată, iar la |or| ajunge una.'),
C('Par sau impar','Afișează |par| dacă |n| se împarte exact la 2, altfel |impar|. Folosește |%|.','n = 17\n','impar','n = 17\nif n % 2 == 0:\n    print("par")\nelse:\n    print("impar")',['%','if'],'Un număr e par când |n % 2 == 0|.')]},
{n:'Proiect: biletul la cinema',proj:1,e:[
T('Ce construiești','Un program care calculează prețul biletului după vârstă și după zi: copiii plătesc mai puțin, iar marțea e reducere.','if varsta < 14:\n    pret = 15'),
Q('Încălzire: ce afișează?','varsta = 14\nif varsta < 14:\n    print(15)\nelse:\n    print(25)',['|25|','|15|','nimic'],'14 nu este mai mic decât 14.'),
C('Prețul după vârstă','Sub 14 ani biletul costă 15, de la 65 în sus 18, altfel 25. Afișează |Preț: 18| pentru vârsta dată, calculat cu |if|.','varsta = 70\n','Preț: 18','varsta = 70\nif varsta < 14:\n    pret = 15\nelif varsta >= 65:\n    pret = 18\nelse:\n    pret = 25\nprint("Preț:", pret)',['if','elif'],'Folosește |if|, |elif| și |else|, apoi un singur |print| la final.'),
C('Marți cu reducere','Prețul e 25. Dacă ziua e marți, scade 10. Afișează prețul final.','pret = 25\nzi = "marți"\n','Preț: 15','pret = 25\nzi = "marți"\nif zi == "marți":\n    pret = pret - 10\nprint("Preț:", pret)',['if','=='],'|if zi == "marți":| și dedesubt |pret = pret - 10|.')]}]},
{n:'Bucle',d:'Repeți fără să copiezi',l:[
{n:'for și range',e:[
T('Repetă de câte ori vrei','|range(3)| dă numerele 0, 1, 2. |range(1, 4)| dă 1, 2, 3: capătul din dreapta nu intră.','for i in range(3):\n    print(i)'),
Q('Ce numere dă |range(2, 5)|?',null,['2, 3, 4','2, 3, 4, 5','3, 4, 5'],'Capătul din dreapta nu este inclus.'),
F('Afișează „Hei” de 4 ori','for i ___ range(___):\n    print("Hei")',['in','4'],['of','5'],'|for i in range(4)| repetă de patru ori.'),
O('Afișează 1, 2, 3 și apoi Gata',['for i in range(1, 4):','    print(i)','print("Gata")'],'|Gata| stă în afara buclei, ca să apară o singură dată.'),
P('Ce afișează codul?','total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)','6','1 + 2 + 3 = 6.'),
P('Ce ultim număr afișează?','for i in range(0, 10, 2):\n    print(i)','8','Pasul e 2: 0, 2, 4, 6, 8.')]},
{n:'while',e:[
T('Cât timp...','|while| repetă cât timp condiția e adevărată. Ai grijă să schimbi ceva în buclă, altfel nu se mai oprește.','n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1'),
Q('De câte ori apare „tic”?','n = 0\nwhile n < 3:\n    print("tic")\n    n = n + 1',['de 3 ori','de 2 ori','la nesfârșit'],'|n| trece prin 0, 1 și 2.'),
B('Bucla nu se oprește niciodată. Care rând e greșit?','n = 5\nwhile n > 0:\n    print(n)\n    n = n + 1',3,'|n| crește, deci rămâne mereu peste 0. Trebuie |n = n - 1|.'),
F('Dublează până treci de 100','x = 1\n___ x <= 100:\n    x = x ___ 2\nprint(x)',['while','*'],['if','+'],'|while| repetă, iar |* 2| dublează.'),
P('Ce afișează codul?','x = 20\nwhile x > 5:\n    x = x - 6\nprint(x)','2','20, 14, 8, 2. La 2 condiția nu mai ține.')]},
{n:'break și continue',e:[
T('Oprește sau sari','|break| iese din buclă pe loc. |continue| sare la pasul următor.','for i in range(10):\n    if i == 3:\n        break\n    print(i)'),
Q('Ce afișează codul?','for i in range(5):\n    if i == 2:\n        break\n    print(i)',['0, 1','0, 1, 2','0, 1, 3, 4'],'La |i == 2| bucla se oprește înainte de |print|.'),
Q('Ce afișează codul?','for i in range(4):\n    if i == 1:\n        continue\n    print(i)',['0, 2, 3','0, 1, 2, 3','0'],'|continue| sare doar peste 1.'),
F('Oprește la primul multiplu de 7','for n in range(20, 40):\n    if n % 7 == 0:\n        print(n)\n        ___',['break'],['continue','stop'],'|break| oprește căutarea după prima găsire.'),
P('Ce afișează codul?','for litera in "vidra":\n    if litera == "d":\n        print(litera * 2)','dd','Bucla trece prin fiecare literă și reacționează doar la d.')]},
{n:'Proiect: FizzBuzz',proj:1,e:[
T('Un clasic de la interviuri','Numeri, dar în locul multiplilor de 3 spui |Fizz|, în locul multiplilor de 5 |Buzz|, iar la multiplii ambelor |FizzBuzz|. Contează ordinea întrebărilor.','if n % 15 == 0:\n    print("FizzBuzz")'),
Q('Care verificare trebuie făcută prima?',null,['multiplu de 15','multiplu de 3','multiplu de 5'],'15 e și multiplu de 3. Dacă întrebi întâi de 3, nu mai ajungi la |FizzBuzz|.'),
C('Steluțe în scară','Afișează o scară de 4 rânduri: |*|, |**|, |***|, |****|, folosind o buclă.','','*\n**\n***\n****','for i in range(1, 5):\n    print("*" * i)',['for|while'],'|"*" * i| cu |i| de la 1 la 4.'),
C('FizzBuzz','Rezolvă FizzBuzz de la 1 la 15.','','1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz','for n in range(1, 16):\n    if n % 15 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)',['for|while','%'],'Ordinea: 15, apoi 3, apoi 5, apoi |else: print(n)|.')]}]},
{n:'Liste',d:'Multe valori într-un loc',l:[
{n:'Prima listă',e:[
T('Un șir de valori','O listă se scrie între paranteze pătrate. Ca la texte, numărătoarea începe de la 0.','fructe = ["măr", "pară", "kiwi"]\nprint(fructe[0])\nprint(len(fructe))'),
P('Ce afișează codul?','note = [7, 9, 10]\nprint(note[1])','9','Poziția 1 este al doilea element.'),
F('Schimbă primul element în 10','note = [4, 8]\nnote[___] = 10\nprint(note)',['0'],['1','-1'],'Primul element are poziția 0.'),
Q('Ce se întâmplă?','a = [1, 2, 3]\nprint(a[3])',['eroare: poziția nu există','|3|','|None|'],'Pozițiile sunt 0, 1 și 2. |a[3]| dă |IndexError|.'),
P('Ce afișează codul?','print("kiwi" in ["măr", "kiwi"])','True','|in| verifică dacă elementul se află în listă.')]},
{n:'Adaugă, scoate, sortează',e:[
T('Lista se schimbă','|append(x)| adaugă la final, |pop()| scoate ultimul element, |remove(x)| șterge o valoare, |sort()| ordonează.','a = [3, 1]\na.append(2)\na.sort()\nprint(a)'),
M('Potrivește metoda cu efectul',[['append(5)','adaugă 5 la final'],['pop()','scoate ultimul element'],['remove(5)','șterge prima valoare 5'],['sort()','ordonează lista']]),
P('Ce afișează codul?','a = [5, 6]\na.append(7)\na.pop()\nprint(len(a))','2','Adaugi unul, scoți unul: rămân două.'),
O('Adaugă 6 în listă și afișeaz-o ordonată',['a = [9, 4]','a.append(6)','a.sort()','print(a)'],'Sortezi după ce ai adăugat, altfel 6 rămâne la coadă.'),
B('Pe ce rând e greșeala? Vrem lista sortată.','a = [3, 1, 2]\na = a.sort()\nprint(a)',1,'|sort()| schimbă lista pe loc și întoarce |None|. Scrie doar |a.sort()|.')]},
{n:'Parcurge și transformă',e:[
T('Fiecare element, pe rând','Cu |for| treci prin elemente. Forma scurtă, între paranteze pătrate, face o listă nouă dintr-una veche.','a = [1, 2, 3]\nduble = [x * 2 for x in a]\nprint(duble)'),
P('Ce afișează codul?','total = 0\nfor x in [2, 4, 6]:\n    total += x\nprint(total)','12','|total += x| adaugă pe rând 2, 4 și 6.'),
Q('Ce afișează codul?','a = [1, 2, 3, 4]\nprint([x for x in a if x > 2])',['|[3, 4]|','|[1, 2]|','|[True, True]|'],'Rămân doar elementele care trec de condiție.'),
F('Fă o listă cu pătratele','a = [1, 2, 3]\np = [x ** 2 ___ x ___ a]\nprint(p)',['for','in'],['if','of'],'Citește: x la pătrat pentru fiecare x din a.'),
C('Cele mai mari note','Afișează cea mai mare notă și media listei, pe două rânduri. Te ajută |max()|, |sum()| și |len()|.','note = [8, 10, 6]\n','10\n8.0','note = [8, 10, 6]\nprint(max(note))\nprint(sum(note) / len(note))',['len|/'],'Media este |sum(note) / len(note)|.')]},
{n:'Proiect: clasamentul',proj:1,e:[
T('Ce construiești','Un clasament numerotat. |enumerate(lista, 1)| îți dă și numărul de ordine, și elementul.','for loc, nume in enumerate(["Ana", "Dan"], 1):\n    print(loc, nume)'),
P('Încălzire: ce afișează?','a = [4, 9, 1]\na.sort(reverse=True)\nprint(a[0])','9','|reverse=True| sortează descrescător.'),
C('Podiumul','Sortează scorurile descrescător și afișează primele 3, așa: |1. 95|, |2. 88|, |3. 71|.','scoruri = [71, 40, 95, 88, 62]\n','1. 95\n2. 88\n3. 71','scoruri = [71, 40, 95, 88, 62]\nscoruri.sort(reverse=True)\nfor loc, s in enumerate(scoruri[0:3], 1):\n    print(f"{loc}. {s}")',['sort'],'|scoruri[0:3]| ia primele trei după sortare.'),
C('Peste medie','Afișează câte scoruri sunt peste media listei.','scoruri = [71, 40, 95, 88, 62]\n','2','scoruri = [71, 40, 95, 88, 62]\nmedia = sum(scoruri) / len(scoruri)\nprint(len([s for s in scoruri if s > media]))',['sum|media'],'Calculează media, apoi numără elementele mai mari decât ea.')]}]},
{n:'Funcții',d:'Cod pe care îl refolosești',l:[
{n:'def și return',e:[
T('Comenzile tale','|def| creează o funcție. |return| trimite rezultatul înapoi celui care a apelat-o.','def dublu(x):\n    return x * 2\n\nprint(dublu(4))'),
P('Ce afișează codul?','def patrat(n):\n    return n * n\n\nprint(patrat(5))','25','|n| primește 5, iar funcția întoarce 25.'),
F('Completează funcția','___ aduna(a, b):\n    ___ a + b\n\nprint(aduna(2, 3))',['def','return'],['print','func'],'|def| o definește, |return| dă rezultatul.'),
Q('Ce afișează codul?','def salut():\n    print("Salut")\n\nprint("Start")',['|Start|','|Salut| și |Start|','nimic'],'Funcția e definită, dar nu e apelată niciodată.'),
O('Definește funcția și folosește-o',['def triplu(x):','    return x * 3','','rezultat = triplu(5)','print(rezultat)'].filter(Boolean),'Funcția trebuie definită înainte de apel.'),
B('Afișează None în loc de 9. Care rând e greșit?','def aria(l):\n    print(l * l)\n\nx = aria(3)\nprint(x)',1,'Funcția afișează, dar nu întoarce nimic. Trebuie |return l * l|.')]},
{n:'Parametri',e:[
T('Valori implicite','Un parametru poate avea o valoare de rezervă, folosită când nu dai alta. Poți și să numești parametrii la apel.','def salut(nume="tu"):\n    print(f"Hei, {nume}!")\n\nsalut()\nsalut("Mara")'),
P('Ce afișează codul?','def putere(b, e=2):\n    return b ** e\n\nprint(putere(3))','9','Lipsește |e|, deci se folosește 2.'),
P('Ce afișează codul?','def scade(a, b):\n    return a - b\n\nprint(scade(b=2, a=10))','8','Cu nume, ordinea nu mai contează: 10 - 2.'),
F('Pune TVA implicit de 21','def cu_tva(pret, tva___21):\n    return pret + pret * tva / 100\n\nprint(cu_tva(___))',['=','100'],[':','tva'],'Valoarea implicită se scrie cu |=| în antet.'),
Q('Ce se întâmplă?','def f(a, b):\n    return a + b\n\nprint(f(1))',['eroare: lipsește un argument','|1|','|None|'],'|b| nu are valoare implicită, deci trebuie dat.')]},
{n:'Înăuntru și în afară',e:[
T('Variabile locale','Ce creezi într-o funcție trăiește doar acolo. O variabilă cu același nume din afară rămâne neatinsă.','x = 1\ndef f():\n    x = 99\nf()\nprint(x)'),
P('Ce afișează codul?','x = 10\ndef schimba():\n    x = 5\nschimba()\nprint(x)','10','|x| din funcție e altă variabilă.'),
P('Ce afișează codul?','def f(x):\n    return x + 1\n\nprint(f(f(1)))','3','Întâi |f(1)| dă 2, apoi |f(2)| dă 3.'),
Q('Ce afișează codul?','def f(n):\n    if n > 0:\n        return "plus"\n    return "minus"\n\nprint(f(4))',['|plus|','|minus|','|plus| și |minus|'],'După primul |return| funcția se oprește.'),
C('Cel mai lung','Scrie funcția |cel_mai_lung(a, b)| care întoarce textul mai lung dintre două.','def cel_mai_lung(a, b):\n    \n\nprint(cel_mai_lung("vidră", "castor"))\nprint(cel_mai_lung("elefant", "urs"))','castor\nelefant','def cel_mai_lung(a, b):\n    if len(a) > len(b):\n        return a\n    return b\n\nprint(cel_mai_lung("vidră", "castor"))\nprint(cel_mai_lung("elefant", "urs"))',['return','len'],'Compară |len(a)| cu |len(b)|.')]},
{n:'Proiect: convertorul',proj:1,e:[
T('Ce construiești','Un set de funcții de conversie, apelate cu date diferite. |round(x, 1)| rotunjește la o zecimală.','print(round(3.14159, 1))'),
P('Încălzire: ce afișează?','def km(m):\n    return m / 1000\n\nprint(km(2500))','2.5','2500 împărțit la 1000.'),
C('Celsius în Fahrenheit','Scrie |fahrenheit(c)|, care întoarce |c * 9 / 5 + 32|.','\nprint(fahrenheit(0))\nprint(fahrenheit(100))','32.0\n212.0','def fahrenheit(c):\n    return c * 9 / 5 + 32\n\nprint(fahrenheit(0))\nprint(fahrenheit(100))',['def','return'],'|def fahrenheit(c):| și dedesubt un singur |return|.'),
C('Minute în ore','Scrie |durata(minute)|, care întoarce un text ca |2h 5m|. Folosește |//| și |%|.','\nprint(durata(125))\nprint(durata(59))','2h 5m\n0h 59m','def durata(minute):\n    return f"{minute // 60}h {minute % 60}m"\n\nprint(durata(125))\nprint(durata(59))',['//','%'],'Orele sunt |minute // 60|, restul |minute % 60|.')]}]},
{n:'Dicționare',d:'Cauți după nume, nu după poziție',l:[
{n:'Cheie și valoare',e:[
T('Ca o agendă','Un dicționar leagă o cheie de o valoare. Între acolade scrii |cheie: valoare|, apoi cauți după cheie.','telefon = {"Ana": 101, "Dan": 102}\nprint(telefon["Dan"])'),
P('Ce afișează codul?','pret = {"ceai": 8, "cafea": 12}\nprint(pret["ceai"])','8','Cauți după cheia |"ceai"|.'),
F('Adaugă un produs nou','stoc = {"mere": 3}\nstoc[___] = 5\nprint(stoc)',['"pere"'],['5','0'],'O cheie nouă se adaugă prin simpla atribuire.'),
Q('Ce se întâmplă?','d = {"a": 1}\nprint(d["b"])',['eroare: cheia nu există','|None|','|0|'],'O cheie lipsă dă |KeyError|.'),
P('Ce afișează codul?','d = {"x": 1}\nd["x"] = 7\nprint(len(d))','1','Cheia exista deja, deci doar i se schimbă valoarea.')]},
{n:'get și items',e:[
T('Căutare fără erori','|get(cheie, rezervă)| dă rezerva când cheia lipsește. |items()| îți dă perechile, una câte una.','d = {"a": 1}\nprint(d.get("z", 0))\nfor k, v in d.items():\n    print(k, v)'),
P('Ce afișează codul?','varste = {"Ana": 15}\nprint(varste.get("Dan", "necunoscut"))','necunoscut','|"Dan"| lipsește, deci apare rezerva.'),
F('Parcurge perechile','note = {"mate": 9, "info": 10}\nfor materie, nota in note.___():\n    print(materie, nota)',['items'],['get','keys'],'|items()| dă cheia și valoarea împreună.'),
M('Potrivește',[['d.keys()','toate cheile'],['d.values()','toate valorile'],['d.items()','perechi cheie-valoare'],['"a" in d','există cheia a?']]),
P('Ce afișează codul?','p = {"a": 2, "b": 5}\nprint(sum(p.values()))','7','Se adună valorile: 2 + 5.')]},
{n:'Numără cu un dicționar',e:[
T('Un tipar foarte folosit','Pentru fiecare element, ia numărul de până acum (sau 0) și adaugă 1.','n = {}\nfor c in "ana":\n    n[c] = n.get(c, 0) + 1\nprint(n)'),
P('Ce afișează codul?','n = {}\nfor c in "banana":\n    n[c] = n.get(c, 0) + 1\nprint(n["a"])','3','Litera a apare de trei ori în „banana”.'),
F('Completează numărătoarea','n = {}\nfor x in [1, 1, 2]:\n    n[x] = n.get(x, ___) + ___\nprint(n)',['0','1'],['x','2'],'Pornești de la 0 și adaugi câte 1.'),
O('Numără voturile',['voturi = ["da", "nu", "da"]','n = {}','for v in voturi:','    n[v] = n.get(v, 0) + 1','print(n)'],'Lista, dicționarul gol, bucla, apoi afișarea.'),
C('Cel mai scump','Afișează numele produsului cel mai scump. Parcurge dicționarul cu |items()|.','preturi = {"pix": 3, "rucsac": 120, "caiet": 6}\n','rucsac','preturi = {"pix": 3, "rucsac": 120, "caiet": 6}\nnume = ""\nmaxim = 0\nfor k, v in preturi.items():\n    if v > maxim:\n        maxim = v\n        nume = k\nprint(nume)',['items|max'],'Ține minte cel mai mare preț de până acum și numele lui.')]},
{n:'Proiect: inventarul',proj:1,e:[
T('Ce construiești','Inventarul unui joc: ce ai, cât ai și ce poți folosi.','inventar = {"poțiune": 2}\ninventar["poțiune"] -= 1'),
P('Încălzire: ce afișează?','inv = {"aur": 10}\ninv["aur"] += 5\nprint(inv["aur"])','15','|+= 5| adaugă la valoarea existentă.'),
C('Lista din rucsac','Afișează fiecare obiect așa: |sabie x1|.','inventar = {"sabie": 1, "poțiune": 3, "cheie": 2}\n','sabie x1\npoțiune x3\ncheie x2','inventar = {"sabie": 1, "poțiune": 3, "cheie": 2}\nfor obiect, n in inventar.items():\n    print(f"{obiect} x{n}")',['for'],'|print(f"{obiect} x{n}")| într-o buclă peste |items()|.'),
C('Folosește obiectul','Scrie |foloseste(nume)|: dacă obiectul există și mai e cel puțin unul, scade 1 și afișează |Folosit: ...|, altfel |Nu ai: ...|.','inventar = {"poțiune": 1}\n\ndef foloseste(nume):\n    \n\nfoloseste("poțiune")\nfoloseste("poțiune")\nfoloseste("scut")','Folosit: poțiune\nNu ai: poțiune\nNu ai: scut','inventar = {"poțiune": 1}\n\ndef foloseste(nume):\n    if inventar.get(nume, 0) > 0:\n        inventar[nume] -= 1\n        print(f"Folosit: {nume}")\n    else:\n        print(f"Nu ai: {nume}")\n\nfoloseste("poțiune")\nfoloseste("poțiune")\nfoloseste("scut")',['if'],'|inventar.get(nume, 0) > 0| acoperă și obiectele care lipsesc.')]}]},
{n:'Erori și clase',d:'Programe care rezistă și cresc',l:[
{n:'try și except',e:[
T('Plasa de siguranță','Dacă apare o eroare în |try|, programul sare la |except| în loc să se oprească.','try:\n    n = int("abc")\nexcept ValueError:\n    print("Nu e număr")'),
M('Potrivește eroarea cu cauza',[['ValueError','int("abc")'],['KeyError','cheie lipsă în dicționar'],['IndexError','poziție lipsă în listă'],['NameError','variabilă inexistentă']]),
P('Ce afișează codul?','try:\n    print(int("12") + 1)\nexcept ValueError:\n    print("eroare")','13','|int("12")| merge, deci |except| nu rulează.'),
F('Prinde împărțirea la zero','___:\n    print(10 / 0)\n___ ZeroDivisionError:\n    print("Nu se poate")',['try','except'],['if','catch'],'În Python se spune |except|, nu catch.'),
Q('Ce afișează codul?','try:\n    print("A")\n    x = [1][5]\n    print("B")\nexcept IndexError:\n    print("C")',['A, C','A, B, C','C'],'La eroare se sare direct la |except|, deci B nu mai apare.')]},
{n:'Prima clasă',e:[
T('Tipare de obiecte','O clasă descrie cum arată un obiect. |__init__| rulează la creare, iar |self| este obiectul însuși.','class Vidra:\n    def __init__(self, nume):\n        self.nume = nume\n\nv = Vidra("Olt")\nprint(v.nume)'),
P('Ce afișează codul?','class Punct:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Punct(3, 8)\nprint(p.y)','8','Al doilea argument ajunge în |self.y|.'),
F('Completează clasa','___ Joc:\n    def __init__(___, titlu):\n        self.titlu = titlu\n\nprint(Joc("Șah").titlu)',['class','self'],['def','this'],'|class| o definește, iar primul parametru e mereu |self|.'),
B('Pe ce rând e greșeala?','class Caine:\n    def __init__(self, nume):\n        nume = nume\n\nprint(Caine("Rex").nume)',2,'Valoarea nu ajunge în obiect. Trebuie |self.nume = nume|.'),
Q('Ce este |v| în |v = Vidra("Olt")|?',null,['un obiect din clasa Vidra','clasa Vidra','un text'],'Clasa e tiparul, iar |v| e un obiect făcut după el.')]},
{n:'Metode și moștenire',e:[
T('Obiecte care fac ceva','O metodă e o funcție din clasă. O clasă poate moșteni alta și schimba doar ce diferă.','class Animal:\n    def sunet(self):\n        return "..."\n\nclass Caine(Animal):\n    def sunet(self):\n        return "Ham"\n\nprint(Caine().sunet())'),
P('Ce afișează codul?','class Contor:\n    def __init__(self):\n        self.n = 0\n    def plus(self):\n        self.n += 1\n\nc = Contor()\nc.plus()\nc.plus()\nprint(c.n)','2','Fiecare apel adaugă 1 la |self.n|.'),
Q('Ce afișează codul?','class A:\n    def f(self):\n        return "A"\nclass B(A):\n    pass\n\nprint(B().f())',['|A|','|B|','eroare'],'|B| moștenește metoda din |A|.'),
O('Construiește clasa și folosește-o',['class Bec:','    def __init__(self):','        self.aprins = False','    def comuta(self):','        self.aprins = not self.aprins','b = Bec()','b.comuta()','print(b.aprins)'],'Clasa întâi, cu |__init__| și metoda, apoi obiectul.'),
C('Dreptunghiul','Scrie clasa |Dreptunghi| cu lățime, înălțime și metoda |aria()|.','\nd = Dreptunghi(4, 5)\nprint(d.aria())','20','class Dreptunghi:\n    def __init__(self, l, h):\n        self.l = l\n        self.h = h\n    def aria(self):\n        return self.l * self.h\n\nd = Dreptunghi(4, 5)\nprint(d.aria())',['class','self'],'|aria| întoarce produsul celor două valori din |self|.')]},
{n:'Proiect final: pușculița',proj:1,e:[
T('Ce construiești','O pușculiță care știe să adune, să scoată bani și să refuze când nu are destui. Folosești clase, metode și decizii.','p = Pusculita()\np.adauga(50)'),
C('Clasa de bază','Scrie |Pusculita| cu |sold| pornit de la 0 și metoda |adauga(suma)|.','\np = Pusculita()\np.adauga(50)\np.adauga(20)\nprint(p.sold)','70','class Pusculita:\n    def __init__(self):\n        self.sold = 0\n    def adauga(self, suma):\n        self.sold += suma\n\np = Pusculita()\np.adauga(50)\np.adauga(20)\nprint(p.sold)',['class','self\\.sold'],'În |__init__| pune |self.sold = 0|.'),
C('Scoate bani','Adaugă metoda |scoate(suma)|: dacă sunt destui bani, îi scade și afișează |Ai scos X|, altfel afișează |Fonduri insuficiente|.','class Pusculita:\n    def __init__(self, sold):\n        self.sold = sold\n\n\np = Pusculita(100)\np.scoate(30)\np.scoate(90)\nprint(p.sold)','Ai scos 30\nFonduri insuficiente\n70','class Pusculita:\n    def __init__(self, sold):\n        self.sold = sold\n    def scoate(self, suma):\n        if suma <= self.sold:\n            self.sold -= suma\n            print(f"Ai scos {suma}")\n        else:\n            print("Fonduri insuficiente")\n\np = Pusculita(100)\np.scoate(30)\np.scoate(90)\nprint(p.sold)',['def scoate','if'],'Verifică |suma <= self.sold| înainte să scazi.')]}]}
]});
