// Movimento di presentazione e riscontro delle azioni; dati e ordine restano in ordine.js.
(() => {
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  const lemeti = document.querySelector('.piatti-illustrati');
  const attive = new Set();
  const correnti = new WeakMap();
  function muovi(el, frames, duration = 420, delay = 0) {
    if (!el || ridotto.matches || document.hidden || !el.animate) return;
    correnti.get(el)?.cancel();
    const a = el.animate(frames, { duration, delay, easing: 'cubic-bezier(.2,.75,.25,1)' });
    correnti.set(el, a); attive.add(a);
    const pulisci = () => { attive.delete(a); if (correnti.get(el) === a) correnti.delete(el); };
    a.onfinish = pulisci; a.oncancel = pulisci;
  }
  function ferma() {
    for (const a of attive) a.cancel();
    attive.clear();
    document.querySelector('.apertura')?.removeAttribute('data-voglia');
  }
  ridotto.addEventListener('change', () => { if (ridotto.matches) ferma(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) ferma(); });

  if (lemeti) {
    muovi(document.querySelector('.pizza-illustrata'), [
      { opacity: 0, transform: 'translate(-26px,22px) rotate(-22deg) scale(.93)' },
      { opacity: 1, transform: 'translate(0,0) rotate(-14deg) scale(1)' }
    ], 850, 80);
    muovi(document.querySelector('.kebab-illustrato'), [
      { opacity: 0, transform: 'translate(22px,26px) rotate(16deg) scale(.93)' },
      { opacity: 1, transform: 'translate(0,0) rotate(8deg) scale(1)' }
    ], 850, 220);
    const apertura = document.querySelector('.apertura');
    const scelte = document.querySelector('.scelta-iniziale');
    function scegli(link) {
      if (ridotto.matches) return;
      apertura.dataset.voglia = link.hash === '#pizze' ? 'pizza' : 'kebab';
    }
    scelte?.querySelectorAll('a').forEach(link => {
      link.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') scegli(link); });
      link.addEventListener('focus', () => scegli(link));
      link.addEventListener('click', () => scegli(link));
    });
    scelte?.addEventListener('pointerleave', () => { if (!scelte.contains(document.activeElement)) apertura.removeAttribute('data-voglia'); });
    scelte?.addEventListener('focusout', e => { if (!scelte.contains(e.relatedTarget)) apertura.removeAttribute('data-voglia'); });
  } else {
    // La cornice entra come un piatto appoggiato sul banco. La pizza conserva la rotazione a scroll.
    muovi(document.querySelector('.giradisco'), [
      { opacity: 0, transform: 'translateY(24px) scale(.93)' },
      { opacity: 1, transform: 'translateY(0) scale(1)' }
    ], 760, 100);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      // Una sola comparsa per gruppo: il menu e tutti i prezzi restano sempre disponibili.
      const titolo = entry.target.querySelector('h3');
      muovi(titolo, lemeti ? [
        { opacity: .45, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }
      ] : [
        { opacity: .5, clipPath: 'inset(0 80% 0 0)' }, { opacity: 1, clipPath: 'inset(0)' }
      ], lemeti ? 500 : 430);
    }
  }, { threshold: .05 });
  document.querySelectorAll('[data-gruppo]').forEach(el => observer.observe(el));

  // L'aggiunta è già eseguita dalla logica comune: animiamo solo il riscontro visivo.
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-aggiungi]');
    if (!btn) return;
    muovi(btn, lemeti ? [
      { transform: 'scale(1)' }, { transform: 'scale(.91)', offset: .25 },
      { transform: 'scale(1.05)', offset: .65 }, { transform: 'scale(1)' }
    ] : [
      { transform: 'translateY(0)' }, { transform: 'translateY(3px)', offset: .3 },
      { transform: 'translateY(0)' }
    ], lemeti ? 390 : 240);
    muovi(btn.querySelector('[data-qta]'), [
      { transform: 'scale(.6)' }, { transform: 'scale(1.2)', offset: .6 }, { transform: 'scale(1)' }
    ], 330);
  });
})();
