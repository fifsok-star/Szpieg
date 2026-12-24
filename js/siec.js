// Łączność przez publiczne serwery MQTT (kilka naraz, dla pewności). Wiadomości są szyfrowane.
const SERWERY = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const enc = new TextEncoder(), dec = new TextDecoder();
export const los = (n = 12) => [...crypto.getRandomValues(new Uint8Array(n))].map(b => (b % 36).toString(36)).join('');
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = t => crypto.subtle.digest('SHA-256', enc.encode(t));
export const temat = async t => 'szpieg1/' + hex(await sha('t|' + t)).slice(0, 24);
export const klucz = async t => crypto.subtle.importKey('raw', await sha('k|' + t), 'AES-GCM', false, ['encrypt', 'decrypt']);
export async function szyfruj(k, o) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(JSON.stringify(o))));
  const w = new Uint8Array(12 + c.length); w.set(iv); w.set(c, 12); return w;
}
export async function odszyfruj(k, b) {
  return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12))));
}

const dl = n => { const o = []; do { let b = n % 128; n = n >> 7; if (n) b |= 128; o.push(b); } while (n); return o; };
const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
const pakiet = (typ, cialo) => { const l = dl(cialo.length), p = new Uint8Array(1 + l.length + cialo.length); p[0] = typ; p.set(l, 1); p.set(cialo, 1 + l.length); return p; };

class Polaczenie {
  constructor(url, siec) { this.url = url; this.siec = siec; this.ok = false; this.prob = 0; this.start(); }
  start() {
    clearTimeout(this.tim);
    if (this.koniec) return;
    this.buf = new Uint8Array(0); this.ok = false;
    let ws;
    try { ws = this.ws = new WebSocket(this.url, 'mqtt'); } catch { return this.ponow(); }
    ws.binaryType = 'arraybuffer';
    const limit = setTimeout(() => { if (!this.ok) this.zerwij(ws); }, 9000);
    ws.onopen = () => ws.send(pakiet(0x10, [...str('MQTT'), 4, 2, 0, 30, ...str('szp' + los(16))]));
    ws.onmessage = e => { if (ws === this.ws) { this.ostatnio = Date.now(); this.czytaj(new Uint8Array(e.data)); } };
    ws.onclose = () => { clearTimeout(limit); this.zerwij(ws); };
    ws.onerror = () => {};
  }
  zerwij(ws) {
    if (ws !== this.ws) return;
    this.ws = null; const bylo = this.ok; this.ok = false; clearInterval(this.ping);
    try { ws.close(); } catch {}
    if (bylo) this.siec.stan();
    this.ponow();
  }
  ponow() { clearTimeout(this.tim); if (!this.koniec) this.tim = setTimeout(() => this.start(), Math.min(15000, 800 * 2 ** this.prob++)); }
  czytaj(d) {
    const b = new Uint8Array(this.buf.length + d.length); b.set(this.buf); b.set(d, this.buf.length);
    let i = 0;
    while (i + 2 <= b.length) {
      let n = 0, m = 1, j = i + 1, x;
      do { if (j >= b.length) { this.buf = b.slice(i); return; } x = b[j++]; n += (x & 127) * m; m *= 128; } while (x & 128);
      if (j + n > b.length) break;
      this.pakiet(b[i], b.subarray(j, j + n)); i = j + n;
    }
    this.buf = b.slice(i);
  }
  pakiet(t, c) {
    const typ = t >> 4;
    if (typ === 2) {
      if (c[1] !== 0) return this.zerwij(this.ws);
      this.ok = true; this.prob = 0; this.ostatnio = Date.now();
      this.siec.tematy.forEach((_, tm) => this.sub(tm));
      clearInterval(this.ping);
      this.ping = setInterval(() => { if (Date.now() - this.ostatnio > 45000) this.zerwij(this.ws); else this.wyslij(new Uint8Array([0xc0, 0])); }, 15000);
      this.siec.stan();
    } else if (typ === 3) {
      const l = c[0] << 8 | c[1]; this.siec.odebrano(dec.decode(c.subarray(2, 2 + l)), c.slice(2 + l));
    }
  }
  wyslij(p) { if (this.ws && this.ws.readyState === 1) try { this.ws.send(p); } catch {} }
  sub(t) { this.wyslij(pakiet(0x82, [0, 1, ...str(t), 0])); }
  pub(t, d) { if (this.ok) this.wyslij(pakiet(0x30, new Uint8Array([...str(t), ...d]))); }
  stop() { this.koniec = true; clearTimeout(this.tim); clearInterval(this.ping); const w = this.ws; this.ws = null; try { w && w.close(); } catch {} }
}

export class Siec {
  constructor(naStan = () => {}) {
    this.tematy = new Map(); this.naStan = naStan; this.widziane = new Set();
    let s = SERWERY;
    if (location.hostname === 'localhost') { const t = new URLSearchParams(location.search).get('serwer'); if (t) s = t.split(','); }
    this.pol = s.map(u => new Polaczenie(u, this));
  }
  get ok() { return this.pol.some(p => p.ok); }
  stan() { this.naStan(this.ok); }
  sluchaj(t, fn) { this.tematy.set(t, fn); this.pol.forEach(p => p.ok && p.sub(t)); }
  wyslij(t, d) { this.pol.forEach(p => p.pub(t, d)); }
  odebrano(t, d) {
    const id = hex(d.slice(0, 12)); // losowy początek szyfru = identyfikator, usuwa duplikaty z kilku serwerów
    if (d.length < 28 || this.widziane.has(id)) return;
    this.widziane.add(id); if (this.widziane.size > 600) this.widziane = new Set([...this.widziane].slice(-200));
    this.tematy.get(t)?.(d);
  }
  obudz() { this.pol.forEach(p => { if (!p.ok) { p.prob = 0; if (!p.ws) p.start(); } else if (p.ws?.readyState !== 1) p.zerwij(p.ws); }); }
  stop() { this.pol.forEach(p => p.stop()); }
}
