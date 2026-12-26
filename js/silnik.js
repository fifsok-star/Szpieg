// Zasady gry. Działa tylko u hosta; reszta graczy dostaje gotowy widok bez cudzych sekretów.
import { HASLA, AWATARY, KATEGORIE, BAZOWE, losowyAwatar } from './hasla.js';
import { PYTANIA } from './pytania.js';

export const WERSJA = 4; // rośnie, gdy zmienia się to, co host wysyła gościom
const LISTY = 3; // od tej wersji listy haseł są takie jak teraz; starszy gość dostaje krótką listę od hosta
export const MAX = 16, MIN = 3, LISTA = 24, MIN_DWOCH = 5, RUNDY = [3, 5, 8, 0]; // 0 = tyle rund, ilu graczy
const Z_GOTOWOSCIA = 3; // gość ze starszą grą nie ma przycisku gotowości, więc go nie blokujemy
const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const tasuj = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wsp = s => String(s).trim().toLocaleLowerCase('pl');

export function nowaGra(kod) {
  return { kod, faza: 'lobby', kategorie: [...BAZOWE], worek: [], ileRund: 0, szpiegow: 1, gracze: [], nast: 1, runda: 0, rund: 0, r: null, uzyteHasla: [], uzytePyt: {} };
}

export class Silnik {
  constructor(stan) {
    this.s = stan; stan.ileRund ??= 0; stan.szpiegow ??= 1; stan.worek ??= [];
    if (HASLA[stan.tryb]) stan.kategorie = [stan.tryb]; // dawny wybór: tylko miejsca albo tylko rzeczy
    delete stan.tryb;
    stan.kategorie = (stan.kategorie || []).filter(k => HASLA[k]); if (!stan.kategorie.length) stan.kategorie = [...BAZOWE];
    for (const k in KATEGORIE) stan.uzytePyt[k] ??= [];
    const r = stan.r; // gra zapisana w starszej wersji
    if (r && !r.szpiedzy) { r.szpiedzy = [r.szpieg]; r.jawni = []; r.zm = r.wynik?.zm || {}; r.wpadka = null; }
    if (r && !r.wiedza) { r.wiedza = []; r.glosy = {}; if (stan.faza === 'wskazuje') { stan.faza = 'decyzja'; r.kto = null; } }
  }
  czynni() { return this.s.gracze.filter(p => !this.s.r.jawni.includes(p.id)); }
  ukryci() { return this.s.r.szpiedzy.filter(id => !this.s.r.jawni.includes(id)); }
  g(id) { return this.s.gracze.find(p => p.id === id); }
  poPid(pid) { return this.s.gracze.find(p => p.pid === pid); }

  dolacz(pid, nick, av) {
    const s = this.s;
    let p = this.poPid(pid);
    if (p) { p.on = true; return { ok: true, p }; }
    nick = String(nick || '').replace(/\s+/g, ' ').trim().slice(0, 14);
    if (!nick) return { blad: 'nick' };
    const ten = s.gracze.find(q => wsp(q.nick) === wsp(nick));
    // ktoś wraca z nowego okna pod tym samym nickiem
    if (ten && !ten.on && !ten.host) { ten.pid = pid; ten.on = true; ten.n = 0; return { ok: true, p: ten }; }
    if (ten) return { blad: s.faza === 'lobby' ? 'zajety' : 'polaczony' };
    if (s.faza !== 'lobby') return { blad: 'trwa' }; // rozdanie kart zamyka pokój, wracają tylko rozłączeni
    if (s.gracze.length >= MAX) return { blad: 'pelny' };
    if (!AWATARY.includes(av) || s.gracze.some(q => q.av === av)) av = losowyAwatar(s.gracze.map(q => q.av));
    p = { id: s.nast++, pid, nick, av, pkt: 0, bylSzpiegiem: 0, on: true, host: !s.gracze.length, n: 0 };
    s.gracze.push(p);
    return { ok: true, p };
  }

  usun(id) {
    const s = this.s, r = s.r, p = this.g(id);
    if (!p || p.host) return false;
    s.gracze = s.gracze.filter(q => q !== p);
    if (s.faza === 'wynik') this.sprawdz();
    if (s.faza === 'lobby' || s.faza === 'koniec' || s.faza === 'wynik') return true;
    if (s.gracze.length < MIN) { this.zakoncz(); return true; }
    const bylSzp = r.szpiedzy.includes(id);
    r.szpiedzy = r.szpiedzy.filter(x => x !== id); r.jawni = r.jawni.filter(x => x !== id);
    if (bylSzp && !this.ukryci().length) { s.runda--; this.rozdaj('Szpieg wyszedł z gry. Rozdajemy tę rundę od nowa.'); return true; }
    if (bylSzp) { r.ilu = r.szpiedzy.length; r.info = 'Jeden ze szpiegów wyszedł z gry. Drugi wciąż gra.'; }
    const i = r.kolej.indexOf(id);
    r.kolej = r.kolej.filter(x => x !== id);
    if (s.faza === 'pytania') {
      if (i >= 0 && i < r.idx) r.idx--;
      else if (i === r.idx) this.pytanie();
    }
    if (r.kto === id) { r.kto = null; if (s.faza === 'zgaduje') s.faza = 'decyzja'; }
    r.pas = r.pas.filter(x => x !== id); r.wiedza = r.wiedza.filter(x => x !== id); delete r.glosy[id];
    for (const k in r.glosy) if (r.glosy[k] === id) delete r.glosy[k]; // ten głos trzeba oddać od nowa
    this.sprawdz();
    return true;
  }

  // każdy gość potwierdza gotowość w poczekalni; host robi to, rozdając karty
  gotowy(p) { return !!(p.host || p.got || !(p.wer >= Z_GOTOWOSCIA)); }

  start() {
    const s = this.s;
    if (s.gracze.length < MIN || !s.gracze.every(p => this.gotowy(p))) return false;
    s.gracze.forEach(p => { p.pkt = 0; p.bylSzpiegiem = 0; p.got = false; });
    s.runda = 0; s.rund = s.ileRund || s.gracze.length;
    this.rozdaj();
    return true;
  }

  rozdaj(info = null) {
    const s = this.s;
    s.runda++;
    const kat = this.kategoria();
    let pula = HASLA[kat].filter(h => !s.uzyteHasla.includes(h.id));
    if (pula.length < 10) { s.uzyteHasla = s.uzyteHasla.filter(x => !x.startsWith(kat)); pula = HASLA[kat]; }
    const haslo = pula[rnd(pula.length)];
    s.uzyteHasla.push(haslo.id);
    // kto był już szpiegiem, ma mniejszą szansę, ale nigdy zerową
    const szpiedzy = [];
    for (let ile = s.szpiegow === 2 && s.gracze.length >= MIN_DWOCH ? 2 : 1; ile--;) {
      const pula = s.gracze.filter(p => !szpiedzy.includes(p.id)), wagi = pula.map(p => [12, 4, 1][Math.min(2, p.bylSzpiegiem)]);
      let x = rnd(wagi.reduce((a, b) => a + b)), i = 0;
      while (x >= wagi[i]) x -= wagi[i++];
      szpiedzy.push(pula[i].id);
    }
    szpiedzy.forEach(id => this.g(id).bylSzpiegiem++);
    s.r = { kat, haslo: haslo.id, szpiedzy, ilu: szpiedzy.length, jawni: [], zm: {}, wpadka: null, gotowi: [], kolej: [], idx: 0, kolejka: 0, pyt: null, nrPyt: 0,
      pas: [], wiedza: [], glosy: {}, kto: null, lista: null, wynik: null, info };
    s.faza = 'karty';
  }

  // kategorie idą kolejno z potasowanego worka, więc każda włączona się pojawi
  kategoria() {
    const s = this.s, ost = s.r?.kat;
    s.worek = s.worek.filter(k => s.kategorie.includes(k));
    if (!s.worek.length) { s.worek = tasuj(s.kategorie); if (s.worek[0] === ost) s.worek.push(s.worek.shift()); }
    return s.worek.shift();
  }

  kolejka() {
    const s = this.s, r = s.r, ost = r.kolej[r.kolej.length - 1];
    let k = tasuj(this.czynni().map(p => p.id));
    if (k[0] === ost && k.length > 1) k.push(k.shift()); // nikt nie odpowiada dwa razy pod rząd
    r.kolej = k; r.idx = 0; r.kolejka++; r.pas = []; r.wiedza = []; r.glosy = {}; r.wpadka = null; r.info = null;
    s.faza = 'pytania';
    this.pytanie();
  }

  pytanie() {
    const s = this.s, r = s.r;
    if (r.idx >= r.kolej.length) { s.faza = 'decyzja'; r.pas = []; r.pyt = null; return; }
    let u = s.uzytePyt[r.kat]; const P = PYTANIA[r.kat];
    if (u.length >= P.length - 5) u = s.uzytePyt[r.kat] = u.slice(-20);
    let wolne = P.map((_, i) => i).filter(i => !u.includes(i));
    const n = wolne[rnd(wolne.length)];
    u.push(n); r.pyt = P[n]; r.nrPyt++;
  }

  ostatnia() { return this.s.runda >= this.s.rund || this.s.gracze.length < MIN; }
  // po odliczaniu, uruchamia host
  nastepna() {
    if (this.s.faza !== 'wynik' || !this.s.r.odlicz) return false;
    if (this.ostatnia()) this.zakoncz(); else this.rozdaj();
    return true;
  }

  sprawdz() {
    const s = this.s, r = s.r;
    if (s.faza === 'wynik') { // rozłączeni nie blokują reszty
      const obecni = s.gracze.filter(p => p.on);
      if (!r.odlicz && !this.ostatnia() && r.dalej?.length && obecni.every(p => r.dalej.includes(p.id))) { r.odlicz = true; return true; }
      return false;
    }
    if (s.faza === 'karty') {
      if (s.gracze.every(p => r.gotowi.includes(p.id))) this.kolejka();
    } else if (s.faza === 'decyzja') {
      // rusza, gdy zdecydują się wszyscy obecni; szpieg do tej chwili może jeszcze zgadywać
      const obecni = this.czynni().filter(p => p.on);
      if (!obecni.every(p => r.pas.includes(p.id) || r.wiedza.includes(p.id))) return;
      if (!obecni.some(p => r.wiedza.includes(p.id))) return this.kolejka();
      r.glosy = {}; r.wpadka = null; r.info = null; s.faza = 'glosowanie';
    } else if (s.faza === 'glosowanie') {
      const czekamy = r.wiedza.filter(id => this.g(id)?.on && !r.glosy[id]);
      if (czekamy.length) return;
      if (Object.keys(r.glosy).length) this.rozstrzygnij(); else this.kolejka();
    }
  }

  // Wszystkie głosy naraz: trafienie +1, pudło -1. Każde pudło kończy rundę.
  rozstrzygnij() {
    const s = this.s, r = s.r;
    const glosy = Object.entries(r.glosy).map(([k, cel]) => ({ kto: +k, cel, ok: r.szpiedzy.includes(cel) }));
    glosy.forEach(g => this.punkty(g.kto, g.ok ? 1 : -1));
    r.lapali = [...new Set([...(r.lapali || []), ...glosy.filter(g => g.ok).map(g => g.kto)])]; // przy dwóch szpiegach zbiera się z obu głosowań
    const zlapani = [...new Set(glosy.filter(g => g.ok).map(g => g.cel))];
    zlapani.forEach(id => { this.punkty(id, -1); r.jawni.push(id); });
    const pudla = glosy.some(g => !g.ok), ukryci = this.ukryci();
    if (pudla) ukryci.forEach(id => this.punkty(id, 1));
    if (pudla || !ukryci.length) return this.wynik(zlapani.length ? 'zlapany' : 'pudlo', null, null, null, glosy);
    r.wpadka = { typ: 'zlapany', szpieg: zlapani[0], trafili: glosy.map(g => g.kto), strzal: null };
    r.pas = []; r.wiedza = []; r.glosy = {}; s.faza = 'decyzja';
  }

  punkty(id, n) { const z = this.s.r.zm; this.g(id).pkt += n; z[id] = (z[id] || 0) + n; }

  // Szpieg źle zgadł. Jeśli drugi jest wciąż ukryty, runda trwa.
  wpadka(typ, kto, szpieg, strzal = null) {
    const s = this.s, r = s.r;
    this.punkty(szpieg, -1);
    r.jawni.push(szpieg); r.kto = null;
    if (!this.ukryci().length) return this.wynik(typ, kto, strzal, szpieg);
    r.wpadka = { typ, kto, szpieg, strzal }; s.faza = 'decyzja'; this.sprawdz();
  }

  wynik(typ, kto, strzal = null, cel = null, glosy = []) {
    const s = this.s, r = s.r;
    if (typ === 'zgadl') this.punkty(kto, 2);
    r.wynik = { typ, kto, strzal, cel, glosy, lapali: r.lapali || [], zm: r.zm };
    r.dalej = []; r.odlicz = false;
    s.faza = 'wynik';
  }

  zakoncz() { this.s.faza = 'koniec'; }

  // Zwraca true, gdy stan się zmienił
  akcja(id, a) {
    const s = this.s, r = s.r, p = this.g(id);
    if (!p) return false;
    const F = s.faza;
    switch (a.typ) {
      case 'awatar': if (F !== 'lobby' || !AWATARY.includes(a.av) || s.gracze.some(q => q.av === a.av)) return false; p.av = a.av; return true;
      case 'kategoria': { // włącza lub wyłącza, ostatnia zostaje włączona
        const wsz = Object.keys(KATEGORIE), k = wsz.filter(x => s.kategorie.includes(x) !== (x === a.kat));
        if (!p.host || F !== 'lobby' || !wsz.includes(a.kat) || !k.length) return false;
        s.kategorie = k; s.worek = []; return true;
      }
      case 'rundy': if (!p.host || F !== 'lobby' || !RUNDY.includes(a.ile)) return false; s.ileRund = a.ile; return true;
      case 'szpiegow': if (!p.host || F !== 'lobby' || ![1, 2].includes(a.ile)) return false; s.szpiegow = a.ile; return true;
      case 'gotow': if (F !== 'lobby' || p.host || !!p.got === !!a.tak) return false; p.got = !!a.tak; return true;
      case 'start': return p.host && F === 'lobby' && this.start();
      case 'gotowy': if (F !== 'karty' || r.gotowi.includes(id)) return false; r.gotowi.push(id); this.sprawdz(); return true;
      case 'odp': // odpowiadający kończy, host może pomóc
        if (F !== 'pytania' || a.nr !== r.nrPyt || !(p.host || r.kolej[r.idx] === id)) return false;
        r.idx++; this.pytanie(); return true;
      case 'inne': if (F !== 'pytania' || a.nr !== r.nrPyt || !(p.host || r.kolej[r.idx] === id)) return false;
        this.pytanie(); return true;
      case 'pas': if (F !== 'decyzja' || a.k !== r.kolejka || r.pas.includes(id) || r.jawni.includes(id)) return false;
        r.wiedza = r.wiedza.filter(x => x !== id); r.pas.push(id); r.info = null; this.sprawdz(); return true;
      case 'wiem':
        if (F !== 'decyzja' || r.jawni.includes(id)) return false;
        if (r.szpiedzy.includes(id)) {
          r.kto = id; r.wpadka = null; r.info = null;
          r.lista = p.host || p.wer >= LISTY ? null : this.krotkaLista();
          s.faza = 'zgaduje';
        } else {
          if (r.wiedza.includes(id)) return false;
          r.pas = r.pas.filter(x => x !== id); r.wiedza.push(id); r.info = null; this.sprawdz();
        }
        return true;
      case 'cofnij': // rezygnacja z głosu
        if (F !== 'glosowanie' || !r.wiedza.includes(id) || r.glosy[id]) return false;
        r.wiedza = r.wiedza.filter(x => x !== id); this.sprawdz(); return true;
      case 'wskaz': {
        const cel = this.g(a.cel);
        if (F !== 'glosowanie' || !r.wiedza.includes(id) || r.glosy[id] || !cel || cel.id === id || r.jawni.includes(cel.id)) return false;
        r.glosy[id] = cel.id; this.sprawdz(); return true;
      }
      case 'haslo':
        if (F !== 'zgaduje' || id !== r.kto || !(r.lista ? r.lista.includes(a.h) : HASLA[r.kat].some(h => h.id === a.h))) return false;
        if (a.h === r.haslo) this.wynik('zgadl', id, a.h, id); else this.wpadka('niezgadl', id, id, a.h);
        return true;
      case 'dalej': if (F !== 'wynik' || a.runda !== s.runda) return false;
        if (this.ostatnia()) { if (!p.host) return false; this.zakoncz(); return true; }
        r.dalej ??= []; if (r.dalej.includes(id)) return false;
        r.dalej.push(id); this.sprawdz(); return true;
      case 'bezczekania': if (!p.host || F !== 'wynik' || r.odlicz || this.ostatnia()) return false; r.odlicz = true; return true;
      case 'pomin': // host przerywa rundę bez punktów, np. gdy komuś padł telefon
        if (!p.host || ['lobby', 'wynik', 'koniec'].includes(F)) return false; this.wynik('pominieta', null); return true;
      case 'wyrzuc': return p.host && this.usun(a.kogo);
      case 'wychodze': return this.usun(id);
      case 'lobby': if (!p.host || F === 'lobby') return false;
        s.faza = 'lobby'; s.r = null; s.gracze.forEach(q => { q.pkt = 0; q.bylSzpiegiem = 0; q.got = false; }); return true;
    }
    return false;
  }

  haslo() { return HASLA[this.s.r.kat].find(h => h.id === this.s.r.haslo); }
  // 24 hasła dla telefonu z grą otwartą jeszcze przed zmianą na pełną listę
  krotkaLista() {
    const { kat } = this.s.r, h = this.haslo(), inne = tasuj(HASLA[kat].filter(x => x.id !== h.id));
    const bliskie = inne.filter(x => x.grupa === h.grupa).slice(0, 9);
    const reszta = inne.filter(x => !bliskie.includes(x)).slice(0, LISTA - 1 - bliskie.length);
    return [h, ...bliskie, ...reszta].sort((x, y) => x.nazwa.localeCompare(y.nazwa, 'pl')).map(x => x.id);
  }

  widok(id) {
    const s = this.s, r = s.r, p = this.g(id);
    const v = { kod: s.kod, faza: s.faza, ja: id, kategorie: s.kategorie, tryb: 'mix', ileRund: s.ileRund, szpiegow: s.szpiegow, runda: s.runda, rund: s.rund,
      gracze: s.gracze.map(p => ({ id: p.id, nick: p.nick, av: p.av, pkt: p.pkt, on: p.on, host: p.host, ...(s.faza === 'lobby' && { got: this.gotowy(p) }) })) };
    if (!r || !p) return v;
    const szp = r.szpiedzy.includes(id), pok = h => { const { nazwa, img } = HASLA[r.kat].find(x => x.id === h); return { id: h, nazwa, img }; };
    // nikt nie dostaje imion tych, którzy wiedzą: przy 4 z 5 osób od razu byłoby widać szpiega
    // liczba dopiero w głosowaniu, bo wcześniej rosłaby w chwili czyjegoś kliknięcia
    const ja = L => L.filter(x => x === id), glos = s.faza === 'glosowanie', stary = !p.host && !(p.wer >= 4);
    v.r = { klucz: s.runda + ':' + r.haslo.length + ':' + s.uzyteHasla.length, kat: r.kat, info: r.info, gotowi: r.gotowi, kolej: r.kolej, idx: r.idx, kolejka: r.kolejka,
      pyt: r.pyt, nrPyt: r.nrPyt, pas: r.pas.concat(r.wiedza.filter(x => x !== id)).sort((a, b) => a - b), ileWie: glos ? r.wiedza.length : 0, ileOddalo: Object.keys(r.glosy).length,
      wiedza: stary && glos ? [...ja(r.wiedza), ...r.wiedza.filter(x => x !== id).map((_, i) => -1 - i)] : ja(r.wiedza), oddali: ja(Object.keys(r.glosy).map(Number)), kto: r.kto === id ? id : null, ilu: r.ilu || 1, jawni: r.jawni,
      wpadka: r.wpadka && { ...r.wpadka, strzal: r.wpadka.strzal && pok(r.wpadka.strzal) } };
    if (s.faza !== 'koniec') v.r.karta = szp ? { szpieg: true } : pok(r.haslo);
    if (s.faza === 'zgaduje' && r.kto === id && r.lista) v.r.lista = r.lista.map(pok);
    if (r.wynik && s.faza === 'wynik') v.r.wynik = { ...r.wynik, strzal: r.wynik.strzal && pok(r.wynik.strzal), szpiedzy: r.szpiedzy, haslo: pok(r.haslo), dalej: r.dalej || [], odlicz: !!r.odlicz, ostatnia: this.ostatnia() };
    return v;
  }
}
