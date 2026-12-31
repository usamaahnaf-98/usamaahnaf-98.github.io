/* Usama Ahnaf — portfolio interactions
   1. Header and mobile menu      5. The field guide (walking character on the trail)
   2. Scroll reveal and counters  6. Room change (the walk between pages)
   3. Contour-line drawings       7. Gallery, filters and lightbox
   4. Copy e-mail                                                             */

(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const wait = ms => new Promise(res => setTimeout(res, ms));
  const store = {
    get(area, key) { try { return window[area].getItem(key); } catch (e) { return null; } },
    set(area, key, val) { try { window[area].setItem(key, val); } catch (e) { /* storage unavailable */ } },
    del(area, key) { try { window[area].removeItem(key); } catch (e) { /* storage unavailable */ } }
  };
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------------------------------------------------------- 1. Header */

  const header = $('.site-header');
  const onScrollHeader = () => header && header.classList.toggle('is-stuck', window.scrollY > 8);
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  const navToggle = $('.nav-toggle');
  const nav = $('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { nav.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ------------------------------------------------- 2. Reveal and counters */

  $$('[data-stagger]').forEach(group => {
    $$('[data-reveal]', group).forEach((item, i) => item.style.setProperty('--i', i));
  });

  const countUp = el => {
    const end = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    if (reduce || !isFinite(end)) return;
    const t0 = performance.now();
    const dur = 1500;
    const tick = now => {
      const p = clamp((now - t0) / dur, 0, 1);
      el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        if (entry.target.dataset.count) countUp(entry.target);
        $$('[data-count]', entry.target).forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal]').forEach(el => io.observe(el));
  } else {
    $$('[data-reveal]').forEach(el => el.classList.add('is-in'));
  }

  /* ------------------------------------------------------ 3. Contour lines */

  // Draws nested contour rings, like the elevation lines of a topographic map.
  const drawTopo = (svg, animate) => {
    const rings = parseInt(svg.dataset.rings || '10', 10);
    const seed = parseFloat(svg.dataset.seed || '1');
    const S = 600;
    svg.setAttribute('viewBox', `0 0 ${S} ${S}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const cx = S * parseFloat(svg.dataset.cx || '0.5');
    const cy = S * parseFloat(svg.dataset.cy || '0.5');
    const paths = [];
    for (let k = 0; k < rings; k++) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', 'currentColor');
      p.setAttribute('stroke-width', k % 4 === 0 ? '1.9' : '1');
      p.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.appendChild(p);
      paths.push(p);
    }
    const render = t => {
      for (let k = 0; k < rings; k++) {
        const R = 24 + k * (S * 0.66 / rings);
        let d = '';
        for (let i = 0; i <= 72; i++) {
          const a = i / 72 * Math.PI * 2;
          const r = R * (1
            + 0.17 * Math.sin(2 * a + seed + t * 0.21 + k * 0.11)
            + 0.09 * Math.sin(3 * a + seed * 2.3 - t * 0.16 + k * 0.32)
            + 0.045 * Math.sin(5 * a + seed * 4.1 + t * 0.12 + k * 0.55));
          d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
        }
        paths[k].setAttribute('d', d + 'Z');
      }
    };
    render(0);
    if (!animate || reduce || !('IntersectionObserver' in window)) return;
    let visible = false, raf = 0, last = 0;
    const loop = now => {
      if (!visible) { raf = 0; return; }
      if (now - last > 40) { render(now / 1000); last = now; }
      raf = requestAnimationFrame(loop);
    };
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting && !document.hidden;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }).observe(svg);
  };
  $$('svg.topo').forEach(svg => drawTopo(svg, svg.hasAttribute('data-live')));

  /* -------------------------------------------------------- 4. Copy e-mail */

  $$('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const label = btn.querySelector('span') || btn;
      const old = label.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        label.textContent = 'Copied';
      } catch (e) {
        label.textContent = btn.dataset.copy;
      }
      setTimeout(() => { label.textContent = old; }, 2200);
    });
  });

  /* ------------------------------------------------------ 5. Field guide */

  // A small field researcher: sun hat, backpack with a rolled map, water-sample bottle.
  const WALKER = `
<svg class="walker" viewBox="0 0 100 150" aria-hidden="true" focusable="false">
  <ellipse cx="52" cy="147" rx="21" ry="3" fill="#0c3a2d" opacity=".18"/>
  <g class="w-top"><g class="w-arm w-arm--b">
    <path d="M50 57v20l4.5 17" fill="none" stroke="#136b61" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="55" cy="96.500" r="5" fill="#b27a50"/>
  </g></g>
  <g class="w-leg w-leg--b">
    <path d="M50 92v24" fill="none" stroke="#1c2e2a" stroke-width="12" stroke-linecap="round"/>
    <g class="w-shin">
      <path d="M50 116v21" fill="none" stroke="#1c2e2a" stroke-width="10.5" stroke-linecap="round"/>
      <path d="M43.500 136.500H55c5.500 0 9 3 9 7v3H43.500z" fill="#3f2917"/>
    </g>
  </g>
  <g class="w-top">
    <rect x="30" y="38" width="6" height="22" rx="3" fill="#f4ecd2" stroke="#b9a36a" stroke-width="1" transform="rotate(-12 33 49)"/>
    <rect x="25" y="53" width="21" height="36" rx="8" fill="#c2572b"/>
    <rect x="27.500" y="70" width="13" height="14" rx="4" fill="#9c4220"/>
    <rect x="38" y="50" width="26" height="42" rx="11" fill="#1b8a7e"/>
    <path d="M42.500 52q5 15 1 31" fill="none" stroke="#9c4220" stroke-width="4" stroke-linecap="round"/>
    <rect x="52.500" y="62" width="8" height="7" rx="1.500" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.100"/>
    <rect x="39" y="83" width="24" height="16" rx="7" fill="#2b4640"/>
    <rect x="48" y="44" width="9" height="9" fill="#b9804f"/>
    <circle cx="53" cy="34" r="14.500" fill="#c98f62"/>
    <circle cx="67" cy="35.500" r="2.300" fill="#c98f62"/>
    <path d="M40 27q-2.500 8 1.500 15 4 1 5-2-2-6-1-13z" fill="#1f1612"/>
    <path d="M43.500 36q1 11.500 11 13 8 .5 11.500-6" fill="none" stroke="#1f1612" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 40.500q3 1.800 6-.2" fill="none" stroke="#6b3b22" stroke-width="1.300" stroke-linecap="round"/>
    <path d="M56 29.300h6" stroke="#1f1612" stroke-width="1.400" stroke-linecap="round"/>
    <ellipse class="w-eye" cx="59" cy="33" rx="1.700" ry="1.900" fill="#1f1612"/>
    <path d="M39 26.500C39 14 45 8 53 8s14 6 14 18.500z" fill="#e6d2a0"/>
    <path d="M39.200 21.500h27.600v5H39.200z" fill="#b04a20"/>
    <ellipse cx="54" cy="26.800" rx="22" ry="4.200" fill="#d6be83"/>
  </g>
  <g class="w-leg w-leg--f">
    <path d="M50 92v24" fill="none" stroke="#2b4640" stroke-width="12" stroke-linecap="round"/>
    <g class="w-shin">
      <path d="M50 116v21" fill="none" stroke="#2b4640" stroke-width="10.500" stroke-linecap="round"/>
      <path d="M43.500 136.500H55c5.500 0 9 3 9 7v3H43.500z" fill="#5a3a22"/>
    </g>
  </g>
  <g class="w-top"><g class="w-arm w-arm--f">
    <rect x="54" y="98" width="5.500" height="10.500" rx="2" fill="#9ad6ec" stroke="#2a7f9e" stroke-width=".9"/>
    <rect x="55" y="96" width="3.500" height="3" fill="#2a7f9e"/>
    <path d="M51 57v20l5 17" fill="none" stroke="#23a394" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="56.500" cy="96.500" r="5" fill="#c98f62"/>
  </g></g>
</svg>`;

  const DECOR = {
    grass: '<svg viewBox="0 0 24 16"><path d="M4 16c0-6-1-9-3-12M9 16c0-8 1-11 2-15M14 16c0-6 2-9 5-12M19 16c0-4 2-6 4-7" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>',
    reed: '<svg viewBox="0 0 16 30"><path d="M8 30V8M3 30c0-8 1-12 3-16M13 30c0-7-1-10-2-13" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><rect x="6" y="2" width="4" height="9" rx="2" fill="currentColor"/></svg>',
    tree: '<svg viewBox="0 0 30 36"><path d="M15 36V18M15 28l-5 8M15 28l5 8M15 24l-8 12M15 24l8 12" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><ellipse cx="15" cy="12" rx="11" ry="10" fill="currentColor"/></svg>'
  };
  const decorHtml = (cls, items) => items.map(([type, left, width]) =>
    `<div class="${cls}" style="left:${left}%;width:${width}px">${DECOR[type]}</div>`).join('');

  const pageRoom = document.body.dataset.room || 'Home';
  const arrival = (() => {
    const raw = store.get('sessionStorage', 'room');
    store.del('sessionStorage', 'room');
    if (!raw || reduce) return null;
    try {
      const data = JSON.parse(raw);
      return Date.now() - data.at < 10000 ? data : null;
    } catch (e) { return null; }
  })();

  const trail = (() => {
    const el = document.createElement('div');
    el.className = 'trail';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <div class="trail__ground"></div><div class="trail__done"></div>
      ${decorHtml('trail__decor', [['grass', 6, 20], ['tree', 17, 22], ['reed', 29, 12], ['grass', 43, 22], ['reed', 58, 11], ['tree', 71, 26], ['grass', 84, 20], ['reed', 93, 12]])}
      <ol class="trail__stops"></ol>
      <div class="trail__walker">${WALKER}<div class="trail__bubble"></div></div>
      <button class="trail__toggle" type="button" tabindex="-1">Hide guide</button>`;
    document.body.appendChild(el);

    const walker = $('.trail__walker', el);
    const bubble = $('.trail__bubble', el);
    const stopsList = $('.trail__stops', el);
    const toggle = $('.trail__toggle', el);
    const sections = $$('[data-stop]');
    const stops = sections.map(section => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.tabIndex = -1;
      btn.className = 'stop';
      btn.innerHTML = `<i></i><span>${escapeHtml(section.dataset.stop)}</span>`;
      btn.addEventListener('click', () => section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
      li.appendChild(btn);
      stopsList.appendChild(li);
      return { section, btn, x: 0 };
    });

    const PAD = 36;
    let width = 0, maxScroll = 1, target = PAD, current = PAD, raf = 0, waved = false;
    const xAt = p => PAD + clamp(p, 0, 1) * (width - PAD * 2);

    const measure = () => {
      width = el.clientWidth;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      stops.forEach(stop => {
        const top = stop.section.getBoundingClientRect().top + window.scrollY - 96;
        stop.x = xAt(top / maxScroll);
        stop.btn.style.setProperty('--x', stop.x + 'px');
      });
      target = xAt(window.scrollY / maxScroll);
    };

    const paint = () => {
      walker.style.transform = `translateX(${current.toFixed(1)}px)`;
      el.style.setProperty('--done', current.toFixed(1) + 'px');
      let currentStop = null;
      stops.forEach(stop => {
        const passed = stop.x <= current + 3;
        stop.btn.classList.toggle('is-passed', passed);
        stop.btn.classList.remove('is-current');
        if (passed) currentStop = stop;
      });
      if (currentStop) currentStop.btn.classList.add('is-current');
    };

    const wave = () => {
      if (reduce) return;
      walker.classList.remove('is-waving');
      void walker.offsetWidth;
      walker.classList.add('is-waving');
      setTimeout(() => walker.classList.remove('is-waving'), 1600);
    };

    const step = () => {
      const gap = target - current;
      if (Math.abs(gap) < 0.6) {
        current = target;
        walker.classList.remove('is-walking');
        paint();
        raf = 0;
        const atEnd = window.scrollY >= maxScroll - 4;
        if (atEnd && !waved) { waved = true; wave(); }
        if (!atEnd) waved = false;
        return;
      }
      current += gap * 0.13;
      walker.classList.add('is-walking');
      walker.classList.toggle('is-back', gap < 0);
      paint();
      raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };

    const say = (text, ms) => {
      bubble.textContent = text;
      bubble.classList.add('is-on');
      setTimeout(() => bubble.classList.remove('is-on'), ms);
    };

    window.addEventListener('scroll', () => {
      target = xAt(window.scrollY / maxScroll);
      bubble.classList.remove('is-on');
      if (reduce) { current = target; paint(); } else kick();
    }, { passive: true });
    window.addEventListener('resize', () => { measure(); current = target; paint(); });
    window.addEventListener('load', () => { measure(); kick(); });
    if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); kick(); }).observe(document.body);

    const setHidden = hidden => {
      el.classList.toggle('is-hidden', hidden);
      toggle.textContent = hidden ? 'Show guide' : 'Hide guide';
      store.set('localStorage', 'guide-hidden', hidden ? '1' : '');
    };
    toggle.addEventListener('click', () => setHidden(!el.classList.contains('is-hidden')));
    if (store.get('localStorage', 'guide-hidden') === '1') setHidden(true);

    measure();
    current = target;
    paint();

    return {
      x: () => current,
      wave,
      greet() {
        wave();
        if (!store.get('sessionStorage', 'guide-hint') && window.scrollY < 40) {
          store.set('sessionStorage', 'guide-hint', '1');
          setTimeout(() => say('Scroll down. I will walk you through.', 5200), 900);
        }
      }
    };
  })();

  /* ------------------------------------------------------- 6. Room change */

  const ROOMS = { '': 'Home', 'index.html': 'Home', 'research.html': 'Research', 'projects.html': 'Projects', 'certificates.html': 'Certificates' };
  const fileOf = url => url.pathname.split('/').pop();
  const samePage = url => (fileOf(url) || 'index.html') === (fileOf(window.location) || 'index.html')
    && url.pathname.replace(/index\.html$/, '') === window.location.pathname.replace(/index\.html$/, '');

  let room = null;
  const getRoom = () => {
    if (room) return room;
    const el = document.createElement('div');
    el.className = 'room';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <svg class="topo" data-rings="13" data-seed="2.6" data-cy="0.42"></svg>
      <div class="room__title"><span class="room__kicker"></span><span class="room__name"></span></div>
      ${decorHtml('room__decor', [['tree', 22, 96], ['grass', 37, 56], ['reed', 48, 30], ['grass', 58, 62], ['tree', 68, 74]])}
      <div class="room__floor"></div>
      <div class="door door--entry"><div class="door__frame"></div><div class="door__glow"></div><div class="door__leaf"></div><span class="door__sign"></span></div>
      <div class="door door--exit"><div class="door__frame"></div><div class="door__glow"></div><div class="door__leaf"></div><span class="door__sign"></span></div>
      <div class="room__walker">${WALKER}</div>`;
    document.body.appendChild(el);
    drawTopo($('.topo', el), false);
    room = {
      el,
      kicker: $('.room__kicker', el),
      name: $('.room__name', el),
      entry: $('.door--entry', el),
      exit: $('.door--exit', el),
      walker: $('.room__walker', el)
    };
    return room;
  };
  const doorCenter = door => { const r = door.getBoundingClientRect(); return r.left + r.width / 2; };
  const walkTo = (node, from, to, ms) => node.animate(
    [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
    { duration: ms, easing: 'linear', fill: 'forwards' }).finished;

  let leaving = false;
  const leave = async (url, name) => {
    if (leaving) return;
    leaving = true;
    const r = getRoom();
    const go = () => {
      store.set('sessionStorage', 'room', JSON.stringify({ from: pageRoom, to: name, at: Date.now() }));
      window.location.href = url.href;
    };
    try {
      r.kicker.textContent = 'Next stop';
      r.name.textContent = name;
      $('.door__sign', r.entry).textContent = pageRoom;
      $('.door__sign', r.exit).textContent = name;
      r.entry.style.display = '';
      r.exit.style.display = '';
      r.entry.classList.remove('is-open');
      r.exit.classList.remove('is-open');
      r.el.classList.remove('is-instant');
      r.el.classList.add('is-open');
      r.el.addEventListener('click', go, { once: true });

      const exitX = doorCenter(r.exit);
      const startX = clamp(trail.x(), doorCenter(r.entry) + 70, Math.max(doorCenter(r.entry) + 70, exitX - 240));
      const ms = clamp(Math.abs(exitX - startX) / 0.62, 520, 1150);
      r.walker.style.opacity = '1';
      r.walker.classList.add('is-walking');
      setTimeout(() => r.exit.classList.add('is-open'), ms * 0.45);
      await walkTo(r.walker, startX, exitX, ms);
      r.walker.classList.remove('is-walking');
      await r.walker.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' }).finished;
    } catch (e) { /* fall through to navigation */ }
    go();
  };

  const arrive = async data => {
    const html = document.documentElement;
    const r = getRoom();
    try {
      r.kicker.textContent = 'Arrived at';
      r.name.textContent = pageRoom;
      // The door he steps out of carries the name of the page being entered,
      // the same name as the door he walked into on the previous page.
      $('.door__sign', r.entry).textContent = pageRoom;
      r.exit.style.display = 'none';
      r.entry.classList.add('is-open');
      r.el.classList.add('is-instant', 'is-open');
      void r.el.offsetWidth;
      html.classList.remove('is-arriving');

      const fromX = doorCenter(r.entry);
      const toX = fromX + clamp(window.innerWidth * 0.26, 120, 320);
      r.walker.classList.add('is-walking');
      r.walker.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, fill: 'forwards' });
      await walkTo(r.walker, fromX, toX, 620);
      r.walker.classList.remove('is-walking');
      r.entry.classList.remove('is-open');
      await wait(140);
      r.el.classList.remove('is-instant');
      void r.el.offsetWidth;
      r.el.classList.remove('is-open');
      await wait(520);
      r.exit.style.display = '';
      trail.wave();
    } catch (e) {
      r.el.classList.remove('is-open', 'is-instant');
    }
    html.classList.remove('is-arriving');
  };

  if (arrival) arrive(arrival);
  else {
    document.documentElement.classList.remove('is-arriving');
    window.addEventListener('load', () => trail.greet());
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    let url;
    try { url = new URL(a.href, window.location.href); } catch (err) { return; }
    if (url.protocol !== window.location.protocol || url.host !== window.location.host) return;
    const file = fileOf(url);
    if (!(file in ROOMS) || samePage(url) || reduce) return;
    e.preventDefault();
    leave(url, ROOMS[file]);
  });

  // Coming back through the browser's back button restores a clean page.
  window.addEventListener('pageshow', e => {
    if (!e.persisted) return;
    leaving = false;
    if (room) {
      room.el.classList.add('is-instant');
      room.el.classList.remove('is-open');
      room.walker.getAnimations().forEach(anim => anim.cancel());
    }
  });

  /* ----------------------------------------- 7. Gallery, filters, lightbox */

  const lightbox = (() => {
    let el, img, count, title, sub, slides = [], index = 0, lastFocus = null;
    const build = () => {
      el = document.createElement('div');
      el.className = 'lb';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'Image viewer');
      el.innerHTML = `
        <div class="lb__bar"><span class="lb__count"></span>
          <button class="lb__btn lb__close" type="button" aria-label="Close viewer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
        <div class="lb__stage">
          <button class="lb__btn lb__nav lb__nav--prev" type="button" aria-label="Previous image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
          <img alt="">
          <button class="lb__btn lb__nav lb__nav--next" type="button" aria-label="Next image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
        <div class="lb__cap" aria-live="polite"><b></b><span></span></div>`;
      document.body.appendChild(el);
      img = $('img', el); count = $('.lb__count', el); title = $('.lb__cap b', el); sub = $('.lb__cap span', el);
      $('.lb__close', el).addEventListener('click', close);
      $('.lb__nav--prev', el).addEventListener('click', () => show(index - 1));
      $('.lb__nav--next', el).addEventListener('click', () => show(index + 1));
      $('.lb__stage', el).addEventListener('click', e => { if (e.target === e.currentTarget) close(); });
      el.addEventListener('keydown', e => {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') show(index - 1);
        else if (e.key === 'ArrowRight') show(index + 1);
        else if (e.key === 'Tab') {
          const focusable = $$('button', el);
          const first = focusable[0], last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      let touchX = null;
      el.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
      el.addEventListener('touchend', e => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
        touchX = null;
      });
    };
    const show = i => {
      index = (i + slides.length) % slides.length;
      const slide = slides[index];
      img.classList.remove('is-swap');
      void img.offsetWidth;
      img.classList.add('is-swap');
      img.src = slide.src;
      img.alt = slide.title;
      count.textContent = `${index + 1} / ${slides.length}`;
      title.textContent = slide.title;
      sub.textContent = slide.sub || '';
      const many = slides.length > 1;
      $$('.lb__nav', el).forEach(btn => { btn.style.display = many ? '' : 'none'; });
    };
    const open = (list, i) => {
      if (!el) build();
      slides = list;
      lastFocus = document.activeElement;
      el.classList.add('is-open');
      document.documentElement.style.overflow = 'hidden';
      show(i);
      $('.lb__close', el).focus();
    };
    function close() {
      el.classList.remove('is-open');
      document.documentElement.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    return { open };
  })();

  const ICON_STACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v11"/></svg>';

  const gallery = $('[data-gallery]');
  const data = window.PORTFOLIO;
  if (gallery && data) {
    const kind = gallery.dataset.gallery;
    const isProjects = kind === 'projects';
    const items = isProjects ? data.projects : data.certificates;
    const categories = isProjects ? data.projectCategories : data.certificateCategories;
    const base = isProjects ? 'assets/projects' : 'assets/certificates';
    const noun = isProjects ? ['project', 'projects'] : ['certificate', 'certificates'];
    const chips = $('[data-chips]');
    const note = $('[data-gallery-note]');
    const labelOf = key => (categories.find(cat => cat.key === key) || {}).label || '';
    const imagesOf = item => isProjects ? item.imgs : [item.img];

    const cards = items.map(item => {
      const fig = document.createElement('figure');
      const imgs = imagesOf(item);
      fig.className = 'shot' + (item.fit === 'contain' ? ' shot--contain' : '');
      fig.dataset.cat = item.c;
      const lines = isProjects
        ? `<p>${escapeHtml(item.note ? item.note : labelOf(item.c))}</p>`
        : `${item.d ? `<p class="shot__detail">${escapeHtml(item.d)}</p>` : ''}<p>${escapeHtml(item.by)}</p>`;
      fig.innerHTML = `
        <button class="shot__btn" type="button" aria-label="View larger: ${escapeHtml(item.t)}">
          <img src="${base}/thumb/${imgs[0]}.jpg" alt="${escapeHtml(item.t)}" loading="lazy" decoding="async">
          ${imgs.length > 1 ? `<span class="shot__count">${ICON_STACK}${imgs.length} photos</span>` : ''}
        </button>
        <figcaption><h3>${escapeHtml(item.t)}</h3>${lines}</figcaption>`;
      gallery.appendChild(fig);
      return { item, fig, imgs };
    });

    let active = 'all';
    const visible = () => cards.filter(card => active === 'all' || card.item.c === active);
    const slidesOf = list => {
      const slides = [];
      list.forEach(card => card.imgs.forEach((name, k) => slides.push({
        key: name,
        src: `${base}/full/${name}.jpg`,
        title: card.item.t,
        sub: [isProjects ? (card.item.note || labelOf(card.item.c)) : card.item.by, card.imgs.length > 1 ? `Photo ${k + 1} of ${card.imgs.length}` : ''].filter(Boolean).join(' · ')
      })));
      return slides;
    };

    cards.forEach(card => {
      $('.shot__btn', card.fig).addEventListener('click', () => {
        const slides = slidesOf(visible());
        lightbox.open(slides, Math.max(0, slides.findIndex(slide => slide.key === card.imgs[0])));
      });
    });

    const apply = key => {
      active = key;
      let shown = 0;
      cards.forEach(card => {
        const on = key === 'all' || card.item.c === key;
        card.fig.hidden = !on;
        if (on) {
          card.fig.style.setProperty('--i', Math.min(shown, 14));
          card.fig.style.animation = 'none';
          void card.fig.offsetWidth;
          card.fig.style.animation = '';
          shown++;
        }
      });
      $$('.chip', chips).forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.key === key)));
      if (note) note.textContent = key === 'all'
        ? `Showing all ${shown} ${noun[1]}. Select a picture to see it full size.`
        : `Showing ${shown} ${shown === 1 ? noun[0] : noun[1]} in ${labelOf(key)}.`;
    };

    if (chips) {
      const chip = (key, label, n) => `<button class="chip" type="button" data-key="${key}" aria-pressed="false">${escapeHtml(label)} <span>${n}</span></button>`;
      chips.innerHTML = chip('all', 'All', cards.length) + categories.map(cat =>
        chip(cat.key, cat.label, cards.filter(card => card.item.c === cat.key).length)).join('');
      chips.addEventListener('click', e => {
        const btn = e.target.closest('.chip');
        if (!btn) return;
        apply(btn.dataset.key);
        const top = gallery.getBoundingClientRect().top + window.scrollY - 170;
        if (window.scrollY > top) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      });
    }

    const fromHash = () => {
      const key = window.location.hash.slice(1);
      return categories.some(cat => cat.key === key) ? key : 'all';
    };
    apply(fromHash());
    window.addEventListener('hashchange', () => apply(fromHash()));

    // Buttons elsewhere on the page can open one picture or switch the filter.
    $$('[data-open]').forEach(btn => btn.addEventListener('click', () => {
      const slides = slidesOf(cards);
      const i = slides.findIndex(slide => slide.key === btn.dataset.open);
      if (i >= 0) lightbox.open(slides, i);
    }));
    $$('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
      apply(btn.dataset.filter);
      const top = (chips || gallery).getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    }));
  }

  // Home page: a drifting wall of certificate pictures, built from the same list as the Certificates page.
  const wall = $('[data-cert-wall]');
  if (wall && data) {
    const certs = data.certificates;
    $$('[data-cert-count]').forEach(el => { el.textContent = certs.length; });
    const rows = [[], []];
    certs.forEach((cert, i) => rows[i % 2].push(cert));
    wall.innerHTML = rows.map((row, r) => {
      const imgs = row.map(cert => `<img src="assets/certificates/thumb/${cert.img}.jpg" alt="" decoding="async">`).join('');
      return `<a class="wall__row${r ? ' wall__row--b' : ''}" href="certificates.html" tabindex="-1">${imgs}${imgs}</a>`;
    }).join('');
  }

  // Single pictures outside a gallery (for example on the Research page).
  $$('[data-zoom]').forEach(btn => btn.addEventListener('click', () => {
    lightbox.open([{ src: btn.dataset.zoom, title: btn.dataset.title || '', sub: btn.dataset.sub || '' }], 0);
  }));
})();
