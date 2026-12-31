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

  // The guide: a researcher who works at his desk and gets up to walk you through the page.
  // Side view, facing right. Limbs are jointed (hip, knee, shoulder, elbow) so he can sit, type and walk.
  const WALKER = `
<svg class="walker" viewBox="0 0 100 150" aria-hidden="true" focusable="false">
  <ellipse class="w-shadow" cx="52" cy="147" rx="21" ry="3" fill="#0c3a2d" opacity=".18"/>
  <g class="w-all">
    <g class="w-top"><g class="w-arm w-arm--b">
      <path d="M50 57v20" fill="none" stroke="#136b61" stroke-width="9" stroke-linecap="round"/>
      <g class="w-fore">
        <path d="M50 77v16" fill="none" stroke="#136b61" stroke-width="8.500" stroke-linecap="round"/>
        <circle cx="50" cy="95.500" r="4.800" fill="#b27a50"/>
      </g>
    </g></g>
    <g class="w-leg w-leg--b">
      <path d="M50 92v24" fill="none" stroke="#1c2e2a" stroke-width="12" stroke-linecap="round"/>
      <g class="w-shin">
        <path d="M50 116v21" fill="none" stroke="#1c2e2a" stroke-width="10.500" stroke-linecap="round"/>
        <path d="M43.500 136.500H55c5.500 0 9 3 9 7v3H43.500z" fill="#3f2917"/>
      </g>
    </g>
    <g class="w-top">
      <rect x="38" y="50" width="26" height="42" rx="11" fill="#1b8a7e"/>
      <path d="M49 51.500l5 6 5-6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="39" y="83" width="24" height="16" rx="7" fill="#2b4640"/>
      <rect x="48" y="44" width="9" height="9" fill="#b9804f"/>
      <circle cx="53" cy="34" r="14.500" fill="#c98f62"/>
      <circle cx="67" cy="35.500" r="2.300" fill="#c98f62"/>
      <path d="M38.600 38C36 23 44 13 55 13.400c8 .300 13.600 6 12.600 13-4.600-3.600-10.600-4.600-16.600-2.600-5 1.700-7.400 6.600-7 14.200z" fill="#1f1612"/>
      <circle cx="44.500" cy="18.500" r="5.200" fill="#1f1612"/><circle cx="53" cy="15" r="5.600" fill="#1f1612"/><circle cx="61" cy="17" r="5" fill="#1f1612"/>
      <path d="M40 30q-2.500 6 1.500 12 4 1 5-2-2-5-1-10z" fill="#1f1612"/>
      <path d="M43.500 36q1 11.500 11 13 8 .500 11.500-6" fill="none" stroke="#1f1612" stroke-width="5" stroke-linecap="round"/>
      <path d="M58 40.500q3 1.800 6-.200" fill="none" stroke="#6b3b22" stroke-width="1.300" stroke-linecap="round"/>
      <path d="M56 29.300h6" stroke="#1f1612" stroke-width="1.400" stroke-linecap="round"/>
      <ellipse class="w-eye" cx="59" cy="33" rx="1.700" ry="1.900" fill="#1f1612"/>
    </g>
    <g class="w-leg w-leg--f">
      <path d="M50 92v24" fill="none" stroke="#2b4640" stroke-width="12" stroke-linecap="round"/>
      <g class="w-shin">
        <path d="M50 116v21" fill="none" stroke="#2b4640" stroke-width="10.500" stroke-linecap="round"/>
        <path d="M43.500 136.500H55c5.500 0 9 3 9 7v3H43.500z" fill="#5a3a22"/>
      </g>
    </g>
    <g class="w-top"><g class="w-arm w-arm--f">
      <path d="M51 57v20" fill="none" stroke="#23a394" stroke-width="9" stroke-linecap="round"/>
      <g class="w-fore">
        <path d="M51 77v16" fill="none" stroke="#23a394" stroke-width="8.500" stroke-linecap="round"/>
        <circle cx="51" cy="95.500" r="4.800" fill="#c98f62"/>
      </g>
    </g></g>
  </g>
</svg>`;

  // His workplace, drawn to the same scale as the guide: chair, desk, laptop, mug, lamp and a plant.
  const DESK = `
<svg class="desk" viewBox="0 0 192 150" aria-hidden="true" focusable="false">
  <ellipse cx="29" cy="147" rx="17" ry="2.600" fill="#0c3a2d" opacity=".16"/>
  <path d="M15 122Q10 104 12 86" fill="none" stroke="#114c3b" stroke-width="5.500" stroke-linecap="round"/>
  <rect x="11" y="121.500" width="36" height="5.500" rx="2.700" fill="#114c3b"/>
  <path d="M29 127v14M17 145h24" fill="none" stroke="#114c3b" stroke-width="3.200" stroke-linecap="round"/>
  <circle cx="18" cy="146" r="2.200" fill="#0c3a2d"/><circle cx="40" cy="146" r="2.200" fill="#0c3a2d"/>
  <path class="desk__light" d="M115.500 65.300L134.200 76.900 128 100.500H66z" fill="#e6d2a0" opacity=".36"/>
  <rect x="146" y="105" width="11" height="42" rx="1.500" fill="#1a6450"/>
  <path d="M148.500 114h6M148.500 124h6" stroke="#0c3a2d" stroke-width="1.200" stroke-linecap="round"/>
  <rect x="76" y="105" width="3.200" height="42" fill="#1a6450"/>
  <rect x="50" y="100.500" width="110" height="4.800" rx="2" fill="#114c3b"/>
  <ellipse class="desk__glow" cx="84" cy="84" rx="15" ry="17" fill="#a6cf4a" opacity=".24"/>
  <rect x="56" y="97.800" width="33" height="2.700" rx="1.300" fill="#0c3a2d"/>
  <path d="M85.500 98h6.500l12-25.200-6.300-1.800z" fill="#0c3a2d"/>
  <circle cx="97.300" cy="85" r="2.100" fill="#a6cf4a"/>
  <path class="desk__screen" d="M86.600 96.500L97.600 72.300" stroke="#a6cf4a" stroke-width="1.900" stroke-linecap="round"/>
  <path class="desk__steam" d="M112 88q-2-3 0-6t0-6M116 88q-2-3 0-6t0-6" fill="none" stroke="#17756b" stroke-width="1.100" stroke-linecap="round"/>
  <rect x="109.500" y="91.500" width="9" height="9" rx="1.600" fill="#e6d2a0"/>
  <path d="M118.500 93.500h1.500a2.200 2.200 0 0 1 0 4.500h-1.500" fill="none" stroke="#e6d2a0" stroke-width="1.400"/>
  <path d="M136 100l4-22-12-12" fill="none" stroke="#0c3a2d" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="136" cy="100.300" rx="7" ry="1.700" fill="#0c3a2d"/>
  <path d="M121 62h14l4 10h-22z" fill="#a6cf4a" transform="rotate(32 128 66)"/>
  <path class="desk__plant" d="M173 133c-1-10-7-15-12-17 1 8 5 14 12 17zM173 133c0-12 3-19 7-23 2 9 0 17-7 23zM173 133c3-7 8-10 14-11-2 7-7 11-14 11z" fill="#17756b"/>
  <path d="M165 133h16l-2 14h-12z" fill="#b04a20"/>
</svg>`;

  const CLOCK = `
<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
  <circle cx="30" cy="30" r="27" fill="#fff" stroke="#0c3a2d" stroke-width="3"/>
  <path d="M30 6v4M30 50v4M6 30h4M50 30h4" stroke="#0c3a2d" stroke-width="2" stroke-linecap="round"/>
  <path class="clock__h" d="M30 30V18" stroke="#0c3a2d" stroke-width="3.200" stroke-linecap="round"/>
  <path class="clock__m" d="M30 30V11.500" stroke="#17756b" stroke-width="2.200" stroke-linecap="round"/>
  <circle cx="30" cy="30" r="2.600" fill="#b04a20"/>
</svg>`;

  const DECOR = {
    grass: '<svg viewBox="0 0 24 16"><path d="M4 16c0-6-1-9-3-12M9 16c0-8 1-11 2-15M14 16c0-6 2-9 5-12M19 16c0-4 2-6 4-7" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>',
    reed: '<svg viewBox="0 0 16 30"><path d="M8 30V8M3 30c0-8 1-12 3-16M13 30c0-7-1-10-2-13" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><rect x="6" y="2" width="4" height="9" rx="2" fill="currentColor"/></svg>',
    tree: '<svg viewBox="0 0 30 36"><path d="M15 36V18M15 28l-5 8M15 28l5 8M15 24l-8 12M15 24l8 12" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><ellipse cx="15" cy="12" rx="11" ry="10" fill="currentColor"/></svg>'
  };
  const decorHtml = (cls, items) => items.map(([type, left, width]) =>
    `<div class="${cls}" style="left:${left}%;width:${width}px">${DECOR[type]}</div>`).join('');

  // Where his chair sits inside the desk drawing, as a share of the guide's own width.
  const SEAT = 0.30;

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
      ${decorHtml('trail__decor', [['grass', 31, 20], ['tree', 41, 22], ['reed', 52, 12], ['grass', 62, 22], ['reed', 72, 11], ['tree', 81, 26], ['grass', 90, 20]])}
      <ol class="trail__stops"></ol>
      <div class="trail__desk">${DESK}</div>
      <div class="trail__walker is-seated is-typing">${WALKER}<div class="trail__bubble"></div></div>
      <button class="trail__toggle" type="button" tabindex="-1">Hide guide</button>`;
    document.body.appendChild(el);

    const walker = $('.trail__walker', el);
    const desk = $('.trail__desk', el);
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

    const PAD_R = 36;
    let width = 0, maxScroll = 1, seatX = 30, padL = 150, target = 30, current = 30;
    let raf = 0, seated = true, standUntil = 0, typeTimer = 0, waved = false;
    // At the desk the whole scene is shown larger; it eases back to trail size when he gets up.
    let zoom = 1, ZOOM = 1.4, deskLeft = 14, seatOff = 17;
    const atDesk = () => window.scrollY < 24;
    const xAt = p => padL + clamp(p, 0, 1) * Math.max(0, width - padL - PAD_R);
    const aim = () => { target = atDesk() ? seatX : xAt(window.scrollY / maxScroll); };

    const measure = () => {
      width = el.clientWidth;
      const w = walker.offsetWidth || 56;
      ZOOM = w > 48 ? 1.4 : 1.25;
      deskLeft = desk.offsetLeft;
      seatOff = w * SEAT;
      seatX = deskLeft + seatOff;
      padL = deskLeft + desk.offsetWidth + (w > 48 ? 26 : 14);
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      stops.forEach(stop => {
        const top = stop.section.getBoundingClientRect().top + window.scrollY - 96;
        stop.x = xAt(top / maxScroll);
        stop.btn.style.setProperty('--x', stop.x + 'px');
      });
      el.style.setProperty('--from', padL + 'px');
      aim();
      if (seated) current = deskLeft + seatOff * zoom;
    };

    const paint = () => {
      walker.style.transform = `translateX(${current.toFixed(1)}px) scale(${zoom.toFixed(3)})`;
      desk.style.transform = `scale(${zoom.toFixed(3)})`;
      el.style.setProperty('--done', Math.max(0, current - padL).toFixed(1) + 'px');
      let currentStop = null;
      stops.forEach(stop => {
        const passed = !seated && stop.x <= current + 3;
        stop.btn.classList.toggle('is-passed', passed);
        stop.btn.classList.remove('is-current');
        if (passed) currentStop = stop;
      });
      if (currentStop) currentStop.btn.classList.add('is-current');
    };

    const sit = () => {
      seated = true;
      current = seatX;
      walker.classList.remove('is-walking', 'is-back');
      walker.classList.add('is-seated');
      clearTimeout(typeTimer);
      typeTimer = setTimeout(() => { if (seated) walker.classList.add('is-typing'); }, 460);
    };
    const stand = () => {
      seated = false;
      clearTimeout(typeTimer);
      walker.classList.remove('is-seated', 'is-typing', 'is-waving');
    };

    const wave = () => {
      if (reduce) return;
      walker.classList.remove('is-waving');
      void walker.offsetWidth;
      walker.classList.add('is-waving');
      setTimeout(() => walker.classList.remove('is-waving'), 1600);
    };

    const step = now => {
      raf = 0;
      if (seated && !atDesk()) { stand(); standUntil = now + 430; }   // push the chair back first
      const zoomGoal = seated ? ZOOM : 1;
      zoom += (zoomGoal - zoom) * 0.16;
      if (Math.abs(zoomGoal - zoom) < 0.004) zoom = zoomGoal;
      if (seated || now < standUntil) {
        current = deskLeft + seatOff * zoom;
        paint();
        if (!seated || zoom !== zoomGoal) raf = requestAnimationFrame(step);
        return;
      }
      const gap = target - current;
      if (Math.abs(gap) < 0.6) {
        current = target;
        walker.classList.remove('is-walking');
        if (atDesk()) sit();                   // back at the desk: sit down and carry on typing
        paint();
        const atEnd = window.scrollY >= maxScroll - 4 && !seated;
        if (atEnd && !waved) { waved = true; wave(); }
        if (!atEnd) waved = false;
        if (seated || zoom !== zoomGoal) raf = requestAnimationFrame(step);
        return;
      }
      current += gap * 0.13;
      walker.classList.add('is-walking');
      walker.classList.toggle('is-back', gap < 0);
      paint();
      raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };

    // Reduced motion: no walking, he is simply shown where the page is.
    const snap = () => {
      if (atDesk()) { if (!seated) sit(); zoom = ZOOM; current = deskLeft + seatOff * zoom; }
      else { if (seated) stand(); zoom = 1; current = target; }
      paint();
    };

    const say = (text, ms) => {
      bubble.textContent = text;
      bubble.classList.add('is-on');
      setTimeout(() => bubble.classList.remove('is-on'), ms);
    };

    window.addEventListener('scroll', () => {
      aim();
      bubble.classList.remove('is-on');
      if (reduce) snap(); else kick();
    }, { passive: true });
    window.addEventListener('resize', () => { measure(); if (reduce) snap(); else { if (!seated) current = target; paint(); kick(); } });
    window.addEventListener('load', () => { measure(); if (reduce) snap(); else kick(); });
    if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); if (reduce) snap(); else kick(); }).observe(document.body);

    const setHidden = hidden => {
      el.classList.toggle('is-hidden', hidden);
      toggle.textContent = hidden ? 'Show guide' : 'Hide guide';
      store.set('localStorage', 'guide-hidden', hidden ? '1' : '');
    };
    toggle.addEventListener('click', () => setHidden(!el.classList.contains('is-hidden')));
    if (store.get('localStorage', 'guide-hidden') === '1') setHidden(true);

    measure();
    if (atDesk()) zoom = ZOOM;
    current = deskLeft + seatOff * zoom;
    paint();
    if (reduce) snap();

    return {
      wave,
      greet() {
        if (seated) wave();
        if (!store.get('sessionStorage', 'guide-hint') && window.scrollY < 40) {
          store.set('sessionStorage', 'guide-hint', '1');
          setTimeout(() => say('Scroll down. I will get up and walk you through.', 5600), 1100);
        }
      }
    };
  })();

  /* ------------------------------------------------------- 6. Room change */

  // Changing page: he gets up from his desk, walks to the door of the next page,
  // steps out of the same door on the other side and sits down at his desk again.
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
      <div class="room__clock">${CLOCK}</div>
      ${decorHtml('room__decor', [['grass', 58, 58], ['tree', 68, 76]])}
      <div class="room__floor"></div>
      <div class="door door--entry"><div class="door__frame"></div><div class="door__glow"></div><div class="door__leaf"></div><span class="door__sign"></span></div>
      <div class="door door--exit"><div class="door__frame"></div><div class="door__glow"></div><div class="door__leaf"></div><span class="door__sign"></span></div>
      <div class="room__desk">${DESK}</div>
      <div class="room__walker">${WALKER}</div>`;
    document.body.appendChild(el);
    drawTopo($('.topo', el), false);
    const time = new Date();
    $('.clock__h', el).style.transform = `rotate(${(time.getHours() % 12) * 30 + time.getMinutes() / 2}deg)`;
    $('.clock__m', el).style.transform = `rotate(${time.getMinutes() * 6}deg)`;
    room = {
      el,
      kicker: $('.room__kicker', el),
      name: $('.room__name', el),
      entry: $('.door--entry', el),
      exit: $('.door--exit', el),
      desk: $('.room__desk', el),
      clock: $('.room__clock', el),
      walker: $('.room__walker', el)
    };
    return room;
  };
  const doorCenter = door => { const r = door.getBoundingClientRect(); return r.left + r.width / 2; };
  const walkTo = (node, from, to, ms) => node.animate(
    [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
    { duration: ms, easing: 'linear', fill: 'forwards' }).finished;

  // Puts the desk (and the clock above it) at `left` and returns where his chair is.
  const placeDesk = (r, left) => {
    r.desk.style.left = left + 'px';
    r.clock.style.left = (left + r.desk.offsetWidth * 0.5) + 'px';
    return left + r.walker.offsetWidth * SEAT;
  };
  const resetWalker = (r, x, seatedNow) => {
    r.walker.getAnimations().forEach(anim => anim.cancel());
    r.walker.classList.remove('is-walking', 'is-seated', 'is-typing');
    if (seatedNow) r.walker.classList.add('is-seated', 'is-typing');
    r.walker.style.transform = `translateX(${x}px)`;
    r.walker.style.opacity = '1';
  };

  let leaving = false;
  const leave = async (url, name) => {
    if (leaving) return;
    leaving = true;
    const r = getRoom();
    let gone = false;
    const go = () => {
      if (gone) return;
      gone = true;
      store.set('sessionStorage', 'room', JSON.stringify({ from: pageRoom, to: name, at: Date.now() }));
      window.location.href = url.href;
    };
    try {
      r.kicker.textContent = 'Next stop';
      r.name.textContent = name;
      $('.door__sign', r.exit).textContent = name;
      r.entry.style.display = 'none';
      r.exit.style.display = '';
      r.exit.classList.remove('is-open');
      const seatX = placeDesk(r, Math.max(window.innerWidth * 0.07, 22));
      resetWalker(r, seatX, true);
      r.el.classList.remove('is-instant');
      r.el.classList.add('is-open');
      r.el.addEventListener('click', go, { once: true });
      setTimeout(go, 3000);                              // never leave the visitor waiting on the scene

      await wait(140);                                   // the room opens while he is still typing
      r.walker.classList.remove('is-seated', 'is-typing');
      await wait(260);                                   // he stands up
      const exitX = doorCenter(r.exit);
      const ms = clamp(Math.abs(exitX - seatX) / 1.3, 300, 600);
      r.walker.classList.add('is-walking');
      setTimeout(() => r.exit.classList.add('is-open'), ms * 0.45);
      await walkTo(r.walker, seatX, exitX, ms);
      r.walker.classList.remove('is-walking');
      await r.walker.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, fill: 'forwards' }).finished;
    } catch (e) { /* fall through to navigation */ }
    go();
  };

  const arrive = async () => {
    const html = document.documentElement;
    const r = getRoom();
    // Safety net: if the scene stalls (for example in a background tab), show the page anyway.
    const bail = setTimeout(() => { r.el.classList.remove('is-instant', 'is-open'); html.classList.remove('is-arriving'); }, 4000);
    try {
      r.kicker.textContent = 'Arrived at';
      r.name.textContent = pageRoom;
      // The door he steps out of carries the name of the page being entered,
      // the same name as the door he walked into on the previous page.
      $('.door__sign', r.entry).textContent = pageRoom;
      r.exit.style.display = 'none';
      r.entry.style.display = '';
      r.entry.classList.add('is-open');
      r.el.classList.add('is-instant', 'is-open');
      void r.el.offsetWidth;
      html.classList.remove('is-arriving');

      const doorRect = r.entry.getBoundingClientRect();
      const fromX = doorRect.left + doorRect.width / 2;
      const seatX = placeDesk(r, doorRect.right + (window.innerWidth > 620 ? 54 : 18));
      resetWalker(r, fromX, false);
      let skipped = false;
      r.el.addEventListener('click', () => { skipped = true; }, { once: true });

      r.walker.classList.add('is-walking');
      r.walker.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 110 });
      await walkTo(r.walker, fromX, seatX, clamp(Math.abs(seatX - fromX) / 0.9, 240, 420));
      r.walker.classList.remove('is-walking');
      r.entry.classList.remove('is-open');
      r.walker.classList.add('is-seated');               // he sits down at his desk
      if (!skipped) await wait(260);
      r.walker.classList.add('is-typing');
      if (!skipped) await wait(130);
      r.el.classList.remove('is-instant');
      void r.el.offsetWidth;
      r.el.classList.remove('is-open');
      await wait(400);
      r.exit.style.display = '';
    } catch (e) {
      r.el.classList.remove('is-open', 'is-instant');
    }
    clearTimeout(bail);
    html.classList.remove('is-arriving');
  };

  if (arrival) arrive();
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

    // The rows follow the page: scrolling up runs them forward, scrolling down runs them
    // backward, and the faster you scroll the faster they go. The two rows move in opposite directions.
    if (!reduce && 'IntersectionObserver' in window) {
      const tracks = $$('.wall__row', wall);
      const offsets = tracks.map(() => 0);
      const BASE = 95;                       // steady drift, pixels per second
      let dir = 1, boost = 0, lastY = window.scrollY, lastT = 0, live = false, frame = 0;
      wall.classList.add('is-live');
      const tick = now => {
        frame = 0;
        if (!live) return;
        const dt = lastT ? Math.min(0.064, (now - lastT) / 1000) : 0;
        lastT = now;
        const dy = window.scrollY - lastY;
        lastY = window.scrollY;
        if (dy) {
          dir = dy < 0 ? 1 : -1;             // up = forward, down = backward
          boost = clamp(boost + Math.abs(dy) * 9, 0, 2600);
        }
        boost *= Math.pow(0.02, dt);         // the burst fades within about a second
        const speed = dir * (BASE + boost);
        tracks.forEach((track, i) => {
          const loop = track.scrollWidth / 2 + 9;
          if (loop < 50) return;
          offsets[i] = (((offsets[i] + (i % 2 ? -speed : speed) * dt) % loop) + loop) % loop;
          track.style.transform = `translate3d(${-offsets[i].toFixed(1)}px,0,0)`;
        });
        frame = requestAnimationFrame(tick);
      };
      new IntersectionObserver(entries => {
        live = entries[0].isIntersecting;
        if (live && !frame) { lastT = 0; lastY = window.scrollY; frame = requestAnimationFrame(tick); }
      }, { rootMargin: '200px 0px' }).observe(wall);
    }
  }

  // Single pictures outside a gallery (for example on the Research page).
  $$('[data-zoom]').forEach(btn => btn.addEventListener('click', () => {
    lightbox.open([{ src: btn.dataset.zoom, title: btn.dataset.title || '', sub: btn.dataset.sub || '' }], 0);
  }));
})();
