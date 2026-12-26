// Host prowadzi grę, goście wysyłają akcje i dostają swój widok.
import { Silnik, nowaGra, WERSJA } from './silnik.js';
import { Siec, temat, klucz, szyfruj, odszyfruj, los } from './siec.js';

const LITERY = 'ABCDEFGHJKLMNPRSTUWXYZ';
export const nowyKod = () => [...crypto.getRandomValues(new Uint32Array(4))].map(x => LITERY[x % LITERY.length]).join('');
const HISTORIA = 'szpieg-uzyte';
const JA = 'szpieg-host';

export class Host {
  constructor({ nick, av, stan, naWidok, naSiec }) {
    this.naWidok = naWidok;
    this.kod = stan ? stan.kod : nowyKod();
    const s = stan || nowaGra(this.kod);
    if (!stan) { try { Object.assign(s, JSON.parse(localStorage.getItem(HISTORIA)) || {}); } catch {} }
    this.gra = new Silnik(s);
    this.widziany = {}; this.seq = Date.now(); this.klucze = {}; this.kolejka = Promise.resolve();
    if (!stan) this.gra.dolacz(JA, nick, av);
    s.gracze.forEach(p => { this.widziany[p.id] = Date.now(); });
    this.siec = new Siec(naSiec);
    this.gotowe = this.uruchom();
    this.tik = setInterval(() => this.obecnosc(), 3000);
  }
  async uruchom() {
    this.k = await klucz(this.kod); const t = await temat(this.kod);
    this.siec.bezposrednio(t.replace('/', '-'), true);
    this.siec.sluchaj(t, d => { this.kolejka = this.kolejka.then(() => this.odbierz(d)).catch(() => {}); });
    this.zmiana();
  }
  async kanal(pid) { return this.klucze[pid] ||= { t: await temat(this.kod + '|' + pid), k: await klucz(this.kod + '|' + pid) }; }
  async doPid(pid, o) { const c = await this.kanal(pid); this.siec.wyslij(c.t, await szyfruj(c.k, o)); }
  async odbierz(d) {
    const m = await odszyfruj(this.k, d), pid = m.pid;
    if (typeof pid !== 'string' || pid.length < 10) return;
    if (this.wyszedl) return this.doPid(pid, { blad: 'koniec' }); // pokój właśnie się zamyka
    let p = this.gra.poPid(pid), zm = false;
    if (!p) {
      if (m.t !== 'hej') return;
      const w = this.gra.dolacz(pid, m.nick, m.av);
      if (w.blad) return this.doPid(pid, { blad: m.byl && w.blad === 'trwa' ? 'usuniety' : w.blad });
      p = w.p; zm = true;
    }
    if (!p.on) { p.on = true; zm = true; }
    this.widziany[p.id] = Date.now();
    if (m.t === 'hej' && p.wer !== (m.wer || 1)) { p.wer = m.wer || 1; zm = true; }
    if (m.t === 'akcja' && m.n > p.n) {
      p.n = m.n;
      if (['kategoria', 'rundy', 'szpiegow', 'start', 'bezczekania', 'pomin', 'wyrzuc', 'lobby'].includes(m.a?.typ)) return;
      if (this.gra.akcja(p.id, m.a)) zm = true;
    }
    if (zm) this.zmiana(); else this.wyslijDo(p);
  }
  obecnosc() {
    let zm = false;
    for (const p of this.gra.s.gracze) if (!p.host && p.on && Date.now() - (this.widziany[p.id] || 0) > 14000) { p.on = false; zm = true; }
    if (zm && ['wynik', 'decyzja', 'glosowanie'].includes(this.gra.s.faza)) this.gra.sprawdz();
    if (zm) this.zmiana();
  }
  ja() { return this.gra.s.gracze.find(p => p.host); }
  akcja(a) {
    const kto = a.typ === 'wyrzuc' && this.gra.g(a.kogo);
    if (this.gra.akcja(this.ja().id, a)) { if (kto) this.doPid(kto.pid, { blad: 'usuniety' }); this.zmiana(); }
  }
  wyslijDo(p) { if (!p.host) this.doPid(p.pid, { seq: this.seq = Math.max(Date.now(), this.seq + 1), ack: p.n, w: this.gra.widok(p.id) }); }
  zmiana() {
    const s = this.gra.s, licz = s.faza === 'wynik' && s.r.odlicz;
    if (licz && !this.start) this.start = setTimeout(() => { this.start = null; if (this.gra.nastepna()) this.zmiana(); }, 5000);
    if (!licz && this.start) { clearTimeout(this.start); this.start = null; }
    try {
      const j = JSON.stringify({ czas: Date.now(), stan: s });
      sessionStorage.setItem('szpieg-host', j); localStorage.setItem('szpieg-host', j);
      localStorage.setItem(HISTORIA, JSON.stringify({ uzyteHasla: s.uzyteHasla, uzytePyt: s.uzytePyt, kategorie: s.kategorie, ileRund: s.ileRund, szpiegow: s.szpiegow }));
    } catch {}
    s.gracze.forEach(p => this.wyslijDo(p));
    this.naWidok(this.gra.widok(this.ja().id));
  }
  obudz() { const t = Date.now(); this.gra.s.gracze.forEach(p => { this.widziany[p.id] = t; }); this.siec.obudz(); this.zmiana(); }
  wyjdz() { this.wyszedl = true; this.gra.s.gracze.forEach(p => { if (!p.host) this.doPid(p.pid, { blad: 'koniec' }); }); clearInterval(this.tik); clearTimeout(this.start); setTimeout(() => this.siec.stop(), 700); }
}

export class Gosc {
  constructor({ kod, nick, av, pid, naWidok, naBlad, naSiec, naHosta }) {
    Object.assign(this, { kod, nick, av, naWidok, naBlad, naHosta });
    this.byl = !!pid; this.pid = pid || los(20); this.seq = 0; this.n = 0; this.czeka = []; this.ostatnio = 0; this.start = Date.now();
    this.siec = new Siec(ok => { naSiec(ok); if (ok) this.hej(); });
    this.uruchom();
  }
  async uruchom() {
    this.k = await klucz(this.kod); this.t = await temat(this.kod);
    const k2 = await klucz(this.kod + '|' + this.pid);
    this.siec.sluchaj(await temat(this.kod + '|' + this.pid), async d => { try { this.odbierz(await odszyfruj(k2, d)); } catch {} });
    this.siec.bezposrednio(this.t.replace('/', '-'), false);
    this.hej();
    let i = 0;
    this.tik = setInterval(() => {
      if (this.czeka.length) this.wyslijAkcje();
      if (++i % 3 === 0 || !this.ostatnio) this.hej();
      const cisza = Date.now() - (this.ostatnio || this.start);
      if (!this.ostatnio && cisza > 20000) return this.stop(this.siec.ok ? 'brak' : 'siec');
      this.naHosta(cisza < 11000);
    }, 1300);
  }
  async pub(o) { if (this.t) this.siec.wyslij(this.t, await szyfruj(this.k, { pid: this.pid, ...o })); }
  hej() { return this.pub({ t: 'hej', nick: this.nick, av: this.av, byl: this.byl, wer: WERSJA }); }
  odbierz(m) {
    if (this.koniec) return;
    if (m.blad) return this.stop(m.blad);
    if (m.seq <= this.seq) return;
    this.seq = m.seq; this.ostatnio = Date.now(); this.byl = true;
    this.czeka = this.czeka.filter(a => a.n > m.ack);
    this.naHosta(true); this.naWidok(m.w);
  }
  akcja(a) { this.n = Math.max(Date.now(), this.n + 1); this.czeka.push({ n: this.n, a }); this.wyslijAkcje(); }
  wyslijAkcje() { const x = this.czeka[0]; if (x) this.pub({ t: 'akcja', n: x.n, a: x.a }); }
  obudz() { this.siec.obudz(); this.hej(); }
  stop(blad) { if (this.koniec) return; this.koniec = true; clearInterval(this.tik); this.siec.stop(); this.naBlad(blad); }
  wyjdz() { this.akcja({ typ: 'wychodze' }); this.koniec = true; clearInterval(this.tik); setTimeout(() => this.siec.stop(), 700); }
}
