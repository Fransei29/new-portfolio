/* Recorrido guiado sobre las páginas reales (kit del estudio, sale de la demo de ARTRONOVA).
   TOUR.registrar(() => pasos, { antes, despues })  arranca con ?recorrido o cuando lo pide el visor.
   Paso: { t, x, why, r: hash, pre(): antes de navegar, listo(): ya en la pantalla, espera: ms, el(): elemento que se muestra,
           arriba: true deja la página arriba de todo, lado: true corre el contenido para hacerle lugar al globo,
           act(vive): lo que el recorrido hace solo, post(): al salir del paso, fin: [{ t, b1, on }] botones del último }
   TOUR.toca(selector, vive) mueve el cursor y hace clic. TOUR.teclea(campo, texto, vive) escribe. TOUR.ir(id, url) sigue el recorrido en otra página.
   Mientras corre, la página no se puede mover ni tocar. Los <dialog> se abren por debajo del globo. */
(() => {
  let T = null, mov = 0; const $ = (s) => document.querySelector(s); const sl = (ms) => new Promise((r) => setTimeout(r, ms)); const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const F = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SM = HTMLDialogElement.prototype.showModal; let op = {};
  const cerrar = () => { if (!T) return; const f = T.pasos[T.i]?.post; T = null; mov++; f?.(); HTMLDialogElement.prototype.showModal = SM; document.querySelectorAll('dialog[data-tr-d]').forEach((d) => { d.close(); d.removeAttribute('data-tr-d'); }); op.despues?.(); ['#tr-c', '#tr-s', '#tr-v', '#tr-m'].forEach((q) => $(q)?.remove()); TOUR.activo = false; document.documentElement.classList.remove('tr-on', 'tr-lado'); };
  // ---------- scroll: cada paso deja su sección siempre a la misma altura ----------
  const caja = (el) => { for (let n = el; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); if (n !== el && /auto|scroll/.test(c.overflowY) && n.scrollHeight > n.clientHeight + 4) return n; if (c.position === 'fixed') return null; } return document.scrollingElement; };
  const borde = () => Math.max(0, ...[...document.querySelectorAll('header,nav,[data-hd]')].map((h) => { const r = h.getBoundingClientRect(); return r.height && r.height < 120 && r.top < 30 && /sticky|fixed/.test(getComputedStyle(h).position) ? r.bottom : 0; }));
  const techo = (s) => Math.max(borde(), s && s !== document.scrollingElement ? s.getBoundingClientRect().top : 0);
  const suelo = (s) => s && s !== document.scrollingElement ? Math.min(innerHeight, s.getBoundingClientRect().bottom) : innerHeight;
  const falta = (el) => {
    const s = caja(el); if (!s) return null; const r = el.getBoundingClientRect(), H = innerHeight, b = techo(s) + 16, h = $('#tr-c')?.offsetHeight || 220, W = innerWidth; if (W < 700) { const lib = Math.min(H - h, suelo(s)) - 14 - b, d = r.top - (r.height < lib ? b + (lib - r.height) / 2 : b); return { s, d: Math.max(-s.scrollTop, Math.min(s.scrollHeight - s.clientHeight - s.scrollTop, d)) }; }
    const lado = W >= 700 && (W - r.right > 392 || r.left > 392), lib = H - b - 16, nec = r.height + (lado ? 0 : h + 18); const d = r.top - (nec < lib ? b + (lib - nec) / 2 : b);
    const max = s.scrollHeight - s.clientHeight, y = s.scrollTop; return { s, d: Math.max(-y, Math.min(max - y, d)) };
  };
  const rodar = (s, d, ms) => new Promise((ok) => {
    const yo = ++mov, y0 = s.scrollTop, t0 = performance.now(); if (Math.abs(d) < 2) return ok(); const pon = (y) => s.scrollTo({ top: y, behavior: 'instant' }); if (RM || !ms) { pon(y0 + d); return ok(); }
    const f = (t) => { if (yo !== mov) return ok(); const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; pon(y0 + d * e); k < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f);
  });
  const llevar = async (el, ms = 520) => { if (T?.pasos[T.i].arriba) return rodar(document.scrollingElement, -scrollY, 420); const f = el && falta(el); if (f) await rodar(f.s, f.d, Math.min(ms, 220 + Math.abs(f.d) * 0.5)); };
  // ---------- globo y foco ----------
  // El marco copia la forma de lo que muestra: si es una tarjeta, va justo sobre su borde y con su mismo radio; si no tiene fondo propio, deja aire alrededor.
  const fija = (el) => { for (let n = el; n && n !== document.body; n = n.parentElement) if (getComputedStyle(n).position === 'fixed') return true; return false; };
  const forma = (el) => {
    if (el._trf) return el._trf; const c = getComputedStyle(el), tapa = (x) => x && x !== 'transparent' && !/(, 0|\/ 0)\)$/.test(x); const tarjeta = tapa(c.backgroundColor) || parseFloat(c.borderTopWidth) > 0 && parseFloat(c.borderLeftWidth) > 0;
    return el._trf = tarjeta ? { pad: 0, rad: parseFloat(c.borderTopLeftRadius) >= 4 ? c.borderRadius : '6px', fija: fija(el) } : { pad: 12, rad: '16px', fija: fija(el) };
  };
  const lugar = () => {
    const c = $('#tr-c'), s = $('#tr-s'); if (!T || !c) return; const el = T.el && T.el(); const W = innerWidth, H = innerHeight, g = 14;
    const r = el && el.getBoundingClientRect();
    if (!r || !r.width) { if (c.className.includes('sale')) return; c.className = 'cen'; c.style.cssText = ''; s.className = 'no'; s.style.cssText = ''; $('#tr-v').classList.add('bl'); return; }
    const cel = W < 700, f = forma(el), p = cel ? Math.min(f.pad, 8) : f.pad, m = f.fija ? 0 : cel ? 8 : 12, piso = cel ? H - c.offsetHeight : H;
    const top = Math.max(m, r.top - p, f.fija ? 0 : techo(caja(el)) + (techo(caja(el)) ? 8 : 0)), bot = Math.min(piso - (cel ? 8 : m), f.fija ? H : suelo(caja(el)) - 4, r.bottom + p), izq = Math.max(m, r.left - p), der = Math.min(W - m, r.right + p);
    s.classList.remove('no'); s.style.borderRadius = f.rad; Object.assign(s.style, { left: izq + 'px', top: top + 'px', width: der - izq + 'px', height: Math.max(0, bot - top) + 'px' });
    if (cel) { const q = 'hoja-t' + (c.className.includes('sale') ? ' sale' : ''); if (c.className !== q) { c.className = q; c.style.cssText = ''; } return; }
    const w = 360; c.style.width = w + 'px'; const h = c.offsetHeight; const lim = (v, a, b) => Math.max(a, Math.min(b, v));
    let k, x, y; const my = lim((top + bot) / 2 - h / 2, 12, H - h - 12), mx = lim((izq + der) / 2 - w / 2, 12, W - w - 12);
    if (der + g + w < W - 8) { k = 'l'; x = der + g; y = my; } else if (izq - g - w > 8) { k = 'r'; x = izq - g - w; y = my; }
    else if (bot + g + h < H - 8) { k = 't'; x = mx; y = bot + g; } else if (top - g - h > 8) { k = 'b'; x = mx; y = top - g - h; }
    else { k = 'in'; x = W - w - 24; y = H - h - 14; }
    y = lim(y, 10, Math.max(10, H - h - 10)); const v = c.className.includes('sale') ? ' sale' : ''; c.className = 'k-' + k + v; c.style.left = x + 'px'; c.style.top = y + 'px';
    const a = c.querySelector('.tr-a'); if (!a) return; if (k === 'l' || k === 'r') a.style.cssText = `top:${lim((top + bot) / 2 - y, 24, h - 24)}px`; else a.style.cssText = `left:${lim((izq + der) / 2 - x, 24, w - 24)}px`;
  };
  const ir = async (n) => {
    const t = T; if (!t || n < 0 || n > t.pasos.length - 1) return; t.pasos[t.i]?.post?.(); t.i = n; const p = t.pasos[n]; const vive = () => T === t && t.pasos[t.i] === p; t.quieto = true; mov++;
    const c = $('#tr-c'); c.classList.add('sale'); $('#tr-s').classList.add('va'); $('#tr-m')?.classList.remove('on'); await sl(220); if (!vive()) return; t.el = null;
    document.documentElement.classList.toggle('tr-lado', !!p.lado); p.pre?.(); if (p.r && location.hash !== p.r) { location.hash = p.r; await sl(140); } await sl(p.espera || 240); if (!vive()) return; if (p.listo) { p.listo(); await sl(200); if (!vive()) return; }
    const u = t.pasos.length - 1;
    c.innerHTML = `<i class="tr-a"></i><div class="tr-h"><span>${n === 0 ? 'Recorrido guiado' : n === u ? 'Recorrido completo' : `Paso ${n} de ${u - 1}`}</span><button type="button" data-tr="x" aria-label="Cerrar el recorrido">${X}</button></div><div class="tr-b" aria-hidden="true">${t.pasos.slice(1, -1).map((_, i) => `<i class="${i + 1 < n ? 'ok' : i + 1 === n ? 'on' : ''}"></i>`).join('')}</div><h4 tabindex="-1">${p.t}</h4><p>${p.x}</p>${p.why ? `<p class="tr-w">${p.why}</p>` : ''}
      <div class="tr-f">${n ? '<button type="button" data-tr="-1">Atrás</button>' : ''}<span></span>${p.fin ? p.fin.map((f, i) => `<button type="button" class="${f.b1 ? 'p' : ''}" data-fin="${i}">${f.t}</button>`).join('') : `<button type="button" class="p" data-tr="1">${n ? 'Siguiente' : 'Empezar'}${F}</button>`}</div>`;
    if (innerWidth < 700 && p.el) { c.className = 'hoja-t sale'; c.style.cssText = ''; } document.documentElement.style.setProperty('--tr-h', c.offsetHeight + 'px'); const el = p.el?.(); if (el) await llevar(el); else if (!p.el) for (const s of [document.scrollingElement]) if (s) await rodar(s, -s.scrollTop, 0);
    if (!vive()) return; t.el = p.el || null; const s = $('#tr-s'); s.style.transition = 'none'; $('#tr-v').classList.toggle('bl', !el); lugar(); void s.offsetWidth; s.style.transition = ''; s.classList.remove('va'); await sl(el ? 200 : 30); if (!vive()) return; if (!t.el) { c.className = 'cen'; c.style.cssText = ''; } c.classList.remove('sale'); c.querySelector('h4').focus({ preventScroll: true }); t.quieto = false;
    if (p.act) { await sl(650); if (vive()) await p.act(vive); if (vive()) $('#tr-m')?.classList.remove('on'); }
  };
  const enGlobo = (e) => e.target.closest?.('#tr-c');
  document.addEventListener('click', (e) => { const b = e.target.closest?.('#tr-c button'); if (!b || !T) return; e.stopPropagation(); const k = b.dataset.tr; if (k === 'x') return cerrar(); if (k) return ir(T.i + +k); const f = T.pasos[T.i].fin[+b.dataset.fin]; cerrar(); f.on?.(); }, true);
  ['wheel', 'touchmove'].forEach((n) => document.addEventListener(n, (e) => { if (T && !enGlobo(e)) e.preventDefault(); }, { passive: false, capture: true }));
  addEventListener('keydown', (e) => {
    if (!T || !e.isTrusted) return; const p = T.pasos[T.i];
    if (e.key === 'Escape') cerrar(); else if (e.key === 'ArrowRight' && !p.fin) ir(T.i + 1); else if (e.key === 'ArrowLeft') ir(T.i - 1); else if (e.key === 'Tab') { const bs = [...$('#tr-c').querySelectorAll('button')], i = bs.indexOf(document.activeElement); bs[(i + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus(); } else if (enGlobo(e) && /^(Enter| )$/.test(e.key) && e.target.tagName === 'BUTTON') return;
    e.preventDefault(); e.stopPropagation();
  }, true);
  window.TOUR = { activo: false, toca, teclea, cerrar,
    registrar(pasos, o = {}) { op = o; const va = () => { cerrar(); op.antes?.(); empezar(pasos()); }; TOUR.empezar = va; addEventListener('message', (e) => { if (e.source === parent && e.data?.visor === 'recorrido') va(); if (e.source === parent && e.data?.visor === 'corta') cerrar(); }); if (new URLSearchParams(location.search).has('recorrido')) setTimeout(va, 700); if (parent !== window) parent.postMessage({ visor: 'lista' }, '*'); },
    ir(id, url, tour = true) { if (parent !== window) parent.postMessage({ visor: 'ver', id, tour }, '*'); else location.href = url + (tour ? (url.includes('?') ? '&' : '?') + 'recorrido' : ''); } };
  const empezar = (pasos) => {
    if (T) cerrar(); T = { pasos, i: 0, el: null }; TOUR.activo = true; HTMLDialogElement.prototype.showModal = function () { this.setAttribute('data-tr-d', ''); if (!this.open) this.show(); }; document.documentElement.classList.add('tr-on'); const nodo = (id, h = '') => { const d = document.createElement('div'); d.id = id; d.innerHTML = h; document.body.append(d); return d; };
    nodo('tr-v'); nodo('tr-s').className = 'no'; nodo('tr-m', '<svg viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.3 1.5L9.4 19z" fill="#14202e" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>'); const c = nodo('tr-c'); c.className = 'cen sale'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Recorrido guiado');
    const t = T; let u = 0; const seguir = (h) => {
      if (T !== t) return; lugar();
      // si el contenido creció o cambió, la sección vuelve sola a su lugar
      if (h - u > 450 && !t.quieto && t.el && !t.pasos[t.i].arriba) { u = h; const el = t.el(), f = el && falta(el); if (f && Math.abs(f.d) > 28) rodar(f.s, f.d, 380); }
      requestAnimationFrame(seguir);
    }; requestAnimationFrame(seguir); ir(0);
  };
  // El cursor va hasta el elemento, hace clic y recién ahí se ejecuta.
  async function toca(q, vive) {
    const el = typeof q === 'string' ? [...document.querySelectorAll(q)].find((x) => x.offsetWidth) : q; const m = $('#tr-m'); if (!el || !vive()) return false; const r = el.getBoundingClientRect();
    if (m && r.top > 0 && r.top < innerHeight) { m.style.transform = `translate(${r.left + Math.min(r.width / 2, 120)}px,${r.top + r.height / 2}px)`; m.classList.add('on'); await sl(RM ? 50 : 620); if (!vive()) return false; m.classList.remove('cl'); void m.offsetWidth; m.classList.add('cl'); await sl(160); }
    if (!vive()) return false; el.click(); return true;
  }
  async function teclea(inp, txt, vive) { if (!inp) return; $('#tr-m')?.classList.remove('on'); inp.scrollIntoView({ block: 'nearest' }); inp.focus({ preventScroll: true }); if (inp.type === 'date' || inp.tagName === 'SELECT') { inp.value = txt; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); return sl(420); } inp.value = ''; for (const ch of txt) { if (!vive()) return; inp.value += ch; inp.dispatchEvent(new Event('input', { bubbles: true })); await sl(30); } }
})();
