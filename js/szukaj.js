// Szukanie na liście haseł: od początku słów, bez wielkich liter i ogonków.
// Gdy nic nie pasuje, pomagają kolejno: potoczna nazwa, inna końcówka albo literówka, pojedyncze słowo.
const plaski = s => s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ' ');
const POMIJANE = new Set('a i o u w z na do ze we dla nad pod po'.split(' '));

// nazwa z listy = jak ludzie mówią na to samo
export const POTOCZNE = Object.fromEntries(`Akademik=dom studencki,internat
Akwarium=oceanarium
Antarktyda=biegun południowy
Aquapark=park wodny,zjeżdżalnie
Arena gladiatorów=koloseum
Autobus miejski=mpk
Autostrada=ekspresówka
Bacówka=szałas,owce
Bagno=mokradła,moczary
Bal przebierańców=bal maskowy,bal kostiumowy
Balkon=taras
Bar z drinkami=koktajle
Basen=pływalnia
Baza wojskowa=koszary,poligon,wojsko
Biegun północny=arktyka
Biuro=open space,korpo
Blokowisko=osiedle
Boisko szkolne=orlik
Bunkier=schron
Call center=infolinia,telemarketer
Chińska restauracja=chińczyk
Chrzciny=chrzest
Ciemna uliczka=zaułek
Cukiernia=ciastka
Dach wieżowca=drapacz chmur
Dentysta=stomatolog
Dom seniora=dom starców,dom opieki
Domówka=prywatka,impreza w domu
Dworzec kolejowy=stacja kolejowa,peron,pkp
Dyskoteka=klub nocny,disco
Dziki Zachód=western,kowboje
Dżungla=las deszczowy,las tropikalny
Elektrownia jądrowa=elektrownia atomowa,atomówka
Escape room=pokój zagadek
Fast food=burgerownia,hamburgery
Filharmonia=orkiestra
Fryzjer=salon fryzjerski,barber
Gabinet psychologa=terapeuta,psychoterapia
Galeria handlowa=centrum handlowe
Galeria sztuki=wystawa,wernisaż
Gorące źródła=termy
Gospodarstwo rolne=farma,wieś
Grzybobranie=zbieranie grzybów
Helikopter=śmigłowiec
Igrzyska olimpijskie=olimpiada
Jacht=żaglówka
Jarmark bożonarodzeniowy=jarmark świąteczny,targ świąteczny
Jaskinia=grota
Jubiler=złotnik,biżuteria
Kabina ciężarówki=tir
Kamper=camper,przyczepa
Kanały pod miastem=kanalizacja,studzienka
Kantor=wymiana walut
Karetka=ambulans,pogotowie
Kawiarnia=kafejka
Kawiarnia z planszówkami=gry planszowe
Klasztor=zakon
Kocia kawiarnia=kawiarnia z kotami
Kokpit samolotu=kabina pilota
Kolejka górska=rollercoaster
Kolejka linowa=gondola,wyciąg
Komisariat policji=posterunek
Konwent fantastyki=comic con
Kościół=kaplica,msza
Kulig=sanie
Kuter rybacki=łódź rybacka
Kuźnia=kowal
Laponia=wioska Mikołaja
Latający spodek=ufo,kosmici
Lodowisko=łyżwy
Lodziarnia=lody
Lokal wyborczy=wybory,głosowanie
Lumpeks=ciucholand,second hand,szmateks
Łazienka=prysznic
Łódź podwodna=okręt podwodny
Magazyn=hurtownia
Maraton=bieg uliczny
Market budowlany=sklep budowlany
Matura=egzamin
Molo=pomost
Nadmorski deptak=promenada,bulwar
Nauka jazdy=prawo jazdy
Nawiedzony dom=dom strachów,duchy
Oktoberfest=święto piwa
Optyk=okulista
Osiemnastka=18 urodziny,osiemnaste urodziny
Parking podziemny=garaż podziemny
Pasieka=pszczoły,ule
Pchli targ=bazar
Piramida=Egipt
Plaża=morze
Pociąg=kolej,pkp
Poczekalnia u lekarza=przychodnia
Pokaz magii=iluzjonista
Pokaz mody=wybieg
Pole namiotowe=kemping,camping,biwak
Porodówka=oddział położniczy
Port=przystań
Pracownia ceramiki=garncarz
Przedpokój=korytarz
Przejście dla pieszych=pasy,zebra
Pub=piwiarnia
Punkt krwiodawstwa=oddawanie krwi
Remiza strażacka=straż pożarna
Restauracja=knajpa
Rozmowa o pracę=rozmowa kwalifikacyjna,rekrutacja
Rynek starego miasta=starówka
Sala gimnastyczna=wf
Sala sądowa=rozprawa
Sala zabaw=kulki
Salon=pokój dzienny
Salon dla psów=psi fryzjer
Salon gier=automaty
Sanatorium=uzdrowisko
Siedziba tajnych służb=agenci,wywiad
Siłownia=fitness
Skarbiec banku=sejf
Sklep mięsny=rzeźnik,masarnia
Sklep obuwniczy=sklep z butami
Smocza jama=smok wawelski
Stacja benzynowa=tankowanie,paliwo
Stacja meteorologiczna=pogoda
Stadion=mecz
Statek kosmiczny=rakieta
Statek wycieczkowy=rejs
Stok narciarski=narty
Strych=poddasze
Studniówka=bal maturalny
Supermarket=sklep spożywczy,hipermarket
Sylwester na rynku=nowy rok
Szkoła=klasa
Taksówka=taxi
Targ warzywny=warzywniak
Toaleta publiczna=wc,ubikacja,kibel,szalet
Tokio=Japonia
Tor wyścigowy=formuła 1
Uniwersytet=uczelnia,studia
Urząd=ratusz
Wagon sypialny=kuszetka
Warsztat samochodowy=mechanik
Warsztat Świętego Mikołaja=fabryka zabawek
Wesele=ślub
Wesołe miasteczko=lunapark,park rozrywki
Weterynarz=lecznica dla zwierząt
Więzienie=areszt,zakład karny,cela
Wrak statku=Titanic
Wykopaliska=archeolog
Zapora wodna=tama
Zoo=ogród zoologiczny
Akordeon=harmonia
Banknot=pieniądze
Bateria=akumulator
Bęben=perkusja
Butelka dla niemowlaka=smoczek
Chleb=bochenek
Choinka=drzewko świąteczne
Czapka z daszkiem=bejsbolówka
Diament=brylant
Dżinsy=jeansy,spodnie
Fajerwerki=petardy,sztuczne ognie
Grzyb=muchomor
Jo-jo=yoyo
Kanapa=sofa
Karta płatnicza=karta kredytowa,karta bankowa
Klapki=japonki
Kompas=busola
Koperta=list
Kosz na śmieci=śmietnik
Laptop=komputer
Lupa=szkło powiększające
Maszynka do golenia=golarka,żyletka,brzytwa
Moneta=pieniądze
Motocykl=motor
Pad do konsoli=kontroler
Pajęczyna=sieć pająka
Pączek=donut
Pianino=fortepian
Pluszowy miś=maskotka
Portmonetka=portfel
Prezent=upominek
Sedes=kibel,muszla klozetowa,toaleta,ubikacja
Strzykawka=zastrzyk
Sygnalizacja świetlna=światła
Szminka=pomadka
Sztućce=widelec,nóż
Śrubokręt=wkrętak
Tabletka=pigułka,lek
Telefon=komórka,smartfon
Teleskop=luneta
Traktor=ciągnik
Trampki=tenisówki
Żaglówka=jacht
Dominikana=Punta Cana
Czechy=Republika Czeska
Holandia=Niderlandy
Indonezja=Bali
Portugalia=Madera
RPA=Republika Południowej Afryki,Afryka Południowa
Stany Zjednoczone=USA,Ameryka
Tanzania=Zanzibar
Wielka Brytania=Anglia,Zjednoczone Królestwo
Zjednoczone Emiraty Arabskie=Dubaj,ZEA
Adwokat=prawnik,mecenas
Agent nieruchomości=pośrednik
Akrobata=cyrkowiec
Astronauta=kosmonauta
Baletnica=tancerka
Bankier=bankowiec
Budowlaniec=murarz,robotnik
Detektyw=śledczy
DJ=didżej
Dozorca=stróż,cieć
Dyrektor=prezes,szef
Dziennikarz=reporter
Farmaceuta=aptekarz
Fizjoterapeuta=rehabilitant
Florysta=kwiaciarka
Haker=hacker
Kierowca ciężarówki=tirowiec
Kierowca rajdowy=rajdowiec
Kolarz=rowerzysta
Komik=kabareciarz,stand-uper
Kosmetyczka=manikiurzystka
Ksiądz=proboszcz,kapłan
Kurier=dostawca paczek
Lekarz=doktor
Magik=iluzjonista
Makler giełdowy=broker
Marynarz=żeglarz
Maszynista=kolejarz
Motorniczy=kierowca tramwaju
Nauczyciel=belfer,profesor
Naukowiec=badacz
Ochroniarz=bramkarz
Operator dźwigu=dźwigowy
Opiekunka do dzieci=niania
Pasterz=baca
Perkusista=bębniarz
Pielęgniarka=siostra
Piłkarz=futbolista
Pilot=lotnik
Piosenkarz=wokalista
Pisarz=autor książek
Pogodynka=meteorolog
Policjant=glina
Programista=informatyk
Psycholog=terapeuta
Ratownik medyczny=pogotowie
Rekruter=kadrowa
Rolnik=farmer
Rzeźnik=masarz
Sędzia piłkarski=arbiter
Stewardesa=personel pokładowy
Strażnik więzienny=klawisz
Taksówkarz=kierowca taksówki
Żołnierz=wojskowy
Babeczka=muffinka
Boczek=bekon
Borówki=jagody
Budyń=pudding
Burrito=tortilla
Chipsy=czipsy
Ciastko=herbatnik
Cukierek=landrynka
Czereśnie=wiśnie
Grochówka=zupa grochowa
Grzyby=pieczarki
Hamburger=burger,cheeseburger
Kanapka=sandwich
Karma dla psa=psie jedzenie
Kebab=gyros
Ketchup=keczup
Konserwa=puszka
Lasagne=lasagna,lazania
Małże=ostrygi
Masło orzechowe=krem orzechowy
Obwarzanek=bajgiel
Popcorn=prażona kukurydza
Rogalik=croissant
Rosół=zupa z kury
Spaghetti=makaron
Szarlotka=jabłecznik
Zupka chińska=zupka instant
Żelki=misie żelowe
Biret=czapka absolwenta
Dżojstik=joystick
Flet=fujarka
Jednoręki bandyta=automat do gier
Karton=paczka,pudełko
Kłębek wełny=włóczka
Kokarda=wstążka
Koszulka=podkoszulek
Krótkie spodenki=szorty
Płyta CD=kompakt
Rolki=łyżworolki,wrotki
Strój kąpielowy=kostium kąpielowy,bikini
Sztylet=miecz
Torebka damska=torba`.split('\n').map(l => { const [nazwa, inne] = l.split('='); return [nazwa, inne.split(',')]; }));

const pamiec = new Map();
function slowa(tekst) {
  let o = pamiec.get(tekst);
  if (!o) {
    const n = plaski(tekst);
    o = { n, d: tekst.toLowerCase(), zbite: n.replace(/ /g, ''), sl: [...n.matchAll(/\S+/g)].map(m => ({ t: m[0], i: m.index })).filter(s => !s.i || !POMIJANE.has(s.t)) };
    pamiec.set(tekst, o);
  }
  return o;
}
// „o” pasuje też do „ó”, ale wpisane „ó” szuka właśnie „ó”
const scisle = (o, i, t) => [...t.d].every((z, k) => z === t.t[k] || z === o.d[i + k]);

// ile: 0 = tak zaczyna się cała nazwa, 1 = tak zaczynają się słowa w środku; zn = miejsca do wyróżnienia
function wprost(tekst, f, tok) {
  const o = slowa(tekst), zn = [];
  if (o.n.startsWith(f.t)) return { ile: 0, zn: [[0, f.t.length]], ok: scisle(o, 0, f) };
  if (f.t.length > 2 && o.zbite.startsWith(f.t.replace(/ /g, ''))) return { ile: 0, zn, ok: true };
  let ok = true;
  for (const t of tok) {
    const pas = o.sl.filter(s => s.t.startsWith(t.t) && !zn.some(z => z[0] === s.i)), s = pas.find(s => scisle(o, s.i, t)) || pas[0];
    if (!s) return null;
    ok &&= scisle(o, s.i, t); zn.push([s.i, s.i + t.t.length]);
  }
  return { ile: 1, zn, ok };
}

// ile liter dzieli wpisany tekst od początku słowa (zamiana sąsiednich liter to jeden błąd)
function roznica(a, b) {
  let pp, p = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1);
    }
    pp = p; p = c;
  }
  return Math.min(...p);
}
const wspolne = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; };
function podobne(tekst, tok) {
  let ile = 0;
  for (const { t } of tok) {
    let naj = 9;
    for (const s of slowa(tekst).sl) {
      if (s.t.startsWith(t)) { naj = 0; break; }
      if (t.length < 4) continue;
      const r = roznica(t, s.t), w = wspolne(t, s.t);
      if (r <= (t.length > 6 ? 2 : 1)) naj = Math.min(naj, r);
      if (w >= Math.max(3, Math.ceil(t.length * .6))) naj = Math.min(naj, t.length - w);
    }
    if (naj === 9) return null;
    ile += naj;
  }
  return { ile, zn: [] };
}

// Pula ma być ułożona od A do Z i taka zostaje w obrębie każdej grupy wyników.
// Zwraca { trafienia: [{ h, ile, zn, inaczej }], blisko }, blisko = nic nie pasuje dokładnie
export function szukaj(pula, wpis) {
  const d = wpis.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), f = { d, t: plaski(d) };
  if (!d) return { trafienia: pula.map(h => ({ h, ile: 0, zn: [] })), blisko: false };
  const wsz = d.split(' ').map(d => ({ d, t: plaski(d) })), zn = wsz.filter(t => !POMIJANE.has(t.t)), tok = zn.length ? zn : wsz;
  const zbierz = ocena => pula.map(h => ({ ...ocena(h), h })).filter(x => x.zn).sort((a, b) => a.ile - b.ile);
  const inaczej = (h, cale) => { const p = (POTOCZNE[h.nazwa] || []).find(p => cale ? plaski(p) === f.t : wprost(p, f, tok)); return p && { ile: 2, zn: [], inaczej: p }; };
  let trafienia = zbierz(h => wprost(h.nazwa, f, tok));
  if (trafienia.some(x => x.ok)) trafienia = trafienia.filter(x => x.ok);
  if (trafienia.length) trafienia.push(...zbierz(h => !trafienia.some(x => x.h === h) && inaczej(h, true)));
  else if (f.t.length > 1) trafienia = zbierz(h => inaczej(h));
  if (trafienia.length) return { trafienia, blisko: false };
  trafienia = zbierz(h => podobne(h.nazwa, tok));
  if (trafienia.length) trafienia = trafienia.filter(x => x.ile === trafienia[0].ile);
  else if (tok.length > 1) trafienia = zbierz(h => tok.some(t => t.t.length > 2 && wprost(h.nazwa, t, [t])) && { ile: 0, zn: [] });
  return { trafienia, blisko: true };
}
