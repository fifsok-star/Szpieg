// Karta z prawdziwym zagięciem: palec na dole pcha krawędź do góry, zawartość widać na zagiętej części.
const MAKS = .58; // jaka część karty może się odgiąć
const tnij = (pol, f) => { // przycięcie wielokąta do półpłaszczyzny f(x) >= 0
  const o = [];
  pol.forEach((a, i) => {
    const b = pol[(i + 1) % pol.length], fa = f(a), fb = f(b);
    if (fa >= 0) o.push(a);
    if (fa * fb < 0) { const t = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  });
  return o;
};
const wielokat = p => p.length > 2 ? `polygon(${p.map(q => q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px').join()})` : 'polygon(0 0,0 0,0 0)';

export class Karta {
  constructor({ naZajrzenie = () => {}, naPuszczenie = () => {}, etykieta = 'Twoja karta. Przytrzymaj spację, żeby zajrzeć.' } = {}) {
    Object.assign(this, { naZajrzenie, naPuszczenie });
    const e = this.el = document.createElement('div');
    e.className = 'karta'; e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', etykieta);
    e.innerHTML = '<div class="cien"></div><div class="tyl"></div><div class="flap"><div class="przod"></div></div>';
    [this.cien, this.tyl, this.flap] = e.children; this.przod = this.flap.firstChild;
    this.d = 0; this.dx = 0; this.gx = .5; this.podpowiedz = true;
    e.addEventListener('pointerdown', v => {
      if (this.pid != null || v.button) return;
      v.preventDefault(); this.pid = v.pointerId; try { e.setPointerCapture(v.pointerId); } catch {}
      const r = e.getBoundingClientRect(); this.gx = (v.clientX - r.left) / r.width; this.x0 = v.clientX; this.y0 = v.clientY;
      this.trzymana = true; e.classList.add('trzymana'); cancelAnimationFrame(this.raf); this.d0 = this.d / 1.9;
    });
    e.addEventListener('pointermove', v => {
      if (v.pointerId !== this.pid) return;
      this.ustaw(1.9 * (this.d0 + this.y0 - v.clientY), v.clientX - this.x0);
    });
    const puść = v => { if (v.pointerId === this.pid) this.pusc(); };
    e.addEventListener('pointerup', puść); e.addEventListener('pointercancel', puść); e.addEventListener('lostpointercapture', puść);
    e.addEventListener('contextmenu', v => v.preventDefault());
    e.addEventListener('keydown', v => { if (v.key === ' ' || v.key === 'Enter') { v.preventDefault(); if (!v.repeat) { this.gx = .5; this.trzymana = true; this.animuj(this.h * MAKS * 2); } } });
    e.addEventListener('keyup', v => { if (v.key === ' ' || v.key === 'Enter') { v.preventDefault(); this.pusc(); } });
    e.addEventListener('blur', () => { if (this.trzymana && this.pid == null) this.pusc(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.trzymana) this.pusc(); });
    this.zegar = setInterval(() => this.kiwnij(), 2600);
  }
  tresc(html) { if (this.html !== html) { this.html = html; this.przod.innerHTML = html; } }
  rozmiar(w, h) {
    this.w = w; this.h = h;
    this.el.style.setProperty('--w', w + 'px'); this.el.style.setProperty('--h', h + 'px'); this.ustaw(this.d, this.dx);
  }
  pusc() { this.pid = null; this.trzymana = false; this.el.classList.remove('trzymana'); this.animuj(0); this.naPuszczenie(); }
  animuj(cel, ms = 230) {
    cancelAnimationFrame(this.raf);
    const a = this.d, b = this.dx, t0 = performance.now();
    const krok = t => { const k = Math.min(1, (t - t0) / ms), q = 1 - (1 - k) ** 3; this.ustaw(a + (cel - a) * q, b * (1 - q)); if (k < 1) this.raf = requestAnimationFrame(krok); };
    this.raf = requestAnimationFrame(krok);
  }
  kiwnij() { // delikatna zachęta, nic nie zdradza
    if (!this.podpowiedz || this.trzymana || !this.el.isConnected || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    this.gx = .5; this.animuj(this.h * .1, 260); setTimeout(() => { if (!this.trzymana) this.animuj(0, 260); }, 330);
  }
  ustaw(d, dx) {
    const { w: W, h: H } = this; if (!W) return;
    d = Math.max(0, Math.min(2 * MAKS * H, d)); dx = Math.max(-.28 * d, Math.min(.28 * d, dx || 0));
    this.d = d; this.dx = dx;
    const pelna = [[0, 0], [W, 0], [W, H], [0, H]];
    if (d < 1) { this.flap.style.visibility = 'hidden'; this.tyl.style.clipPath = this.cien.style.clipPath = ''; return; }
    this.flap.style.visibility = 'visible';
    const G = [this.gx * W, H], P = [G[0] + dx, H - d], l = Math.hypot(G[0] - P[0], G[1] - P[1]);
    const n = [(G[0] - P[0]) / l, (G[1] - P[1]) / l], M = [(G[0] + P[0]) / 2, (G[1] + P[1]) / 2];
    const f = q => (q[0] - M[0]) * n[0] + (q[1] - M[1]) * n[1];
    const zostaje = tnij(pelna, q => -f(q)), gora = tnij(pelna, f);
    this.tyl.style.clipPath = wielokat(zostaje);
    this.cien.style.clipPath = wielokat(tnij([[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], q => -f(q)));
    this.przod.style.clipPath = wielokat(gora.map(q => [q[0], H - q[1]]));
    const odb = q => { const k = 2 * f(q); return [q[0] - k * n[0], q[1] - k * n[1]]; };
    const o = odb([0, H]), u = odb([1, H]), v = odb([0, H - 1]);
    this.przod.style.transform = `matrix(${u[0] - o[0]},${u[1] - o[1]},${v[0] - o[0]},${v[1] - o[1]},${o[0]},${o[1]})`;
    this.przod.style.setProperty('--f', (H - M[1]) / H * 100 + '%');
    if (this.trzymana && d > .75 * H && !this.zajrzal) { this.zajrzal = true; this.podpowiedz = false; this.naZajrzenie(); }
  }
}
