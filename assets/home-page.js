/* Homepage behaviour, externalised 2026-12-27 so the strict homepage CSP
   (script-src 'self' in _headers) no longer blocks it as an inline script. */
(function () {
  'use strict';

  /* --- 1. Theme Switcher (persists in localStorage) --- */
  const THEME_LABELS = {
    'anodized-glass': 'Anodized Glass',
    'aqua-violet': 'Aqua-Violet',
    'copper-cyan': 'Copper-Cyan',
    'emerald': 'Laser Emerald',
    'amber-violet': 'Amber-Violet'
  };
  const THEME_ORDER = Object.keys(THEME_LABELS);
  const STORAGE_KEY = 'sphere_template_v2_theme';
  const root = document.documentElement;
  const themeLabel = document.getElementById('themeLabel');
  const swatches = Array.from(document.querySelectorAll('[data-theme-opt]'));

  let stops = { s: [45, 212, 191], m: [96, 165, 250], e: [232, 121, 249] };
  function hexToRgb(hex) {
    const h = hex.trim().replace('#', '');
    return h.length === 6 ? [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)] : [96,165,250];
  }
  function syncStops() {
    const cs = getComputedStyle(root);
    stops = {
      s: hexToRgb(cs.getPropertyValue('--grad-start')),
      m: hexToRgb(cs.getPropertyValue('--grad-mid')),
      e: hexToRgb(cs.getPropertyValue('--grad-end'))
    };
  }
  function applyTheme(name, save) {
    const t = THEME_LABELS[name] ? name : 'amber-violet';
    root.setAttribute('data-theme', t);
    if (themeLabel) themeLabel.textContent = THEME_LABELS[t];
    swatches.forEach((b) => {
      const active = b.getAttribute('data-theme-opt') === t;
      b.setAttribute('aria-checked', String(active));
      b.tabIndex = active ? 0 : -1;
    });
    syncStops();
    if (save) { try { localStorage.setItem(STORAGE_KEY, t); } catch (e) {} }
  }
  let startTheme = 'amber-violet';
  try { const saved = localStorage.getItem(STORAGE_KEY); if (saved && THEME_LABELS[saved]) startTheme = saved; } catch (e) {}
  applyTheme(startTheme, false);

  swatches.forEach((btn, idx) => {
    btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-theme-opt'), true));
    btn.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % THEME_ORDER.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + THEME_ORDER.length) % THEME_ORDER.length;
      if (next >= 0) { e.preventDefault(); applyTheme(THEME_ORDER[next], true); swatches[next].focus(); }
    });
  });

  /* --- 2. Header Scroll & Mobile Drawer --- */
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 28);
    }, { passive: true });
  }

  const navToggle = document.getElementById('navToggle');
  const navDrawer = document.getElementById('navDrawer');
  function setDrawer(open) {
    navDrawer.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle.addEventListener('click', () => setDrawer(!navDrawer.classList.contains('is-open')));
  navDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  
  /* --- Site navigation: mega-menu + drawer accordions ---
     Hover bridge (.mega::before) covers the gap between pillar and panel;
     a 280 ms close-intent delay (cancelled on re-entry) covers diagonal
     pointer paths. Click/tap pins the panel open; a second click, Escape,
     or an outside click closes it and suppresses the CSS :hover /
     :focus-within reopen until the pointer or focus leaves the item. */
  (function(){
    var items=Array.from(document.querySelectorAll('.nav-item'));
    var state=new Map();
    function btnOf(it){return it.querySelector('.nav-pillar');}
    function open(it){
      var st=state.get(it);
      if(st.timer){clearTimeout(st.timer);st.timer=null;}
      items.forEach(function(o){if(o!==it)close(o,false);});
      it.classList.remove('is-suppressed');
      it.classList.add('is-open');
      btnOf(it).setAttribute('aria-expanded','true');
    }
    function close(it,suppress){
      var st=state.get(it);
      if(st.timer){clearTimeout(st.timer);st.timer=null;}
      st.pinned=false;
      it.classList.remove('is-open');
      if(suppress)it.classList.add('is-suppressed');
      btnOf(it).setAttribute('aria-expanded','false');
    }
    function closeAll(suppress){items.forEach(function(it){close(it,suppress);});}
    items.forEach(function(it){
      var btn=btnOf(it);
      state.set(it,{timer:null,pinned:false});
      btn.addEventListener('click',function(){
        var st=state.get(it);
        if(st.pinned){close(it,true);}
        else{open(it);st.pinned=true;}
      });
      it.addEventListener('mouseenter',function(){
        if(window.matchMedia('(hover:hover)').matches)open(it);
      });
      it.addEventListener('mouseleave',function(){
        var st=state.get(it);
        /* Keep suppression while focus is still inside (e.g. the clicked
           pillar): clearing it here let CSS :focus-within reopen the
           panel visually with aria-expanded=false after unpin. */
        if(!it.contains(document.activeElement))it.classList.remove('is-suppressed');
        if(st.pinned||!it.classList.contains('is-open'))return;
        if(st.timer)clearTimeout(st.timer);
        st.timer=setTimeout(function(){st.timer=null;close(it,false);},280);
      });
      it.addEventListener('focusin',function(){
        if(!it.classList.contains('is-suppressed'))open(it);
      });
      it.addEventListener('focusout',function(e){
        if(!it.contains(e.relatedTarget)){
          /* Mirror guard: keep suppression while pointer still hovers,
             else CSS :hover reopens against aria-expanded=false. */
          if(!it.matches(':hover'))it.classList.remove('is-suppressed');
          close(it,false);
        }
      });
      it.addEventListener('keydown',function(e){
        if(e.key==='Escape'){closeAll(true);btn.focus();}
      });
    });
    document.addEventListener('click',function(e){
      if(!e.target.closest('.nav-item'))closeAll(true);
    });
    document.querySelectorAll('.drawer-pillar').forEach(function(btn){
      btn.addEventListener('click',function(){var panel=document.getElementById(btn.getAttribute('aria-controls'));var open=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!open));panel.hidden=open;});
    });
  })();

  /* --- 3. Interactive Vesica Piscis Mode Tabs --- */
  const MODES = {
    contrast: {
      label: 'INTERFERENCE LENS: \u0394f = fB \u2212 fA (ppb)',
      title: 'Position Contrast Estimand (\u0394f in ppb)',
      desc: 'Compares the resonant frequency of a 101.6 mm hollow copper sphere relocated between positions A and B (0.40 m separation) while logging thermal, humidity, pressure, magnetic field, and vibration covariates.',
      bx: 315, opacity: 0.24
    },
    breathing: {
      label: 'BREATHING MODE EST.: ~21 kHz (PENDING FEM)',
      title: 'Estimated ~21 kHz Breathing Mode',
      desc: 'First-order thin-shell estimate using E = 117\u2013130 GPa, \u03c1 = 8,960 kg/m\u00b3, \u03bd = 0.34, OD = 101.6 mm, wall = 1.5875 mm. Exact mode frequencies and Q factors await FEM and modal survey at Gate G2.',
      bx: 270, opacity: 0.42
    },
    sham: {
      label: 'SHAM CONTROL: A/A & B/B RELOCATION FLOOR',
      title: 'Blind Sham A/A & B/B Control',
      desc: 'Repeated remove-and-reseat moves at identical locations quantify handling, orientation, and settling variance before locking \u03b4 (SESOI) for confirmatory blocks.',
      bx: 215, opacity: 0.14
    }
  };
  const modeTabs = Array.from(document.querySelectorAll('[data-mode]'));
  const svgLabel = document.getElementById('svgModeLabel');
  const svgSphereB = document.getElementById('svgSphereB');
  const svgLens = document.getElementById('svgLens');
  const modeTitle = document.getElementById('modeTitle');
  const modeDesc = document.getElementById('modeDesc');

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cfg = MODES[tab.getAttribute('data-mode')];
      if (!cfg) return;
      modeTabs.forEach((t) => { t.setAttribute('aria-selected', String(t === tab)); t.tabIndex = t === tab ? 0 : -1; });
      document.getElementById('modePanel').setAttribute('aria-labelledby', tab.id);
      svgLabel.textContent = cfg.label;
      svgSphereB.setAttribute('cx', String(cfg.bx));
      svgLens.setAttribute('cx', String(cfg.bx));
      svgLens.setAttribute('fill-opacity', String(cfg.opacity));
      modeTitle.textContent = cfg.title;
      modeDesc.textContent = cfg.desc;
    });
  });

  document.querySelector('.mode-tabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = modeTabs.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const next = modeTabs[(i + (e.key === 'ArrowRight' ? 1 : modeTabs.length - 1)) % modeTabs.length];
    next.focus(); next.click();
  });

  /* --- 4. Scroll Reveal Observer (Progressive Enhancement) --- */
  let reducedQuery = null;
  try { reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null; } catch (e) { reducedQuery = null; }
  let reduced = reducedQuery ? reducedQuery.matches : false;
  const reveals = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-animate');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.05 });
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.1) {
        el.classList.add('is-visible');
      } else {
        io.observe(el);
      }
    });
  }

  /* --- 5. Client-Side Review Form --- */
  const form = document.getElementById('reviewForm');
  const formErr = document.getElementById('formErr');
  const formPreview = document.getElementById('formPreview');
  const previewText = document.getElementById('previewText');
  const mailtoLink = document.getElementById('mailtoLink');
  const copyBtn = document.getElementById('copyBtn');
  const editBtn = document.getElementById('editBtn');
  const dest = 'contact' + '@' + 'spheredesci.org';
  let lastText = '';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formErr.style.display = 'none';
    const name = document.getElementById('rName').value.trim();
    const email = document.getElementById('rEmail').value.trim();
    const role = document.getElementById('rRole').value.trim();
    const msg = document.getElementById('rMsg').value.trim();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !role || msg.length < 10) {
      formErr.textContent = 'Please complete all fields with a valid email and at least 10 characters in your message.';
      formErr.style.display = 'block';
      return;
    }
    const subject = 'Protocol LOC-1 Review Inquiry — ' + role;
    lastText = ['Subject: ' + subject, 'Name: ' + name, 'Email: ' + email, 'Focus: ' + role, '', msg].join('\n');
    previewText.textContent = lastText;
    mailtoLink.href = 'mailto:' + dest + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lastText);
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      const r = await fetch('/api/forms', { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'review', name, email, role, message: msg, _honey: document.getElementById('rHoney').value }) });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) throw new Error(data.error || 'Submission failed');
      document.getElementById('previewTitle').textContent = 'Inquiry Sent — Thank You';
    } catch (err) {
      document.getElementById('previewTitle').textContent = 'Not Sent — Use Email App Below';
      formErr.textContent = 'Direct sending failed. Your inquiry is formatted below — open it in your email app to send.';
      formErr.style.display = 'block';
    } finally { btn.disabled = false; btn.textContent = 'Send Review Inquiry'; }
    form.style.display = 'none';
    formPreview.style.display = 'block';
  });
  editBtn.addEventListener('click', () => { formPreview.style.display = 'none'; form.style.display = 'grid'; });
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  copyBtn.addEventListener('click', () => {
    if (!lastText) return;
    const done = () => {
      copyBtn.textContent = 'Copied';
      setTimeout(() => { copyBtn.textContent = 'Copy Formatted Text'; }, 2000);
    };
    const fail = () => {
      copyBtn.textContent = 'Select Text Above';
      setTimeout(() => { copyBtn.textContent = 'Copy Formatted Text'; }, 2400);
    };
    let clip = null;
    try { clip = navigator.clipboard; } catch (e) { clip = null; }
    if (clip && typeof clip.writeText === 'function') {
      clip.writeText(lastText).then(done).catch(() => {
        if (legacyCopy(lastText)) done(); else fail();
      });
    } else if (legacyCopy(lastText)) {
      done();
    } else {
      fail();
    }
  });

  /* --- 6. Interactive 3D Fibonacci-Lattice Sphere Background (HiDPI / Zoomed-Out) --- */
  const canvas = document.getElementById('harmonic-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  if (canvas && ctx) {
    let width = 0;
    let height = 0;
    let dpr = 1;
    const totalPoints = 360;
    const points = [];
    let angleX = 0;
    let angleY = 0;
    let animFrameId = null;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();

    for (let i = 0; i < totalPoints; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / totalPoints);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      // Deterministic spark roles to avoid per-frame Math.random() flicker
      const kind = (i % 47 === 0) ? 2 : (i % 23 === 0) ? 1 : 0;
      points.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.cos(phi),
        z: Math.sin(theta) * Math.sin(phi),
        kind: kind,
        phase: i * 0.41
      });
    }

    const edges = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dz = points[i].z - points[j].z;
        if (dx * dx + dy * dy + dz * dz < 0.0625) {
          edges.push([i, j]);
        }
      }
    }

    function lerpThemeColor(t) {
      const c = Math.max(0, Math.min(1, t));
      const s = stops.s;
      const m = stops.m;
      const e = stops.e;
      if (c < 0.5) {
        const k = c * 2;
        return [
          Math.round(s[0] + (m[0] - s[0]) * k),
          Math.round(s[1] + (m[1] - s[1]) * k),
          Math.round(s[2] + (m[2] - s[2]) * k)
        ];
      }
      const k = (c - 0.5) * 2;
      return [
        Math.round(m[0] + (e[0] - m[0]) * k),
        Math.round(m[1] + (e[1] - m[1]) * k),
        Math.round(m[2] + (e[2] - m[2]) * k)
      ];
    }

    function rgbaStr(rgb, a) {
      return 'rgba(' + rgb[0] + ', ' + rgb[1] + ', ' + rgb[2] + ', ' + a + ')';
    }

    function renderFrame() {
      if (width < 1 || height < 1) {
        if (!reduced) animFrameId = window.requestAnimationFrame(renderFrame);
        return;
      }
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      // Zoomed out ~80% (1/1.8x camera scale), balanced for HiDPI visibility
      const clampedRadius = Math.max(115, Math.min(205, Math.min(width, height) * 0.25));

      if (!reduced) {
        angleX += 0.0014;
        angleY += 0.0022;
      }

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const time = Date.now() * 0.001;
      const resonance = reduced ? 1 : (1 + Math.sin(time * 3.2) * 0.025);

      const projected = new Array(points.length);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = 3.2 / (3.2 - z2 * 0.72);
        const depth = (z2 + 1) / 2;
        const alpha = Math.max(0.16, 0.92 - depth * 0.64);

        projected[i] = {
          x: cx + x1 * clampedRadius * scale * resonance,
          y: cy + y2 * clampedRadius * scale * resonance,
          alpha: alpha,
          scale: scale,
          t: (x1 + 1) * 0.5,
          kind: p.kind,
          phase: p.phase
        };
      }

      const lineGrad = ctx.createLinearGradient(cx - clampedRadius, cy, cx + clampedRadius, cy);
      lineGrad.addColorStop(0, rgbaStr(stops.s, 0.34));
      lineGrad.addColorStop(0.5, rgbaStr(stops.m, 0.26));
      lineGrad.addColorStop(1, rgbaStr(stops.e, 0.34));

      ctx.lineWidth = 0.75;
      ctx.strokeStyle = lineGrad;
      ctx.beginPath();
      for (let e = 0; e < edges.length; e++) {
        const p1 = projected[edges[e][0]];
        const p2 = projected[edges[e][1]];
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
      }
      ctx.stroke();

      ctx.shadowBlur = 0;
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const rgb = lerpThemeColor(p.t);
        const pulse = reduced ? 0.5 : (0.5 + 0.5 * Math.sin(time * 2.1 + p.phase));

        if (p.kind === 2) {
          ctx.fillStyle = 'rgba(239, 180, 147, ' + Math.min(1, p.alpha * (0.7 + 0.3 * pulse)) + ')';
          ctx.beginPath();
          ctx.arc(p.x, p.y, (1.5 + 0.45 * pulse) * p.scale, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 1) {
          ctx.fillStyle = rgbaStr(rgb, Math.min(1, p.alpha * (0.7 + 0.3 * pulse)));
          ctx.beginPath();
          ctx.arc(p.x, p.y, (1.45 + 0.4 * pulse) * p.scale, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = rgbaStr(rgb, p.alpha * 0.85);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.05 * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced) {
        animFrameId = window.requestAnimationFrame(renderFrame);
      }
    }

    if (reducedQuery && typeof reducedQuery.addEventListener === 'function') {
      reducedQuery.addEventListener('change', (ev) => {
        reduced = ev.matches;
        if (reduced && animFrameId) {
          window.cancelAnimationFrame(animFrameId);
          animFrameId = null;
          renderFrame();
        } else if (!reduced && !animFrameId) {
          renderFrame();
        }
      });
    }

    renderFrame();
  }
})();
