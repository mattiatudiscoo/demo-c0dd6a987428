(function () {
  var doc = document, body = doc.body;
  var testata = doc.querySelector('.testata');
  var hero = doc.querySelector('.apertura');
  var metaTema = doc.querySelector('meta[name="theme-color"]');
  var ridotto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // apertura della home
  if (hero) requestAnimationFrame(function () { hero.classList.add('pronto'); });

  // testata piena dopo lo scorrimento
  function testataPiena() { if (testata) testata.classList.toggle('pieno', window.scrollY > 40); }
  testataPiena();
  window.addEventListener('scroll', testataPiena, { passive: true });

  // menu a tutto schermo (mobile)
  var burger = doc.querySelector('.burger');
  var velo = doc.getElementById('velo');
  function velo_(apri) {
    if (!velo || !burger) return;
    velo.classList.toggle('aperto', apri);
    burger.setAttribute('aria-expanded', apri ? 'true' : 'false');
    body.classList.toggle('bloccato', apri);
    if (apri) { var c = velo.querySelector('.chiudi'); if (c) c.focus(); } else { burger.focus(); }
  }
  if (burger && velo) {
    burger.addEventListener('click', function () { velo_(true); });
    velo.querySelector('.chiudi').addEventListener('click', function () { velo_(false); });
    velo.addEventListener('click', function (e) { if (e.target.closest('a')) { velo.classList.remove('aperto'); burger.setAttribute('aria-expanded', 'false'); body.classList.remove('bloccato'); } });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && velo.classList.contains('aperto')) velo_(false); });
  }

  // rivelazione allo scorrimento
  var rivela = doc.querySelectorAll('[data-rivela]');
  if ('IntersectionObserver' in window && !ridotto) {
    var io = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('visto'); io.unobserve(v.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rivela.forEach(function (el) { io.observe(el); });
  } else {
    rivela.forEach(function (el) { el.classList.add('visto'); });
  }

  // passaggio giorno → sera
  var sezioniTema = doc.querySelectorAll('[data-tema-sez]');
  if ('IntersectionObserver' in window && sezioniTema.length) {
    var it = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (!v.isIntersecting) return;
        var t = v.target.getAttribute('data-tema-sez');
        body.dataset.tema = t;
        if (metaTema) metaTema.content = t === 'sera' ? '#1b1917' : '#f4ede2';
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sezioniTema.forEach(function (s) { it.observe(s); });
  }

  // indice che segue la lettura (menu, gin, vino)
  var sub = doc.querySelector('.subnav');
  if (sub && 'IntersectionObserver' in window) {
    var link = {};
    sub.querySelectorAll('a[href^="#"]').forEach(function (a) { link[a.getAttribute('href').slice(1)] = a; });
    var corrente = null;
    var ia = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (!v.isIntersecting) return;
        var a = link[v.target.id];
        if (!a || a === corrente) return;
        if (corrente) corrente.classList.remove('attivo');
        a.classList.add('attivo');
        corrente = a;
        var cont = sub.querySelector('.wrap');
        var x = a.offsetLeft - (cont.clientWidth - a.offsetWidth) / 2;
        cont.scrollTo({ left: x, behavior: ridotto ? 'auto' : 'smooth' });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(link).forEach(function (id) { var s = doc.getElementById(id); if (s) ia.observe(s); });
  }

  // moduli: in anteprima aprono la posta con il testo già pronto
  doc.querySelectorAll('form[data-mailto]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var righe = [];
      f.querySelectorAll('input,textarea').forEach(function (c) {
        if (!c.name) return;
        var l = f.querySelector('label[for="' + c.id + '"]');
        righe.push((l ? l.textContent.replace(/\*$/, '') : c.name) + ': ' + c.value);
      });
      var url = 'mailto:' + f.getAttribute('data-mailto') +
        '?subject=' + encodeURIComponent(f.getAttribute('data-oggetto') || 'Messaggio dal sito') +
        '&body=' + encodeURIComponent(righe.join('\n'));
      var esito = f.querySelector('.esito');
      if (esito) esito.textContent = 'Si apre il tuo programma di posta con il messaggio già pronto.';
      window.location.href = url;
    });
  });
})();
