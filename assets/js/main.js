/* ==========================================================================
   main.js — comportamento do site (sem dependências).
   - Fade entre páginas
   - Header com fundo ao rolar / revelar elementos / footer com slide-in
   - Âncora lateral de seções gerada automaticamente nos cases
   - Contadores animados e imagens com espaço reservado
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- Paleta de teste: ?palette=noite ---------- */
  try {
    var qp = new URLSearchParams(location.search).get('palette');
    if (qp) sessionStorage.setItem('palette', qp);
    var saved = sessionStorage.getItem('palette');
    if (saved && saved !== 'padrao') root.setAttribute('data-palette', saved);
  } catch (e) { /* storage indisponível: ignora */ }

  /* ---------- Fade na troca de páginas ---------- */
  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted) document.body.classList.remove('is-leaving');
  });

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0) return;
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;

    var url;
    try { url = new URL(a.href, location.href); } catch (e) { return; }
    if (!/^(https?|file):$/.test(url.protocol)) return;       // mailto:, tel: ...
    if (url.origin !== location.origin) return;               // links externos
    if (url.pathname === location.pathname && (url.hash || url.search === location.search)) return; // âncora na mesma página
    if (reduceMotion) return;

    ev.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(function () { location.href = url.href; }, 300);
  });

  /* ---------- Header: fundo ao rolar + barra de progresso ---------- */
  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.progress');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (progress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      }
      updateActiveSection();
      ticking = false;
    });
  }

  /* ---------- Revelar ao rolar (inclui o footer) ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Âncora lateral de seções (cases) ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('.case-section[data-nav]'));
  var toc = document.querySelector('.toc');
  var tocLinks = [];

  if (toc && sections.length) {
    var title = document.createElement('p');
    title.className = 'toc__title';
    title.textContent = 'Nesta página';
    var ol = document.createElement('ol');

    sections.forEach(function (sec, i) {
      var li = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + sec.id;
      var num = document.createElement('span');
      num.className = 'num';
      num.textContent = String(i + 1).padStart(2, '0');
      var label = document.createElement('span');
      label.textContent = sec.getAttribute('data-nav');
      link.appendChild(num);
      link.appendChild(label);
      li.appendChild(link);
      ol.appendChild(li);
      tocLinks.push(link);
    });

    var top = document.createElement('div');
    top.className = 'toc__top';
    top.innerHTML = '<a class="u-link" href="#top">↑ Voltar ao topo</a>';

    toc.appendChild(title);
    toc.appendChild(ol);
    toc.appendChild(top);
  }

  function updateActiveSection() {
    if (!sections.length) return;
    var line = window.innerHeight * 0.35;
    var current = -1;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) current = i;
    }
    tocLinks.forEach(function (l, i) {
      var on = i === current;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    // No mobile, mantém o chip ativo visível dentro da barra horizontal
    var active = tocLinks[current];
    if (active && toc && toc.scrollWidth > toc.clientWidth) {
      var left = active.offsetLeft - toc.clientWidth / 2 + active.clientWidth / 2;
      toc.scrollTo({ left: left, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  /* ---------- Contadores animados ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function fmt(n) { return n.toLocaleString('pt-BR'); }
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion || isNaN(target)) { el.textContent = prefix + fmt(target) + suffix; return; }
    var start = null, dur = 1500;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) {
      el.textContent = (el.getAttribute('data-prefix') || '') + '0' + (el.getAttribute('data-suffix') || '');
      co.observe(el);
    });
  }

  /* ---------- Imagens: espaço reservado quando o arquivo não existe ---------- */
  document.querySelectorAll('.shot img, .cover img').forEach(function (img) {
    var box = img.closest('.shot, .cover');
    if (!box) return;
    box.setAttribute('data-file', img.getAttribute('src'));
    function missing() { box.classList.add('is-missing'); }
    function loaded() { box.classList.add('is-loaded'); }
    if (img.complete) { (img.naturalWidth === 0) ? missing() : loaded(); }
    else { img.addEventListener('error', missing, { once: true }); img.addEventListener('load', loaded, { once: true }); }
  });

  /* ---------- Ano no footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', onScroll);
  onScroll();
})();
