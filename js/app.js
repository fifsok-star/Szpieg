import { AWATARY, AWATARY_GRUPY, HASLA, IKONY, KATEGORIE, losowyAwatar, plik } from './hasla.js';
import { szukaj } from './szukaj.js';
import { MIN, MAX, MIN_DWOCH, RUNDY } from './silnik.js';
import { Host, Gosc } from './pokoj.js';
import { Karta } from './karta.js';
import * as D from './dzwiek.js';

const app = document.getElementById('app'), $ = (s, e = document) => e.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// krótkie słowa (w, z, u, o, i, a) nie zostają same na końcu wiersza
const zlep = s => String(s).replace(/(^|[\s„(])([wzuoia])\s/gi, '$1$2\u00A0');
const im = (e, k = '') => `<img src="${esc(plik(e))}" alt="" class="${k}" draggable="false">`;
const MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5L20 20"/></svg>', IKS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';
const QRIK = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v6h-6v-2M18 18h-1"/></svg>';
const wielka = s => s[0].toLocaleUpperCase('pl') + s.slice(1);
const czytaj = (m, k) => { try { return JSON.parse(m.getItem(k)); } catch { return null; } };

let dotyk = false, dotT = 0; // palec na przycisku: nie podmieniamy go do puszczenia
let pokoj = null, w = null, poprz = null, ekran = 'start', wybor = null, szukane = '', blad = '', zalegly = false, sieciOk = true, hostOk = true;
const param = new URLSearchParams(location.search);
let kodZLinku = (param.get('pokoj') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const ja = czytaj(localStorage, 'szpieg-ja') || { nick: '', av: losowyAwatar([]) };
const zapiszJa = () => localStorage.setItem('szpieg-ja', JSON.stringify(ja));

/* ---------- karta ---------- */
const karta = new Karta({
  naZajrzenie: () => { D.graj('karta'); D.wibruj(12); const b = $('[data-a=gotowy]'); if (b) { b.disabled = false; b.textContent = 'Znam swoją kartę'; } },
  naPuszczenie: () => { if (zalegly) { zalegly = false; rysuj(); } }
});
const rozmiarNapisu = t => Math.min(15.5, 118 / Math.max(...t.split(' ').map(s => s.length)), t.length > 16 ? 11.5 : t.includes(' ') && t.length > 10 ? 13.5 : 99);
// na karcie także „do”, „na”, „dla” trzymają się następnego słowa, o ile napis się od tego nie zmniejszy
const zlepK = s => zlep(s).replace(/ (do|na|dla|nad|pod) (\S+)/g, (m, p, x) => p.length + x.length < 10 ? ` ${p}\u00A0${x}` : m);
const awers = (nad, nazwa, img) => `<small>${nad}</small><b style="--fs:${rozmiarNapisu(zlepK(nazwa)).toFixed(1)}">${zlepK(nazwa).split(' ').map(t => t.includes('\u00A0') ? `<span>${esc(t.replace(/\u00A0/g, ' '))}</span>` : esc(t)).join(' ')}</b><div class="obrazki">${img.map(e => im(e)).join('')}</div>`;
let kluczKarty = null;
// obrazek zmniejsza się przy dłuższej nazwie, żeby cały zmieścił się nad zagięciem karty
function dopasujObrazki() {
  const o = karta.przod.querySelector('.obrazki'); if (!o || !karta.h) return;
  o.style.setProperty('--sk', Math.max(.55, Math.min(1, (.565 * karta.h - o.offsetTop) / (.38 * karta.w))).toFixed(3));
}
function wstawKarte() {
  const m = $('.pod', app); if (!m) return;
  if (karta.el.parentNode !== m) { m.append(karta.el); miernik.disconnect(); miernik.observe(m); }
  const r = m.getBoundingClientRect(); karta.el.hidden = !w && r.height < 124; // na starcie karta to ozdoba, więc ustępuje komunikatom
  const h = Math.max(120, Math.min(r.height - 6, (r.width * .86) / .75, 440));
  if (Math.abs(h - (karta.h || 0)) > 1) karta.rozmiar(h * .75, h);
  if (!w) { kluczKarty = null; karta.zajrzal = false; karta.tresc(awers('Karta uchylona!', 'Tak zajrzysz', ['🤫'])); return dopasujObrazki(); }
  const k = w.kod + w.r.klucz;
  if (k !== kluczKarty) { kluczKarty = k; karta.zajrzal = false; karta.podpowiedz = w.faza === 'karty'; }
  const c = w.r.karta;
  karta.tresc(c.szpieg ? awers(`Reszta widzi ${w.r.kat}`, 'Szpieg', ['🕵️']) : awers(wielka(w.r.kat), c.nazwa, c.img));
  dopasujObrazki();
}
addEventListener('resize', () => { if (!karta.trzymana) wstawKarte(); });
// karta zawsze dopasowana do wolnego miejsca, także gdy układ zmieni się bez zdarzenia resize (iPhone)
// zainstalowana na iPhonie: gdy strona nie sięga dołu ekranu, nie trzeba dodatkowego odstępu na kreskę iOS
const luka = () => document.documentElement.classList.toggle('luka', navigator.standalone === true && innerHeight > innerWidth && screen.height - innerHeight > 40);
luka(); addEventListener('resize', luka);
const miernik = new ResizeObserver(() => { if (!karta.trzymana) wstawKarte(); });
// klawiatura: układ mieści się nad nią, zamiast przesuwać całą stronę
const okno = window.visualViewport;
function klawiatura() {
  const pisze = document.activeElement?.tagName === 'INPUT', k = pisze && innerHeight - okno.height > 120, st = document.documentElement.style;
  document.documentElement.classList.toggle('klawiatura', k);
  if (k) { st.setProperty('--okno-h', okno.height + 'px'); st.setProperty('--okno-y', okno.offsetTop + 'px'); }
}
if (okno) { okno.addEventListener('resize', klawiatura); okno.addEventListener('scroll', klawiatura); }
document.addEventListener('focusout', () => setTimeout(() => { if (document.activeElement?.tagName !== 'INPUT') { if (okno) klawiatura(); scrollTo(0, 0); } }, 60));

/* ---------- ekrany ---------- */
const G = id => w.gracze.find(p => p.id === id) || { nick: 'Ktoś', av: '👻', pkt: 0 };
const host = () => w.gracze.find(p => p.id === w.ja)?.host;
const gora = t => `<div class="gora"><span>${t}</span><button class="ikona" data-a="menu" aria-label="Menu">${MENU}</button></div>`;
const rundaT = () => `Runda ${w.runda} z ${w.rund}`;
const ludzie = (kl, ids) => `<div class="gracze ${w.gracze.length > 8 ? 'tlum' : ''}">${(ids || w.gracze.map(p => p.id)).map(G).map(p => `<div class="osoba ${kl(p)} ${p.on === false ? 'off' : ''}"><div class="kolo">${im(p.av)}</div><span>${esc(p.nick)}</span><span class="pkt">${p.pkt} pkt</span></div>`).join('')}</div>`;
const imiona = l => l.length > 4 ? `jeszcze ${l.length} osób` : l.map(p => esc(p.nick)).join(', ');
const osob = n => `${n} ${n < 5 ? 'osoby' : 'osób'}`;
const dwoch = () => w.szpiegow === 2 && w.gracze.length >= MIN_DWOCH;
const wlaczone = () => w.kategorie || (HASLA[w.tryb] ? [w.tryb] : ['miejsce', 'rzecz']); // drugie: host ze starszą grą
const opisKategorii = () => {
  const n = wlaczone().filter(k => KATEGORIE[k]).map(k => KATEGORIE[k][0].toLowerCase());
  return n.length === Object.keys(KATEGORIE).length ? 'Wszystkie kategorie' : n.length === 1 ? `Tylko ${n[0]}` : wielka(n.join(', ').replace(/, ([^,]*)$/, ' i $1'));
};
const opisGry = () => `${zlep(opisKategorii())}<br>${rundN(w.ileRund || w.gracze.length)}, ${dwoch() ? '2 szpiegów' : '1 szpieg'}`;
const rundN = n => `${n} ${n === 1 ? 'runda' : (n % 10 > 1 && n % 10 < 5 && !(n > 11 && n < 15)) ? 'rundy' : 'rund'}`;
const spis = l => l.map(p => esc(p.nick)).join(', ').replace(/, ([^,]*)$/, ' i $1');
const ileWie = r => r.ileWie ?? r.wiedza.length; // bez imion, bo zdradzałyby szpiega
const wieKto = n => n === 1 ? 'Jedna osoba wie,' : `${osob(n)} ${n < 5 ? 'wiedzą' : 'wie'},`;
const KARTA = '<div class="pod rosnij"></div>';

const E = {
  start: () => `
    <h1 class="logo">Szpieg</h1>
    ${KARTA}
    ${blad ? `<div class="blad" role="alert">${esc(blad)}</div>` : ''}
    <div class="kto"><button class="ja olowek" data-a="awatar" aria-label="Zmień awatar">${im(ja.av)}</button><input class="pole nick" id="nick" maxlength="14" placeholder="Twój nick" autocomplete="off" enterkeyhint="done" value="${esc(ja.nick)}" aria-label="Twój nick"></div>
    ${kodZLinku.length === 4 ? `<button class="btn" data-a="dolacz" data-kod="${kodZLinku}">Dołącz do pokoju ${kodZLinku}</button><button class="link" data-a="bezlinku">Inny pokój</button>`
      : `<button class="btn" data-a="stworz">Stwórz pokój</button><button class="btn jasny" data-a="mamkod">Mam kod pokoju</button>`}
    ${powrot()}<div class="linki"><button class="link" data-a="zasady">Jak grać</button>${zainstalowana() ? '' : '<button class="link" data-a="instalacja">Zainstaluj grę</button>'}</div>`,
  laczenie: () => `<div class="rosnij"></div><div class="krec"></div><h2 class="srodek">Szukam pokoju ${esc(pokoj?.kod || '')}</h2><p class="srodek cicho">To zwykle trwa kilka sekund.</p><div class="rosnij"></div><button class="link" data-a="przerwij">Wróć</button>`,
  lobby: () => {
    const n = w.gracze.length, H = host(), J = G(w.ja), czek = w.gracze.filter(p => p.got === false), gosp = `<b>${esc(w.gracze.find(p => p.host)?.nick)}</b>`;
    return `${gora('Kod pokoju')}
    <div class="kodpokoju" aria-label="Kod ${esc(w.kod)}">${[...w.kod].map(l => `<span>${esc(l)}</span>`).join('')}</div>
    <div class="para"><button class="btn jasny" data-a="wyslij">Wyślij link do pokoju</button><button class="btn jasny" data-a="qr" aria-label="Pokaż kod QR">${QRIK}</button></div>
    <p class="srodek licznik"><b>${n} z ${MAX}</b> graczy w pokoju</p>
    <div class="miejsca rosnij przewin ${n > 7 ? 'duzo' : ''}">${Array.from({ length: Math.min(MAX, Math.max(8, Math.ceil((n + 1) / 4) * 4)) }, (_, i) => w.gracze[i]).map(p => p ? `<${p.id === w.ja ? 'button data-a="awatar" aria-label="Zmień awatar"' : 'div'} class="osoba ${p.host ? 'host' : p.got ? 'zrob' : ''} ${p.on ? '' : 'off'}"><div class="kolo ${p.id === w.ja && (p.host || !p.got) ? 'olowek' : ''}">${im(p.av)}</div><span>${esc(p.nick)}</span></${p.id === w.ja ? 'button' : 'div'}>` : '<div class="osoba pusty"><div class="kolo"></div><span>wolne</span></div>').join('')}</div>
    ${H ? `<button class="ustaw" data-a="ustawienia"><span><b>Ustawienia gry</b>${opisGry()}</span><span class="zmien">Zmień</span></button>
      <button class="btn" data-a="start" ${n < MIN || czek.length ? 'disabled' : ''}>${n < MIN ? `Brakuje jeszcze ${MIN - n === 1 ? 'jednej osoby' : 'dwóch osób'}` : czek.length ? `Czekamy: ${imiona(czek)}` : `Rozdaj karty (${osob(n)})`}</button>`
      : `<p class="srodek cicho">${opisGry()}</p>${J.got === false ? '<button class="btn" data-a="gotow" data-v="1">Potwierdzam gotowość</button>'
        : `<p class="srodek">${J.got ? 'Gotowość potwierdzona. ' : ''}${n < MIN ? `Potrzeba co najmniej ${MIN} osób.` : czek.length ? `Czekamy: ${imiona(czek)}` : `Czekamy, aż ${gosp} rozda karty.`}</p>${J.got ? '<button class="link" data-a="gotow" data-v="">Jeszcze chwila</button>' : ''}`}`}`;
  },
  karty: () => {
    const got = w.r.gotowi.includes(w.ja), brak = w.gracze.filter(p => !w.r.gotowi.includes(p.id));
    return `${gora(rundaT())}${ludzie(p => w.r.gotowi.includes(p.id) ? 'zrob' : '')}
    ${w.r.info ? `<div class="blad">${esc(w.r.info)}</div>` : ''}
    <div class="ogl"><h2>Zajrzyj do karty</h2><p>Połóż palec na dole karty i przesuń w górę. Uważaj, kto patrzy.${w.r.ilu === 2 ? ' <b>W tej rundzie jest dwóch szpiegów</b> i nie wiedzą o sobie.' : ''}</p></div>
    ${KARTA}
    ${got ? `<p class="srodek" style="min-height:58px">Czekamy: ${imiona(brak)}</p>` : `<button class="btn" data-a="gotowy" ${karta.zajrzal && kluczKarty === w.kod + w.r.klucz ? '' : 'disabled'}>${karta.zajrzal && kluczKarty === w.kod + w.r.klucz ? 'Znam swoją kartę' : 'Najpierw zajrzyj'}</button>`}`;
  },
  pytania: () => {
    const r = w.r, kto = G(r.kolej[r.idx]), m = kto.id === w.ja;
    return `${gora(rundaT() + `, kolejka ${r.kolejka}`)}${ludzie(p => p.id === kto.id ? 'teraz' : r.kolej.indexOf(p.id) < r.idx ? 'zrob' : '', r.kolej)}
    <div class="dymek ${m ? 'moje' : ''}" aria-live="polite"><div class="tytul">${esc(kto.nick)}</div><p>${esc(zlep(r.pyt))}</p></div>
    ${KARTA}
    ${m ? `<button class="btn" data-a="odp">Już odpowiedziane, dalej</button><button class="link" data-a="inne">Wylosuj inne pytanie</button>`
      : `<p class="srodek">Odpowiada tylko <b>${esc(kto.nick)}</b>. Słuchaj uważnie.</p>${host() ? `<button class="link" data-a="odp">Przejdź do następnej osoby</button>` : ''}`}`;
  },
  decyzja: () => {
    const r = w.r, pas = r.pas.includes(w.ja), wie = r.wiedza.includes(w.ja), szp = r.karta.szpieg, jaw = r.jawni.includes(w.ja), x = r.wpadka;
    const pud = x ? `<div class="ogl alarm"><h2>${esc(G(x.szpieg).nick)} to szpieg!</h2><p>${x.typ === 'zlapany' ? `${x.trafili.length > 1 ? 'Trafiają' : 'Trafia'}: <b>${spis(x.trafili.map(G))}</b>.` : `Strzał: <b>${esc(x.strzal.nazwa)}</b>. To nie to.`} Pozostał jeszcze jeden szpieg.</p></div>` : `<div class="ogl"><h2>Czas na decyzję</h2><p>Kto już wie, ten zagłosuje. Nikt nie zobaczy, co klikasz.</p></div>`;
    const czek = w.gracze.filter(p => p.on && !r.pas.includes(p.id) && !r.wiedza.includes(p.id) && !r.jawni.includes(p.id));
    const czekamy = `<p class="srodek czekaj">Czekamy: ${imiona(czek)}</p>`;
    return `${gora(rundaT() + `, kolejka ${r.kolejka}`)}${ludzie(p => r.jawni.includes(p.id) ? 'jawny' : r.pas.includes(p.id) || r.wiedza.includes(p.id) ? 'zrob' : '')}
    ${r.info ? `<div class="blad">${esc(r.info)}</div>` : ''}${pud}${KARTA}
    ${jaw ? `<p class="srodek">Wszyscy już wiedzą, że to Ty. Czekamy: ${imiona(czek)}</p>` : wie ? `${czekamy}<button class="link" data-a="pas">Jednak nie wiem</button>`
      : `<button class="btn" data-a="wiem">${szp ? `Wiem, co to za ${r.kat}` : 'Ja wiem, kto jest szpiegiem'}</button>${pas ? czekamy : '<button class="btn jasny" data-a="pas">Jeszcze nie wiem, grajmy dalej</button>'}`}`;
  },
  glosowanie: () => {
    const r = w.r, m = r.wiedza.includes(w.ja), odd = r.oddali.includes(w.ja);
    if (m && !odd) return `${gora(rundaT())}<div class="ogl"><h2>Kto jest szpiegiem?</h2><p>Wszyscy odpowiedzieli. Trafisz:&nbsp;+1. Pudło:&nbsp;−1.</p></div>
      <div class="listaosob rosnij przewin">${w.gracze.filter(p => p.id !== w.ja && !r.jawni.includes(p.id)).map(p => `<button data-a="wyb" data-w="${p.id}" class="${wybor == p.id ? 'wyb' : ''}">${im(p.av)}${esc(p.nick)}</button>`).join('')}</div>
      <button class="btn" data-a="wskaz" ${wybor ? '' : 'disabled'}>${wybor ? `Szpieg to ${esc(G(+wybor).nick)}` : 'Wybierz osobę'}</button><button class="link" data-a="cofnij">Jednak nie wiem</button>`;
    return `${gora(rundaT())}${ludzie(p => r.jawni.includes(p.id) ? 'jawny' : '')}
      <div class="ogl alarm"><h2>${m ? 'Głos oddany' : `${wieKto(ileWie(r))} kto jest szpiegiem!`}</h2><p>${m ? 'Nikt nie widzi, na kogo.' : 'Wszyscy odpowiedzieli. Trwa ciche głosowanie, zachowaj kamienną twarz.'}</p></div>${KARTA}
      <p class="srodek czekaj">Oddane głosy: ${r.ileOddalo ?? r.oddali.length} z ${ileWie(r)}</p>`;
  },
  zgaduje: () => {
    const k = G(w.r.kto), m = k.id === w.ja, co = w.r.kat;
    return m ? `${gora(rundaT())}<div class="ogl"><h2>Co to za ${co}?</h2><p>Masz jeden strzał.</p></div>
      <div class="szukacz">${LUPA}<input class="pole" id="szukaj" maxlength="30" placeholder="Zacznij pisać nazwę" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" aria-label="Szukaj na liście" aria-controls="lista"><button data-a="czysc" aria-label="Wyczyść" hidden>${IKS}</button></div>
      <div class="lista rosnij przewin" id="lista"></div>
      <button class="btn" data-a="haslo" disabled>Wybierz ${co}</button>`
      : `${gora(rundaT())}${ludzie(p => w.r.jawni.includes(p.id) ? 'jawny' : '')}<div class="ogl alarm"><h2>Szpieg wie, co to za ${co}!</h2><p>Właśnie zgaduje. Za chwilę zobaczycie, kto&nbsp;to.</p></div>${KARTA}
      <p class="srodek czekaj">Czekamy na strzał szpiega</p>`;
  },
  wynik: () => {
    const x = w.r.wynik, S = x.szpiedzy.map(G), k = G(x.kto), dw = w.r.ilu === 2, GL = x.glosy || [], tr = GL.filter(g => g.ok).map(g => G(g.kto)), pu = GL.filter(g => !g.ok).map(g => G(g.kto));
    const tresc = `<span class="glosy">${tr.length ? `<span class="traf">Dobrze: ${spis(tr)}</span>` : ''}${pu.length ? `<span class="pud">Źle: ${spis(pu)}</span>` : ''}</span>`;
    const uc = x.szpiedzy.filter(i => !w.r.jawni.includes(i)).map(G);
    const [t, o] = { zlapany: [uc.length ? `${spis(uc)} ucieka!` : dw ? 'Obaj szpiedzy złapani!' : 'Szpieg złapany!', tresc], zgadl: ['Szpieg wygrywa!', `${esc(k.nick)} odgaduje hasło.`],
      niezgadl: [dw ? 'Obaj szpiedzy wpadli!' : 'Szpieg wpadł!', `Strzał: ${esc(x.strzal?.nazwa || '')}. Nie tym razem.`], pudlo: [`${S.length > 1 ? 'Szpiedzy to' : 'Szpieg to'} ${S.map(p => esc(p.nick)).join(' i ')}!`, tresc], pominieta: ['Runda przerwana', 'Nikt nie dostaje punktów.'] }[x.typ];
    const L = [...w.gracze].sort((a, b) => b.pkt - a.pkt), ost = x.ostatnia, got = x.dalej.includes(w.ja), brak = w.gracze.filter(p => p.on && !x.dalej.includes(p.id));
    return `${gora(rundaT())}<div class="ogl alarm"><h2>${t}</h2><p>${o}</p></div>
    <div class="odkryte"><div><small>${S.length > 1 ? 'Szpiedzy' : 'Szpieg'}</small><span class="dwoje">${S.map(p => im(p.av)).join('')}</span>${S.map(p => esc(p.nick)).join(' i ')}</div><div><small>${wielka(w.r.kat)}</small>${im(x.haslo.img[0])}${esc(x.haslo.nazwa)}</div></div>
    <div class="listaosob rosnij przewin">${L.map(p => { const z = x.zm[p.id], gl = GL.find(g => g.kto === p.id); return `<div class="wiersz ${p.id === w.ja ? 'ty' : ''}">${im(p.av)}<span class="imie">${esc(p.nick)}${gl ? `<small class="${gl.ok ? 'traf' : 'pud'}">${gl.ok ? 'Dobrze' : 'Źle'}, głos na: ${esc(G(gl.cel).nick)}</small>` : ''}</span>${!ost && x.dalej.includes(p.id) ? '<i class="tak" role="img" aria-label="gotowe"></i>' : ''}${z ? `<span class="zm ${z < 0 ? 'minus' : ''}">${z > 0 ? '+' : '−'}${Math.abs(z)}</span>` : ''}<span class="suma">${p.pkt}</span></div>`; }).join('')}</div>
    ${ost ? (host() ? '<button class="btn" data-a="dalej">Pokaż wyniki końcowe</button>' : '<p class="srodek">Za chwilę wyniki końcowe.</p>')
      : x.odlicz ? '<div class="odlicz" role="timer"><span>Następna runda za</span><b id="odlicz">5</b></div>'
      : `${got ? `<p class="srodek czekaj">Czekamy: ${imiona(brak)}</p>` : '<button class="btn" data-a="dalej">Gotowe, gramy dalej</button>'}${host() ? '<button class="link" data-a="bezczekania">Zacznij bez czekania</button>' : ''}`}`;
  },
  koniec: () => {
    const L = [...w.gracze].sort((a, b) => b.pkt - a.pkt), m = p => 1 + L.filter(q => q.pkt > p.pkt).length;
    const pod = [L[1], L[0], L[2]].filter(Boolean), wyg = L.filter(p => m(p) === 1);
    return `${gora('Koniec gry')}<div class="ogl alarm"><h2>${wyg.length > 1 ? 'Remis na szczycie!' : `Wygrywa ${esc(wyg[0].nick)}!`}</h2></div>
    <div class="podium">${pod.map(p => `<div class="m${m(p)}">${im(p.av)}<span>${esc(p.nick)}</span><i>${m(p)}</i></div>`).join('')}</div>
    <div class="listaosob rosnij przewin">${L.map(p => `<div class="wiersz ${p.id === w.ja ? 'ty' : ''}">${im(p.av)}${esc(p.nick)}<span class="suma">${p.pkt}</span></div>`).join('')}</div>
    ${host() ? '<button class="btn" data-a="lobby">Zagraj jeszcze raz</button>' : `<p class="srodek">Rewanż rozpocznie ${esc(w.gracze.find(p => p.host)?.nick)}.</p>`}`;
  }
};
function powrot() {
  const h = czytaj(localStorage, 'szpieg-host'), g = czytaj(localStorage, 'szpieg-gosc'), swiezy = x => x && Date.now() - x.czas < 3 * 36e5;
  if (kodZLinku) return '';
  if (swiezy(h) && h.stan.gracze.length > 1 && !(swiezy(g) && g.czas > h.czas)) return `<button class="link" data-a="wroc-host">Wróć do swojego pokoju ${esc(h.stan.kod)}</button>`;
  if (swiezy(g)) return `<button class="link" data-a="wroc-gosc">Wróć do pokoju ${esc(g.kod)}</button>`;
  return '';
}

let ostHtml = '';
function rysuj() {
  if (karta.trzymana || dotyk) { zalegly = true; return; }
  const html = E[ekran]();
  if (html !== ostHtml) {
    const lista = $('.przewin', app), sc = lista?.scrollTop, stary = app.dataset.e, n = $('#nick');
    if (n) ja.nick = n.value;
    const nowy = html === ostHtml ? html : E[ekran]();
    karta.el.remove(); app.classList.toggle('spokoj', stary === ekran); app.innerHTML = nowy; app.dataset.e = ekran; ostHtml = nowy;
    listaHasel();
    if (stary === ekran && sc) { const l = $('.przewin', app); if (l) l.scrollTop = sc; }
  }
  wstawKarte();
}
const idz = e => { ekran = e; ostHtml = ''; rysuj(); };

/* ---------- szpieg szuka hasła ---------- */
// Pole i lista żyją poza rysuj(), żeby wiadomości z pokoju nie przerywały pisania.
const alfabet = {}, wiersze = new Map(), poPolsku = new Intl.Collator('pl').compare;
const pulaHasel = () => w.r.lista || (alfabet[w.r.kat] ||= [...HASLA[w.r.kat]].sort((a, b) => poPolsku(a.nazwa, b.nazwa)));
function wiersz(h) {
  let b = wiersze.get(h.id);
  if (!b) {
    b = document.createElement('button'); b.dataset.a = 'wyb'; b.dataset.w = h.id;
    b.innerHTML = im(h.img[0]).replace('<img', '<img loading="lazy" decoding="async"') + '<span></span>';
    wiersze.set(h.id, b);
  }
  return b;
}
const wyroznij = (t, zn) => { let o = '', k = 0; for (const [a, b] of [...zn].sort((x, y) => x[0] - y[0])) { o += `${esc(t.slice(k, a))}<mark>${esc(t.slice(a, b))}</mark>`; k = b; } return o + esc(t.slice(k)); };
function listaHasel() {
  const l = $('#lista'), pole = $('#szukaj'); if (!l) return;
  if (pole.value !== szukane) pole.value = szukane;
  const pula = pulaHasel(), { trafienia, blisko } = szukaj(pula, szukane), cala = !szukane.trim(), el = [];
  const opis = (t, kl) => el.push(Object.assign(document.createElement('p'), { className: kl, textContent: t }));
  if (blisko) opis(trafienia.length ? 'Nie ma dokładnie takiego hasła. Podobne:' : 'Nie ma takiego hasła na liście.', 'opis');
  let lit = '', dalej = false;
  for (const { h, ile, zn, inaczej } of trafienia) {
    const z = h.nazwa[0].toLocaleUpperCase('pl');
    if (cala && z !== lit) opis(lit = z, 'litera');
    if (!cala && !blisko && ile && !dalej && el.length) { dalej = true; opis('Inne pasujące', 'opis'); }
    const b = wiersz(h);
    b.lastChild.innerHTML = wyroznij(zlep(h.nazwa), zn) + (inaczej ? `<small>${esc(inaczej)}</small>` : '');
    b.classList.toggle('wyb', wybor === h.id); b.setAttribute('aria-pressed', wybor === h.id);
    el.push(b);
  }
  l.replaceChildren(...el);
  $('[data-a=czysc]', app).hidden = !szukane;
  const b = $('[data-a=haslo]', app); b.disabled = !wybor;
  b.textContent = wybor ? `Strzelam: ${pula.find(h => h.id === wybor)?.nazwa}` : `Wybierz ${w.r.kat}`;
}
function wpisano(t) { szukane = t; wybor = null; listaHasel(); $('#lista').scrollTop = 0; }

/* ---------- pokój ---------- */
const wszyscyGotowi = v => v?.faza === 'lobby' && v.gracze.length >= MIN && v.gracze.every(p => p.got !== false);
function naWidok(v) {
  poprz = w; w = v;
  if (!poprz || poprz.faza !== v.faza || poprz.r?.klucz !== v.r?.klucz) {
    wybor = null; szukane = ''; if (poprz) zamknij();
    if (poprz) {
      if (v.faza === 'zgaduje' || v.faza === 'glosowanie') { D.graj('alarm'); D.wibruj([90, 60, 90, 60, 200]); }
      else if (v.faza === 'karty') D.graj('karta');
      else if (v.faza === 'decyzja') D.graj('krok');
      else if (v.faza === 'wynik') { const z = v.r.wynik.zm[v.ja] || 0; D.graj(z < 0 ? 'nie' : 'tak'); if (z > 0) konfetti(); }
      else if (v.faza === 'koniec') { D.graj('tak'); konfetti(); }
    }
  }
  if (v.faza === 'lobby' && v.gracze.find(p => p.id === v.ja)?.host && wszyscyGotowi(v) && !wszyscyGotowi(poprz)) { D.graj('ty'); D.wibruj([40, 50, 40]); }
  if (v.faza === 'lobby' && poprz && poprz.faza !== 'lobby' && !host()) toast('Nowa gra. Potwierdź gotowość.');
  if (v.faza === 'glosowanie' && wybor && !v.gracze.some(p => p.id == wybor)) wybor = null;
  if (v.faza === 'pytania' && v.r.kolej[v.r.idx] === v.ja && (poprz?.r?.nrPyt !== v.r.nrPyt || poprz?.faza !== 'pytania')) { D.graj('ty'); D.wibruj([40, 50, 40]); }
  if (ekran !== v.faza) ekran = v.faza;
  if (pokoj instanceof Gosc) zapiszGoscia();
  if (v.r?.wynik?.odlicz) { if (!koniecOdl) { koniecOdl = Date.now() + 5000; ostSek = 0; } } else koniecOdl = 0;
  if ($('.ustawki') && v.faza === 'lobby') A.ustawienia();
  rysuj(); tykaj(); czuwaj(); werdykt(v, poprz);
}
/* ---------- wynik głosowania na cały ekran ---------- */
function pelnyEkran(tekst, osoby, dobrze, przez = [], dopisek = '') {
  $('.pelny')?.remove();
  const e = document.createElement('div'); e.className = 'pelny ' + (dobrze === null ? 'nikt' : dobrze ? 'dobrze' : 'zle'); e.setAttribute('role', 'status');
  e.innerHTML = `<div class="kto2">${osoby.map(p => `<span>${im(p.av)}</span>`).join('')}</div><p>${esc(osoby.map(p => p.nick).join(' i '))}</p><h2 style="--dl:${Math.max(tekst.length > 24 ? 11 : 8, ...tekst.split(' ').map(x => x.length))}">${esc(tekst)}</h2>${dopisek ? `<p class="dopisek">${esc(dopisek)}</p>` : ''}${przez.length ? `<p class="przez">Przez: ${spis(przez)}</p>` : ''}`;
  document.body.append(e); e.addEventListener('pointerdown', () => e.remove());
  setTimeout(() => { e.classList.add('znika'); setTimeout(() => e.remove(), 220); }, 1900);
}
function werdykt(v, p) {
  if (!p?.r || p.r.klucz !== v.r?.klucz) return;
  const g = id => v.gracze.find(q => q.id === id), x = v.r.wynik;
  if (v.faza === 'wynik' && p.faza !== 'wynik' && x.typ !== 'pominieta') {
    const S = x.szpiedzy.map(g).filter(Boolean), dw = S.length > 1, wolni = x.szpiedzy.filter(i => !v.r.jawni.includes(i)).map(g).filter(Boolean);
    if (x.typ === 'zgadl') return pelnyEkran('Szpieg odgadł hasło!', [g(x.kto)], false);
    if (x.typ === 'pudlo') return pelnyEkran(dw ? 'Szpiedzy niezłapani!' : 'Szpieg niezłapany!', S, false);
    if (wolni.length) return pelnyEkran('Jeden szpieg uciekł!', wolni, false);
    return pelnyEkran(x.typ === 'zlapany' ? (dw ? 'Obaj szpiedzy złapani!' : 'Szpieg złapany!') : dw ? 'Obaj szpiedzy wpadli!' : 'Szpieg wpadł!', S, true, x.typ === 'zlapany' ? (x.lapali || (x.glosy || []).filter(q => q.ok).map(q => q.kto)).map(g).filter(Boolean) : []);
  }
  if (v.faza === 'pytania' && ['decyzja', 'glosowanie'].includes(p.faza)) return pelnyEkran(v.r.kolejka > 2 ? 'W dalszym ciągu nikt nie wie!' : 'Jeszcze nikt nie wie!', [{ av: '🕵️', nick: 'Wszyscy odpowiedzieli' }], null);
  if (v.faza !== 'wynik' && v.r.jawni.length > p.r.jawni.length && v.r.wpadka) pelnyEkran(v.r.wpadka.typ === 'zlapany' ? 'Szpieg złapany!' : 'Szpieg wpadł!', [g(v.r.wpadka.szpieg)], true, (v.r.wpadka.trafili || []).map(g).filter(Boolean), 'Pozostał jeszcze jeden!');
}
// odliczanie do kolejnej rundy
let koniecOdl = 0, ostSek = 0;
function tykaj() {
  const e = $('#odlicz'); if (!e || !koniecOdl) return;
  const n = Math.max(1, Math.ceil((koniecOdl - Date.now()) / 1000));
  if (e.textContent !== String(n) || !ostSek) e.textContent = n;
  if (n !== ostSek) { ostSek = n; D.graj('krok'); e.classList.remove('puls'); void e.offsetWidth; e.classList.add('puls'); }
}
setInterval(tykaj, 100);
function zapiszGoscia() { const j = JSON.stringify({ czas: Date.now(), kod: pokoj.kod, pid: pokoj.pid }); try { sessionStorage.setItem('szpieg-gosc', j); localStorage.setItem('szpieg-gosc', j); } catch {} }
const zapomnij = () => { for (const m of [sessionStorage, localStorage]) for (const k of ['szpieg-gosc', 'szpieg-host']) m.removeItem(k); };
const BLEDY = { brak: 'Nie widzę takiego pokoju. Sprawdź kod i czy host ma otwartą grę.', siec: 'Nie mogę połączyć się z siecią. Sprawdź internet i spróbuj ponownie.', zajety: 'Ten nick jest już zajęty w tym pokoju. Wybierz inny.', trwa: 'Inni już szukają szpiega, musisz poczekać. Rozłączyło Cię? Wpisz ten sam nick.', polaczony: 'Gracz z tym nickiem wciąż jest połączony. Jeśli to Ty, spróbuj ponownie za 15 sekund.', pelny: `Pokój jest pełny (${MAX} osób).`, usuniety: 'Host usunął Cię z pokoju.', koniec: 'Host zamknął pokój.', nick: 'Wpisz swój nick, żeby zagrać.' };
function naStart(b = '') { pokoj = null; w = poprz = null; blad = b; karta.podpowiedz = true; pasek(); idz('start'); }
function stanSieci() {
  if (!pokoj || !w) return pasek();
  if (!sieciOk) pasek('Tracę połączenie, łączę ponownie…');
  else if (!hostOk) pasek('Host zniknął. Niech otworzy grę na swoim telefonie.');
  else pasek();
}
function zaloz(stan) {
  if (!stan) zapomnij();
  sieciOk = true; hostOk = true;
  pokoj = new Host({ nick: ja.nick, av: ja.av, stan, naWidok, naSiec: ok => { sieciOk = ok; stanSieci(); } });
  setTimeout(() => { if (pokoj instanceof Host && !pokoj.siec.ok) { sieciOk = false; stanSieci(); } }, 6000);
}
function dolacz(kod, pid) {
  if (!pid) zapomnij();
  blad = ''; sieciOk = hostOk = true;
  pokoj = new Gosc({ kod, nick: ja.nick, av: ja.av, pid, naWidok,
    naBlad: b => { if (['usuniety', 'koniec', 'trwa'].includes(b)) zapomnij(); zamknij(); naStart(BLEDY[b] || 'Coś poszło nie tak. Spróbuj ponownie.'); if (['zajety', 'nick', 'polaczony', 'trwa'].includes(b)) { kodZLinku = kod; rysuj(); } },
    naSiec: ok => { sieciOk = ok; stanSieci(); }, naHosta: ok => { if (ok !== hostOk) { hostOk = ok; stanSieci(); } } });
  idz('laczenie');
}
function mamNick() {
  const n = $('#nick'); if (n) ja.nick = n.value.replace(/\s+/g, ' ').trim();
  if (!ja.nick) { blad = BLEDY.nick; rysuj(); $('#nick')?.focus(); return false; }
  zapiszJa(); blad = ''; return true;
}
const akcja = a => pokoj?.akcja(a);
const adres = () => location.origin + location.pathname.replace(/index\.html$/, '') + '?pokoj=' + w.kod;
async function wyslijLink() {
  const url = adres(), d = { title: 'Szpieg', text: `Gramy w Szpiega! Kod pokoju: ${w.kod}`, url };
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share(d); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('Link skopiowany. Wklej go znajomym.'); } catch { arkusz(`<h2>Link do pokoju</h2><input class="pole" readonly value="${esc(url)}">`); }
}

/* ---------- arkusze ---------- */
function arkusz(h) { zamknij(); const t = document.createElement('div'); t.className = 'tlo'; t.innerHTML = `<div class="arkusz" role="dialog" aria-modal="true">${h}<button class="link" data-a="zamknij">Zamknij</button></div>`; t.addEventListener('click', e => { if (e.target === t) zamknij(); }); document.body.append(t); }
const zamknij = () => { $('.tlo video')?.pause(); $('.tlo')?.remove(); };
let pasT;
function pasek(t) { clearTimeout(pasT); $('.pasek')?.remove(); if (t) { const p = document.createElement('div'); p.className = 'pasek'; p.setAttribute('role', 'status'); p.textContent = t; document.body.append(p); } }
function toast(t) { pasek(t); pasT = setTimeout(stanSieci, 2600); }
const ZASADY = `<h2>Jak grać</h2><button class="btn jasny" data-a="film"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.640A1 1 0 0 0 7 4.5z"/></svg>Obejrzyj film (1,5 min)</button><ol><li>W poczekalni każdy potwierdza gotowość, a host rozdaje karty. To zamyka pokój: wrócić może tylko ktoś, kogo rozłączyło.</li><li>Każdy zagląda do swojej karty. Wszyscy widzą to samo hasło, na przykład miejsce, rzecz albo zawód. Szpieg widzi tylko, że jest szpiegiem.</li><li>Gra losuje pytania. Widzą je wszyscy, ale odpowiada na głos tylko wskazana osoba. Odpowiadaj prawdziwie, ale nie zdradzaj za dużo.</li><li>Gdy każdy odpowie na jedno pytanie, wybierasz: „wiem, kto jest szpiegiem” albo „grajmy dalej”. Gdy wszyscy się zdecydują, gra pokaże, ile osób wie, bez imion.</li><li>Gdy wszyscy się zdecydują, ci, którzy wiedzą, głosują po cichu, a gra odkrywa głosy razem. Jeśli nikt nie wie, rusza kolejna kolejka.</li><li>Szpieg może odgadnąć hasło tylko przed głosowaniem. Wpisuje początek nazwy i wybiera hasło z pełnej listy. Ma jeden strzał, a kto to był, widać dopiero potem.</li><li>Po rundzie każdy klika „Gotowe”. Gdy klikną wszyscy, po 5 sekundach rusza następna.</li><li>Host wybiera kategorie, liczbę rund i szpiegów. Dwóch szpiegów można wybrać od 5 osób.</li><li>Host może w menu zacząć grę od nowa. Wtedy do pokoju mogą dołączyć nowe osoby.</li></ol><h2 style="font-size:24px">Punkty</h2><ul><li>Trafny głos: +1 dla Ciebie. Szpieg traci 1 punkt, nieważne, ile osób go wskazało.</li><li>Pudło: −1 dla Ciebie. Jeśli nikt nie trafi, szpieg dostaje +1.</li><li>Po głosowaniu wszyscy widzą, kto był szpiegiem.</li><li>Szpieg odgaduje hasło: +2. Nie trafia: −1.</li><li>Dwóch szpiegów: nie wiedzą o sobie. Gdy jeden wpadnie, runda trwa, aż wpadnie drugi albo odgadnie hasło. Choć jedno pudło też kończy rundę, a +1 dostaje każdy nieodkryty szpieg.</li></ul>`;
function menu() {
  const H = host(), gra = !['lobby', 'koniec', 'wynik'].includes(w.faza);
  arkusz(`<h2>Pokój ${esc(w.kod)}</h2>
    <button class="btn jasny" data-a="zasady">Jak grać</button>
    <button class="btn jasny" data-a="dzwiek">${im(D.wlaczony() ? '🔊' : '🔇')}Dźwięk: ${D.wlaczony() ? 'włączony' : 'wyłączony'}</button>
    ${zainstalowana() ? '' : '<button class="btn jasny" data-a="instalacja">Zainstaluj grę</button>'}
    ${H && gra ? '<button class="btn jasny" data-a="pomin">Przerwij rundę bez punktów</button>' : ''}
    ${H && w.faza !== 'lobby' ? `<button class="btn jasny" data-a="${w.faza === 'koniec' ? 'lobby' : 'odnowa'}">Zacznij grę od nowa</button>` : ''}
    ${H && w.gracze.length > 1 ? '<button class="btn jasny" data-a="usuwanie">Usuń gracza</button>' : ''}
    <button class="btn jasny" data-a="wyjdz">${H ? 'Zamknij pokój' : 'Wyjdź z pokoju'}</button><p class="srodek cicho">Połączenie: ${pokoj.siec.opis()}</p>`);
}

/* ---------- instalacja ---------- */
let zacheta = null; // Chrome na Androidzie pozwala zainstalować jednym przyciskiem
const zainstalowana = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const system = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ? 'ios' : 'android';
addEventListener('beforeinstallprompt', e => { e.preventDefault(); zacheta = e; if ($('.instal')) instalacja('android'); });
addEventListener('appinstalled', () => { zacheta = null; zamknij(); toast('Gra zainstalowana. Szukaj ikony z okiem.'); if (ekran === 'start') rysuj(); });
const znak = d => `<svg class="wtekscie" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const UDOST = znak('M12 15V3M8 6.5L12 3l4 3.5M7 10H5v11h14V10h-2'), KRESKI = znak('M4 7h16M4 12h16M4 17h16'), KROPKI = znak('M5 12h.01M12 12h.01M19 12h.01').replace('2.2', '4');
// Safari chowa „Udostępnij” w różnych miejscach, zależnie od wersji
const SAFARI = /iPhone|iPad|iPod/.test(navigator.userAgent) ? +(navigator.userAgent.match(/Version\/(\d+)/)?.[1] || 0) : 0;
const GDZIE = SAFARI > 26 ? `Stuknij menu ${KRESKI} z lewej strony adresu, a w nim <b>Udostępnij</b> ${UDOST}.`
  : SAFARI === 26 ? `Stuknij trzy kropki ${KROPKI} obok adresu, a potem <b>Udostępnij</b> ${UDOST}.`
  : SAFARI ? `Stuknij <b>Udostępnij</b> ${UDOST} na pasku przeglądarki.`
  : `Stuknij <b>Udostępnij</b> ${UDOST}. Nie ma tej ikony? Jest w menu ${KRESKI} z lewej strony adresu albo pod trzema kropkami ${KROPKI}.`;
const KROKI = {
  ios: `<ol><li>Otwórz tę stronę w\u00A0<b>Safari</b>.</li><li>${GDZIE}${SAFARI > 25 ? ' Jeśli ta ikona jest od razu na pasku, stuknij ją.' : ''}</li><li>Przewiń listę i wybierz <b>Do ekranu głównego</b>.</li><li>Stuknij <b>Dodaj</b>.</li></ol>`,
  android: `<ol><li>Otwórz tę stronę w\u00A0<b>Chrome</b>.</li><li>Stuknij <b>trzy kropki</b> w prawym górnym rogu.</li><li>Wybierz <b>Zainstaluj i utwórz skrót</b>. W\u00A0starszym Chrome: <b>Dodaj do ekranu głównego</b>.</li><li>Potwierdź: <b>Zainstaluj</b>.</li></ol>`
};
function instalacja(s) {
  arkusz(`<div class="instal"><h2>Zainstaluj grę</h2>
    <div class="tryb dwa">${[['ios', 'iPhone, iPad'], ['android', 'Android']].map(([k, o]) => `<button data-a="instalacja" data-s="${k}" aria-pressed="${k === s}">${o}</button>`).join('')}</div>
    ${s === 'android' && zacheta ? '<button class="btn" data-a="instaluj">Zainstaluj teraz</button><p class="cicho">Albo ręcznie:</p>' : ''}
    ${KROKI[s]}
    <p class="cicho">Link otwarty w Messengerze lub WhatsAppie? Najpierw wybierz w menu otwarcie w przeglądarce.</p>
    <p class="cicho">W zainstalowanej grze dołączysz przyciskiem „Mam kod pokoju”.</p></div>`);
}

const zajete = () => w ? w.gracze.filter(p => p.id !== w.ja).map(p => p.av) : []; // awatary innych w pokoju
const A = {
  instalacja: d => { const n = $('#nick'); if (n) ja.nick = n.value; instalacja(d.s || system()); },
  instaluj: async () => { const z = zacheta; if (!z) return; zacheta = null; z.prompt(); await z.userChoice; if ($('.instal')) instalacja('android'); },
  awatar: () => { const n = $('#nick'); if (n) ja.nick = n.value; const moj = w ? G(w.ja).av : ja.av, zaj = zajete();
    arkusz(`<h2>Wybierz awatar</h2><div class="wybor przewin">${Object.entries(AWATARY_GRUPY).map(([n, L]) => `<h3>${n}</h3><div class="awatary">${L.map(a => `<button data-a="av" data-av="${a}" ${a === moj ? 'class="wyb"' : zaj.includes(a) ? 'disabled' : ''}>${im(a)}</button>`).join('')}</div>`).join('')}</div>`); },
  av: d => { if (zajete().includes(d.av)) return toast('Ten awatar ma już ktoś inny.'); ja.av = d.av; zapiszJa(); zamknij(); if (w) akcja({ typ: 'awatar', av: d.av }); else rysuj(); },
  stworz: () => { if (mamNick()) zaloz(); },
  mamkod: () => { if (mamNick()) { arkusz('<h2>Wpisz kod</h2><p>Cztery litery z ekranu hosta.</p><input class="pole kod" id="kod" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" aria-label="Kod pokoju"><button class="btn" data-a="dolacz">Dołącz</button>'); $('#kod').focus(); } },
  dolacz: d => { const k = (d.kod || $('#kod')?.value || '').toUpperCase().replace(/[^A-Z]/g, ''); if (k.length !== 4) return toast('Kod ma cztery litery.'); if (mamNick()) { zamknij(); dolacz(k); } },
  bezlinku: () => { const n = $('#nick'); ja.nick = n.value; kodZLinku = ''; history.replaceState(null, '', location.pathname); rysuj(); },
  przerwij: () => { pokoj?.wyjdz(); naStart(); },
  'wroc-host': () => { const h = czytaj(localStorage, 'szpieg-host'); if (h) zaloz(h.stan); },
  'wroc-gosc': () => { const g = czytaj(localStorage, 'szpieg-gosc'); if (g) dolacz(g.kod, g.pid); },
  wyslij: wyslijLink,
  qr: async () => { const { default: qrcode } = await import('../lib/qrcode.mjs'); const q = qrcode(0, 'M'); q.addData(adres()); q.make(); arkusz(`<h2 class="srodek">Zeskanuj aparatem</h2><div class="qr">${q.createSvgTag({ cellSize: 6, margin: 0, scalable: true })}</div><p class="srodek">albo wpisz kod <b>${esc(w.kod)}</b></p>`); },
  ustawienia: () => {
    const seg = (a, L, akt) => `<div class="tryb" style="grid-template-columns:repeat(${L.length},1fr)">${L.map(([v, o, off]) => `<button data-a="${a}" data-v="${v}" aria-pressed="${v === akt}" ${off ? 'disabled' : ''}>${o}</button>`).join('')}</div>`, n = w.gracze.length;
    const t = `<h2>Ustawienia gry</h2><h3>Co losujemy</h3><div class="kateg">${Object.entries(KATEGORIE).map(([k, [nazwa, e, opis]]) => `<button data-a="kategoria" data-v="${k}" aria-pressed="${w.kategorie.includes(k)}">${im(e)}<span>${nazwa}${opis ? `<small>${opis}</small>` : ''}</span><i></i></button>`).join('')}</div>
      <h3>Ile rund</h3>${seg('rundy', RUNDY.map(r => [r, r || 'Tyle co osób']), w.ileRund)}
      <h3>Ilu szpiegów</h3>${seg('szpiegow', [[1, '1 szpieg'], [2, '2 szpiegów', n < MIN_DWOCH]], dwoch() ? 2 : 1)}
      <p class="cicho">${n < MIN_DWOCH ? 'Dwóch szpiegów można wybrać od 5 osób.' : 'Dwaj szpiedzy nie wiedzą o sobie nawzajem.'}</p>`, stary = $('.ustawki');
    if (!stary) return arkusz(`<div class="ustawki">${t}</div>`);
    // otwarty panel: zmieniają się tylko zaznaczenia, przyciski zostają pod palcem
    const nowy = document.createElement('div'); nowy.innerHTML = t;
    const N = nowy.querySelectorAll('button');
    stary.querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-pressed', N[i].getAttribute('aria-pressed')); b.disabled = N[i].disabled; });
    stary.lastElementChild.textContent = nowy.lastElementChild.textContent;
  },
  kategoria: d => { if (w.kategorie.length === 1 && w.kategorie[0] === d.v) return toast('Zostaw chociaż jedną kategorię.'); akcja({ typ: 'kategoria', kat: d.v }); }, rundy: d => { akcja({ typ: 'rundy', ile: +d.v }); }, szpiegow: d => { akcja({ typ: 'szpiegow', ile: +d.v }); }, start: () => akcja({ typ: 'start' }), gotowy: () => akcja({ typ: 'gotowy' }),
  odp: () => akcja({ typ: 'odp', nr: w.r.nrPyt }), inne: () => akcja({ typ: 'inne', nr: w.r.nrPyt }), pas: () => akcja({ typ: 'pas', k: w.r.kolejka }),
  wiem: () => { if (w.r.karta.szpieg) arkusz(`<h2>Na pewno wiesz?</h2><p>Masz jeden strzał. Potem wszyscy zobaczą, że to Ty. Trafisz: +2 punkty. Nie trafisz: −1.</p><button class="btn" data-a="wiem2">Tak, zgaduję</button>`); else akcja({ typ: 'wiem' }); },
  wiem2: () => { zamknij(); akcja({ typ: 'wiem' }); },
  wyb: d => { wybor = d.w; if ($('#szukaj')) { $('#szukaj').blur(); listaHasel(); } else rysuj(); },
  czysc: () => { wpisano(''); $('#szukaj').focus(); },
  wskaz: () => wybor && akcja({ typ: 'wskaz', cel: +wybor }), haslo: () => wybor && akcja({ typ: 'haslo', h: wybor }), cofnij: () => akcja({ typ: 'cofnij' }),
  dalej: () => akcja({ typ: 'dalej', runda: w.runda }), bezczekania: () => akcja({ typ: 'bezczekania' }), lobby: () => { zamknij(); akcja({ typ: 'lobby' }); }, pomin: () => { zamknij(); akcja({ typ: 'pomin' }); },
  film: () => {
    arkusz('<video class="film" src="wideo/prezentacja.mp4?v=11" poster="wideo/okladka.webp" controls playsinline preload="none" aria-label="Prezentacja gry"></video><button class="link" data-a="zasady">Wróć do zasad</button>');
    const v = $('.film');
    v.addEventListener('error', () => { if (v.isConnected) toast('Nie udało się wczytać filmu. Sprawdź internet.'); });
    v.play().catch(() => {}); // gdy telefon nie pozwoli, zostaje przycisk odtwarzania
  },
  menu, zasady: () => arkusz(ZASADY), zamknij, dzwiek: () => { D.przelacz(); menu(); },
  usuwanie: () => arkusz(`<h2>Kogo usunąć?</h2><div class="listaosob">${w.gracze.filter(p => !p.host).map(p => `<button data-a="wyrzuc" data-id="${p.id}">${im(p.av)}${esc(p.nick)}</button>`).join('')}</div>`),
  wyrzuc: d => { zamknij(); akcja({ typ: 'wyrzuc', kogo: +d.id }); },
  odnowa: () => arkusz('<h2>Zacząć od nowa?</h2><p>Wszyscy wrócą do poczekalni, a punkty się wyzerują. Do pokoju będą mogli dołączyć nowi gracze.</p><button class="btn" data-a="lobby">Zacznij od nowa</button>'),
  gotow: d => akcja({ typ: 'gotow', tak: !!d.v }),
  wyjdz: () => arkusz(`<h2>${host() ? 'Zamknąć pokój?' : 'Wyjść z pokoju?'}</h2><p>${host() ? 'Gra skończy się dla wszystkich.' : w.faza === 'lobby' ? 'Możesz wrócić, dopóki host nie rozda kart.' : 'Twoje punkty przepadną i do tej gry już nie wrócisz.'}</p><button class="btn" data-a="wyjdz2">${host() ? 'Zamknij pokój' : 'Wyjdź z pokoju'}</button>`),
  wyjdz2: () => { zamknij(); pokoj?.wyjdz(); zapomnij(); kodZLinku = ''; history.replaceState(null, '', location.pathname); naStart(); }
};
const pusc = () => { clearTimeout(dotT); dotyk = false; if (zalegly && !karta.trzymana) { zalegly = false; rysuj(); } };
document.addEventListener('pointerdown', e => { if (e.target.closest?.('[data-a]')) { dotyk = true; clearTimeout(dotT); dotT = setTimeout(pusc, 1500); } });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => { if (dotyk) { clearTimeout(dotT); dotT = setTimeout(pusc, 80); } });
document.addEventListener('click', e => { D.odblokuj(); dotyk = false; const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset); pusc(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter') { if (e.target.id === 'kod') A.dolacz({}); if (e.target.id === 'nick') e.target.blur(); if (e.target.id === 'szukaj') { const t = $('#lista').querySelectorAll('button'); if (szukane.trim() && t.length === 1) wybor = t[0].dataset.w; e.target.blur(); listaHasel(); } } if (e.key === 'Escape') zamknij(); });
document.addEventListener('input', e => { if (e.target.id === 'szukaj') wpisano(e.target.value); });

function konfetti() {
  const k = document.createElement('div'); k.className = 'konfetti'; const c = ['#FFBE2E', '#E8355F', '#8FE3C8', '#F3FBFA'];
  k.innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 4]};animation-delay:${(Math.random() * .7).toFixed(2)}s;--dx:${(Math.random() * 160 - 80) | 0}px;--r:${(Math.random() * 1400 - 700) | 0}deg"></i>`).join('');
  document.body.append(k); setTimeout(() => k.remove(), 3600);
}

/* ---------- telefon ---------- */
let blokada;
async function czuwaj() { if (blokada && !blokada.released) return; try { blokada = await navigator.wakeLock?.request('screen'); } catch {} }
const obudz = () => { if (!document.hidden && pokoj) { pokoj.obudz(); if (w) czuwaj(); } };
document.addEventListener('visibilitychange', obudz); addEventListener('online', obudz); addEventListener('pageshow', e => { if (e.persisted) obudz(); });

const sh = czytaj(sessionStorage, 'szpieg-host'), sg = czytaj(sessionStorage, 'szpieg-gosc');
if (sh && (!kodZLinku || kodZLinku === sh.stan.kod)) zaloz(sh.stan);
else if (sg && (!kodZLinku || kodZLinku === sg.kod)) dolacz(sg.kod, sg.pid);
else rysuj();
document.fonts?.ready.then(() => { if (!karta.trzymana) wstawKarte(); });

if ('serviceWorker' in navigator && !param.has('serwer')) {
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => {
    const obr = new Set(Object.values(HASLA).flat().flatMap(h => h.img).concat(AWATARY, IKONY, Object.values(KATEGORIE).map(k => k[1])).map(plik));
    setTimeout(() => r.active?.postMessage([...obr]), 3000);
  }).catch(() => {});
}
