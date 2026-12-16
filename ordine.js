// Logica comune ai siti delle pizzerie (14/10/2026): stato aperto/chiuso dagli orari, menu con ricerca,
// schede che seguono lo scorrimento, ordine preparato sul telefono (da leggere chiamando o da mandare su
// WhatsApp), soglia della consegna gratuita, comparse allo scorrimento. La grafica la decide ogni sito.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const L = JSON.parse($('#locale')?.textContent || '{}');
  const euro = n => n.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GIORNI = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
  const min = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };

  // --- aperto adesso? ---
  function stato() {
    const o = L.orari || {}, ora = new Date(), g = ora.getDay(), m = ora.getHours() * 60 + ora.getMinutes();
    const oggi = o[g] || [];
    const aperta = oggi.find(([a, c]) => m >= min(a) && m < min(c));
    if (aperta) {
      const resta = min(aperta[1]) - m;
      return { aperto: true, testo: resta <= 30 ? `Aperto · chiude tra ${resta} min` : `Aperto · fino alle ${aperta[1]}` };
    }
    for (let d = 0; d < 7; d++) {
      const gg = (g + d) % 7, fasce = (o[gg] || []).filter(([a]) => d > 0 || min(a) > m);
      if (fasce.length) return { aperto: false, testo: `Chiuso · apre ${d === 0 ? 'alle' : d === 1 ? 'domani alle' : GIORNI[gg].toLowerCase() + ' alle'} ${fasce[0][0]}` };
    }
    return { aperto: false, testo: 'Orari da confermare' };
  }
  function aggiornaStato() {
    const s = stato();
    $$('[data-stato]').forEach(e => { e.textContent = s.testo; e.closest('[data-stato-box]')?.classList.toggle('aperto', s.aperto); });
  }
  const lista = $('[data-orari-lista]');
  if (lista) {
    const oggi = new Date().getDay();
    lista.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(g => {
      const f = (L.orari || {})[g] || [];
      return `<li class="${g === oggi ? 'oggi' : ''}"><span>${GIORNI[g]}</span><span>${f.length ? f.map(x => x.join('–')).join(' · ') : 'Chiuso'}</span></li>`;
    }).join('');
  }
  aggiornaStato(); setInterval(aggiornaStato, 30000);

  // --- testata che si stringe ---
  const testata = $('[data-testata]');
  const suScorri = () => testata?.classList.toggle('scorre', scrollY > 24);
  addEventListener('scroll', suScorri, { passive: true }); suScorri();

  // --- animazioni legate allo scorrimento ---
  // [data-scorre]: riceve --p da 0 (entra dal basso) a 1 (esce dall'alto); il sito decide cosa farne in CSS.
  // [data-nastro]: scorre più veloce quando si scorre la pagina.
  const scorrono = $$('[data-scorre]'), nastri = $$('[data-nastro]');
  let ultimoY = scrollY, spinta = 0, pos = 0, inCorso = false;
  let geometrie=[];
  function misuraScorrimento(){
    const h=innerHeight;
    geometrie=scorrono.map(e=>{let top=0,n=e;while(n){top+=n.offsetTop;n=n.offsetParent;}const height=e.offsetHeight;return{e,top,height,inizio:Math.max(0,(h-top)/(h+height||1))};});
    passo();
  }
  function passo() {
    inCorso = false;
    const h = innerHeight;
    // si parte da 0 a pagina ferma in cima: un elemento già visibile all'apertura non deve partire a metà animazione
    geometrie.forEach(({e,top,height,inizio}) => {
      const crudo=(h-top+scrollY)/(h+height||1);
      const v = Math.min(1, Math.max(0, (crudo - inizio) / (1 - inizio || 1))).toFixed(4);
      if (e._p !== v) { e._p = v; e.style.setProperty('--p', v); }
    });
  }
  if (!fermo) {
    addEventListener('scroll', () => { spinta += Math.abs(scrollY - ultimoY); ultimoY = scrollY; if (!inCorso) { inCorso = true; requestAnimationFrame(passo); } }, { passive: true });
    addEventListener('resize', misuraScorrimento);addEventListener('load',misuraScorrimento);document.fonts?.ready.then(misuraScorrimento);misuraScorrimento();
    if (nastri.length) {
      // larghezze lette una volta (non a ogni frame: forzava il ricalcolo del layout) e ciclo fermo quando i nastri non si vedono
      let larg = [], vedo = new Set(), vivo = false;
      const misura = () => { larg = nastri.map(n => n.scrollWidth / 2); };
      misura(); addEventListener('resize', misura); addEventListener('load', misura);
      function giro() {
        if (!vedo.size || document.hidden) { vivo = false; return; }
        spinta *= 0.9; pos -= 0.6 + Math.min(spinta, 400) * 0.04;
        nastri.forEach((n, i) => { const w = larg[i]; if (w && -pos >= w) pos += w; n.style.transform = `translateX(${pos}px)`; });
        requestAnimationFrame(giro);
      }
      const parti = () => { if (!vivo && vedo.size && !document.hidden) { vivo = true; requestAnimationFrame(giro); } };
      document.addEventListener('visibilitychange', parti);
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(v => { v.forEach(x => x.isIntersecting ? vedo.add(x.target) : vedo.delete(x.target)); parti(); });
        nastri.forEach(n => io.observe(n));
      } else { nastri.forEach(n => vedo.add(n)); parti(); }
    }
  } else scorrono.forEach(e => e.style.setProperty('--p', .5));

  // --- comparse ---
  if (!fermo && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(v => v.forEach(x => { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('[data-rivela]').forEach(e => io.observe(e));
  } else $$('[data-rivela]').forEach(e => e.classList.add('visto'));

  // --- schede del menu che seguono lo scorrimento ---
  const schede = $$('[data-schede] a'), indicatore = $('[data-indicatore]');
  function segna(a) {
    schede.forEach(x => x.setAttribute('aria-current', x === a ? 'true' : 'false'));
    if (indicatore && a) { indicatore.style.width = a.offsetWidth + 'px'; indicatore.style.transform = `translateX(${a.offsetLeft}px)`; }
    // solo in orizzontale, dentro la fila delle schede: scrollIntoView spostava tutta la pagina
    const fila = a?.closest('[data-schede]');
    if (fila && fila.scrollWidth > fila.clientWidth) fila.scrollTo({ left: a.offsetLeft - (fila.clientWidth - a.offsetWidth) / 2, behavior: fermo ? 'auto' : 'smooth' });
  }
  if (schede.length) {
    const gruppi = schede.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const io = new IntersectionObserver(v => {
      const vis = v.filter(x => x.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) segna(schede.find(a => a.getAttribute('href') === '#' + vis.target.id));
    }, { rootMargin: '-35% 0px -55% 0px' });
    gruppi.forEach(g => io.observe(g));
    requestAnimationFrame(() => segna(schede[0]));
    addEventListener('resize', () => segna(schede.find(a => a.getAttribute('aria-current') === 'true')));
  }

  // --- ricerca ---
  const cerca = $('[data-cerca]'), vuoto = $('[data-vuoto]');
  const norm = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  // Una pizza con due misure è una voce; gli altri piatti sono voci autonome.
  const vociMenu = $$('[data-voce], [data-piatto]').filter(p => p.matches('[data-voce]') || !p.closest('[data-voce]'));
  const conteggioRicerca = $('[data-risultati-ricerca]'), cancellaRicerca = $('[data-cerca-cancella]');
  function mostraRisultati(n, q) {
    if (conteggioRicerca) conteggioRicerca.textContent = q ? `${n === 1 ? '1 proposta trovata' : n + ' proposte trovate'}` : `${vociMenu.length} proposte nel menù`;
    if (cancellaRicerca) cancellaRicerca.hidden = !q;
  }
  mostraRisultati(vociMenu.length, '');
  cerca?.addEventListener('input', () => {
    const q = norm(cerca.value.trim());
    let n = 0;
    // [data-voce] quando un piatto ha più misure (ognuna è un [data-piatto]): si cerca e si nasconde la voce intera
    vociMenu.forEach(p => { const ok = !q || norm(p.textContent).includes(q); p.hidden = !ok; if (ok) n++; });
    $$('[data-gruppo]').forEach(g => g.hidden = !vociMenu.some(p => g.contains(p) && !p.hidden));
    if (vuoto) vuoto.hidden = n > 0;
    mostraRisultati(n, q);
  });
  cancellaRicerca?.addEventListener('click', () => { cerca.value = ''; cerca.dispatchEvent(new Event('input')); cerca.focus(); });
  $('[data-azzera]')?.addEventListener('click', () => { cerca.value = ''; cerca.dispatchEvent(new Event('input')); cerca.focus(); });

  // --- l'ordine ---
  const CHIAVE = 'ordine-' + (L.chiave || location.pathname);
  const piatti = Object.fromEntries($$('[data-piatto]').map(p => [p.dataset.id, { nome: p.dataset.nome, prezzo: +p.dataset.prezzo, el: p }]));
  let ordine = {};
  try { ordine = JSON.parse(localStorage.getItem(CHIAVE) || '{}'); } catch {}
  if (!ordine || typeof ordine !== 'object' || Array.isArray(ordine)) ordine = {};
  for (const k of Object.keys(ordine)) if (!Object.hasOwn(piatti, k) || !Number.isSafeInteger(ordine[k]) || ordine[k] <= 0) delete ordine[k];
  const vassoio = $('[data-vassoio]');
  const apriOrdine = $('[data-vassoio-apri]'), foglioOrdine = $('.foglio', vassoio || document);
  function apriChiudi(aperto) {
    if (!vassoio) return;
    vassoio.classList.toggle('aperto', aperto);
    apriOrdine?.setAttribute('aria-expanded', String(aperto));
    if (aperto) foglioOrdine?.focus();
    else if (foglioOrdine?.contains(document.activeElement)) {
      (vassoio.classList.contains('pieno') ? apriOrdine : $('.rapido', vassoio))?.focus();
    }
  }

  function salva() { try { localStorage.setItem(CHIAVE, JSON.stringify(ordine)); } catch {} }
  function cambia(id, d) {
    ordine[id] = Math.max(0, (ordine[id] || 0) + d);
    if (!ordine[id]) delete ordine[id];
    salva(); disegna(true);
  }
  // un pezzo che vola dal + alla barra in fondo; la forma la disegna il sito con .volo
  function vola(da) {
    const a = $('.barra', vassoio) || vassoio; if (fermo || !a) return;
    const r1 = da.getBoundingClientRect(), r2 = a.getBoundingClientRect();
    const v = document.createElement('div'); v.className = 'volo'; v.setAttribute('aria-hidden', 'true'); document.body.append(v);
    const x0 = r1.left + r1.width / 2, y0 = r1.top + r1.height / 2, x1 = r2.left + r2.width * .3, y1 = r2.top + r2.height / 2;
    const dx = x1 - x0, dy = y1 - y0;
    v.style.left = x0 + 'px'; v.style.top = y0 + 'px';
    v.animate([
      { transform: 'translate(-50%,-50%) scale(.4) rotate(0)', opacity: 0 },
      { transform: `translate(calc(-50% + ${dx * .35}px), calc(-50% + ${Math.min(dy * .2, -90)}px)) scale(1.15) rotate(160deg)`, opacity: 1, offset: .35 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.35) rotate(400deg)`, opacity: .9 }
    ], { duration: 720, easing: 'cubic-bezier(.45,0,.2,1)' }).onfinish = () => v.remove();
  }
  function testoOrdine() {
    return Object.entries(ordine).map(([k, q]) => `${q}× ${piatti[k].nome}`).join('\n');
  }
  function disegna(urto) {
    const voci = Object.entries(ordine), pezzi = voci.reduce((s, [, q]) => s + q, 0);
    const totale = voci.reduce((s, [k, q]) => s + q * piatti[k].prezzo, 0);
    Object.entries(piatti).forEach(([k, p]) => {
      const q = ordine[k] || 0;
      p.el.classList.toggle('scelto', q > 0);
      const c = $('[data-qta]', p.el); if (c) c.textContent = q || '';
    });
    if (!vassoio) return;
    vassoio.classList.toggle('pieno', pezzi > 0);
    if (!pezzi) apriChiudi(false);
    $$('[data-vassoio-conta]').forEach(e => e.textContent = pezzi === 1 ? '1 piatto' : pezzi + ' piatti');
    $$('[data-vassoio-totale]').forEach(e => e.textContent = euro(totale));
    const ul = $('[data-vassoio-lista]');
    if (ul) ul.innerHTML = voci.map(([k, q]) => `<li><span class="nome">${piatti[k].nome}</span><span class="passo"><button type="button" data-meno="${k}" aria-label="Togli ${piatti[k].nome}">−</button><b>${q}</b><button type="button" data-piu="${k}" aria-label="Aggiungi ${piatti[k].nome}">+</button></span><span class="prezzo">${euro(q * piatti[k].prezzo)}</span></li>`).join('');
    if (L.whatsapp) $$('[data-whatsapp]').forEach(wa => wa.href = `https://wa.me/${L.whatsapp}?text=` + encodeURIComponent(`Ciao ${L.nome}, vorrei ordinare:\n${testoOrdine()}\nTotale indicativo ${euro(totale)}`));
    if (L.sogliaConsegna) {
      const manca = L.sogliaConsegna - totale;
      vassoio.style.setProperty('--avanzamento', Math.min(1, totale / L.sogliaConsegna));
      vassoio.classList.toggle('gratis', manca <= 0);
      $$('[data-soglia-testo]').forEach(e => e.textContent = manca > 0 ? `Mancano ${euro(manca)} alla consegna gratis` : 'Consegna gratis sbloccata');
    }
    if (urto && !fermo) { vassoio.classList.remove('urto'); void vassoio.offsetWidth; vassoio.classList.add('urto'); }
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.matches('[data-aggiungi]')) { vola(t); cambia(t.closest('[data-piatto]').dataset.id, 1); }
    else if (t.matches('[data-togli]')) cambia(t.closest('[data-piatto]').dataset.id, -1);
    else if (t.dataset.piu) cambia(t.dataset.piu, 1);
    else if (t.dataset.meno) cambia(t.dataset.meno, -1);
    else if (t.matches('[data-vassoio-apri]')) apriChiudi(!vassoio.classList.contains('aperto'));
    else if (t.matches('[data-svuota]')) { ordine = {}; salva(); disegna(); }
    else if (t.matches('[data-copia]')) navigator.clipboard?.writeText(testoOrdine()).then(() => { t.textContent = 'Copiato'; setTimeout(() => t.textContent = 'Copia', 1600); });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && vassoio?.classList.contains('aperto')) apriChiudi(false); });
  disegna();
})();
