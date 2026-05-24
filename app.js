/* =========================================================
   Superlinear™  ·  Eaden McKee
   Applied AI studio — single page experience
   ========================================================= */

(() => {
  const $  = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  /* ===== Loader ===== */
  const loader = $('#loader');
  const pctEl  = $('#load-pct');
  let pct = 0;
  const lt = setInterval(() => {
    pct = Math.min(100, pct + Math.random() * 20 + 8);
    pctEl.textContent = String(Math.floor(pct)).padStart(3, '0');
    if (pct >= 100) {
      clearInterval(lt);
      setTimeout(() => loader.classList.add('gone'), 140);
      setTimeout(() => loader.remove(), 800);
    }
  }, 35);

  /* ===== Custom cursor ===== */
  const dot  = $('.cursor-dot');
  const ring = $('.cursor-ring');
  let mx = innerWidth/2, my = innerHeight/2;
  let rx = mx, ry = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  (function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    dot.style.transform  = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
    ring.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
    requestAnimationFrame(loop);
  })();
  function setHover(on) { ring.classList.toggle('hover', on); }
  function setMail(on) {
    ring.classList.toggle('mail', on);
    dot.classList.toggle('hide-for-mail', on);
  }
  // Generic hover for links/buttons
  document.addEventListener('pointerover', e => {
    const mail = e.target.closest('a[href^="mailto:"], .mailto-mega');
    const hover = e.target.closest('a, button, .cap, .aud, .char, [data-cursor="hover"]');
    if (mail) { setMail(true); setHover(false); }
    else if (hover) { setHover(true); setMail(false); }
  });
  document.addEventListener('pointerout', e => {
    const mail = e.target.closest('a[href^="mailto:"], .mailto-mega');
    const hover = e.target.closest('a, button, .cap, .aud, .char, [data-cursor="hover"]');
    if (mail) setMail(false);
    if (hover) setHover(false);
  });

  /* ===== Background canvas (starfield + flow particles) ===== */
  const bg = $('#bg');
  const bctx = bg.getContext('2d');
  const fg = $('#fg-fx');
  const fctx = fg.getContext('2d');

  function sizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [bg, fg].forEach(c => {
      c.width  = innerWidth  * dpr;
      c.height = innerHeight * dpr;
      c.style.width = innerWidth + 'px';
      c.style.height = innerHeight + 'px';
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }
  sizeCanvases();
  addEventListener('resize', sizeCanvases);

  // Stars
  let starWarp = 1;
  const cylLens = document.querySelector('.cyl-wrap');
  const STAR_COUNT = 240;
  const stars = Array.from({length: STAR_COUNT}, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    z: Math.random() * 1 + 0.2,
    r: Math.random() * 1.4 + 0.2,
    tw: Math.random() * Math.PI * 2,
    vx: 0, vy: 0,
  }));

  // Flow particles (drift + curl noise-ish)
  const PARTICLE_COUNT = 90;
  const parts = Array.from({length: PARTICLE_COUNT}, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    life: Math.random() * 400 + 200,
    age: Math.random() * 400,
    hue: Math.random() < 0.5 ? 220 : 320,
  }));

  let t = 0;
  function tick() {
    t++;
    // Stars (with optional warp streak during hero intro, plus
    // a localised gravitational-lens warp around the carousel)
    bctx.clearRect(0, 0, innerWidth, innerHeight);
    const wcx = innerWidth/2, wcy = innerHeight/2;

    // Find carousel lens center (cached each frame so it follows scroll/resize)
    let lensX = 0, lensY = 0, lensR = 0, lensActive = false;
    if (cylLens) {
      const lr = cylLens.getBoundingClientRect();
      // only activate when the lens element overlaps the viewport
      if (lr.bottom > -200 && lr.top < innerHeight + 200) {
        lensX = lr.left + lr.width / 2;
        lensY = lr.top  + lr.height / 2;
        lensR = Math.min(lr.width, lr.height) * 0.85;
        lensActive = true;
      }
    }

    for (const s of stars) {
      s.tw += 0.02 * s.z;
      const a = 0.25 + Math.sin(s.tw) * 0.25 + s.z * 0.25;

      if (starWarp > 1.5) {
        // streak outward from center (hero zoom)
        const dx = s.x - wcx, dy = s.y - wcy;
        const d = Math.hypot(dx, dy) || 1;
        const ux = dx / d, uy = dy / d;
        const speed = starWarp * 2.4 * s.z;
        const len = starWarp * 14 * s.z;
        const x2 = s.x - ux * len;
        const y2 = s.y - uy * len;
        const grd = bctx.createLinearGradient(s.x, s.y, x2, y2);
        grd.addColorStop(0, `rgba(220, 230, 255, ${0.9})`);
        grd.addColorStop(1, `rgba(220, 230, 255, 0)`);
        bctx.strokeStyle = grd;
        bctx.lineWidth = 1.2 * s.z;
        bctx.beginPath();
        bctx.moveTo(s.x, s.y); bctx.lineTo(x2, y2);
        bctx.stroke();
        s.x += ux * speed;
        s.y += uy * speed;
      } else {
        // Compute lensed drawing position WITHOUT mutating the star's true coords.
        let dx = 0, dy = 0;
        let drawX = s.x, drawY = s.y;
        let lensed = 0;

        if (lensActive) {
          const lx = s.x - lensX, ly = s.y - lensY;
          const ld = Math.hypot(lx, ly);
          if (ld > 0.5 && ld < lensR * 1.6) {
            // Strong inside lensR, falls off outside.
            const t = Math.max(0, 1 - Math.abs(ld - lensR * 0.55) / (lensR * 0.9));
            // bend angle peaks at ~the Einstein radius, tapers to 0 at center & far edge
            const bend = t * t * 0.9;
            const ang = Math.atan2(ly, lx);
            // perpendicular shear for the bending look
            const px = -Math.sin(ang), py = Math.cos(ang);
            // radial pull inward (gravitational lensing draws stars toward center)
            const inward = t * 18;
            // sheared arc + slight inward pull
            drawX = s.x + px * bend * 26 - (lx / ld) * inward;
            drawY = s.y + py * bend * 26 - (ly / ld) * inward;
            lensed = bend;
          }
        }

        // brighter & longer streak when lensed -- "light wraps around"
        if (lensed > 0.15) {
          const ang2 = Math.atan2(drawY - s.y, drawX - s.x);
          const tailLen = lensed * 28 * s.z;
          const tx = drawX - Math.cos(ang2) * tailLen;
          const ty = drawY - Math.sin(ang2) * tailLen;
          const grd = bctx.createLinearGradient(drawX, drawY, tx, ty);
          grd.addColorStop(0, `rgba(220, 230, 255, ${a + lensed * 0.4})`);
          grd.addColorStop(1, `rgba(160, 200, 255, 0)`);
          bctx.strokeStyle = grd;
          bctx.lineWidth = (s.r * s.z) * 1.4;
          bctx.beginPath();
          bctx.moveTo(drawX, drawY); bctx.lineTo(tx, ty);
          bctx.stroke();
        } else {
          bctx.fillStyle = `rgba(220, 230, 255, ${a})`;
          bctx.beginPath();
          bctx.arc(drawX, drawY, s.r * s.z, 0, Math.PI * 2);
          bctx.fill();
        }

        // true position keeps drifting normally
        s.x += ((mx - innerWidth/2) * 0.00008 * s.z);
        s.y += ((my - innerHeight/2) * 0.00008 * s.z);
      }
      // wrap
      if (s.x < -40) s.x = innerWidth + 20;
      if (s.x > innerWidth + 40) s.x = -20;
      if (s.y < -40) s.y = innerHeight + 20;
      if (s.y > innerHeight + 40) s.y = -20;
    }

    // Subtle Einstein ring suggestion behind the carousel
    if (lensActive) {
      const ringGrd = bctx.createRadialGradient(lensX, lensY, lensR * 0.45, lensX, lensY, lensR * 0.95);
      ringGrd.addColorStop(0, 'rgba(160, 220, 255, 0)');
      ringGrd.addColorStop(0.55, 'rgba(160, 220, 255, 0.06)');
      ringGrd.addColorStop(1, 'rgba(160, 220, 255, 0)');
      bctx.fillStyle = ringGrd;
      bctx.beginPath();
      bctx.arc(lensX, lensY, lensR * 0.95, 0, Math.PI * 2);
      bctx.fill();
      // hollow dark core ("lensed body")
      const coreGrd = bctx.createRadialGradient(lensX, lensY, 0, lensX, lensY, lensR * 0.45);
      coreGrd.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
      coreGrd.addColorStop(1, 'rgba(0, 0, 0, 0)');
      bctx.fillStyle = coreGrd;
      bctx.beginPath();
      bctx.arc(lensX, lensY, lensR * 0.45, 0, Math.PI * 2);
      bctx.fill();
    }

    // Flow particles -- pseudo curl noise
    fctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parts) {
      const n = (
        Math.sin(p.x * 0.003 + t * 0.002) +
        Math.cos(p.y * 0.0025 - t * 0.0015)
      );
      const ang = n * Math.PI;
      p.vx += Math.cos(ang) * 0.04;
      p.vy += Math.sin(ang) * 0.04;
      // attract gently toward cursor
      const dx = mx - p.x, dy = my - p.y;
      const d = Math.hypot(dx, dy);
      if (d < 220) {
        p.vx += (dx / d) * 0.08;
        p.vy += (dy / d) * 0.08;
      }
      // damping
      p.vx *= 0.94; p.vy *= 0.94;
      p.x += p.vx; p.y += p.vy;
      p.age++;
      if (p.age > p.life || p.x < -20 || p.x > innerWidth + 20 || p.y < -20 || p.y > innerHeight + 20) {
        p.x = Math.random() * innerWidth; p.y = Math.random() * innerHeight;
        p.vx = 0; p.vy = 0; p.age = 0;
      }
      // draw streak
      const speed = Math.hypot(p.vx, p.vy);
      const len = Math.min(40, speed * 16);
      const ang2 = Math.atan2(p.vy, p.vx);
      const x2 = p.x - Math.cos(ang2) * len;
      const y2 = p.y - Math.sin(ang2) * len;
      const grd = fctx.createLinearGradient(p.x, p.y, x2, y2);
      const baseColor = p.hue === 220 ? '160, 220, 255'
                       : p.hue === 320 ? '220, 140, 255'
                       : '255, 200, 130';
      grd.addColorStop(0, `rgba(${baseColor}, ${0.7})`);
      grd.addColorStop(1, `rgba(${baseColor}, 0)`);
      fctx.strokeStyle = grd;
      fctx.lineWidth = 1.2;
      fctx.beginPath();
      fctx.moveTo(p.x, p.y); fctx.lineTo(x2, y2);
      fctx.stroke();
    }

    requestAnimationFrame(tick);
  }
  tick();

  /* ===== Logo 3D tilt + orbiting dots ===== */
  const logo3d = $('.logo-3d');
  const orbits = $$('.logo-orbit');
  const wrap = $('.logo-wrap');
  let logoT = 0;

  function logoLoop() {
    logoT += 0.016;
    // While the CSS hero-zoom animation owns the transform, don't overwrite it.
    if (!wrap.classList.contains('intro')) {
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (mx - cx) / rect.width;
      const dy = (my - cy) / rect.height;
      const rx2 = Math.max(-30, Math.min(30, -dy * 28));
      const ry2 = Math.max(-30, Math.min(30,  dx * 28));
      logo3d.style.transform = `rotateX(${rx2}deg) rotateY(${ry2}deg) rotateZ(${Math.sin(logoT*0.3)*2}deg)`;
    }

    // orbiting dots
    orbits.forEach((o, i) => {
      const r = 180 + i * 14;
      const speed = i === 0 ? 0.6 : -0.9;
      const ang = logoT * speed + i * 2.1;
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r * 0.6;
      const z = Math.sin(ang) * 40;
      o.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
    });
    requestAnimationFrame(logoLoop);
  }
  logoLoop();

  /* ===== Unified shockwave (intro + click) =====
     - Logo flashes rainbow via .lit, then returns to white.
     - .shock animates the rings + beams + logo pulse.
     - Whole page does a brief camera-shake.
     - Particles burst from the logo centre. */
  function triggerShockwave(opts = {}) {
    const rect = wrap.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;

    wrap.classList.add('lit', 'shock');

    // optional fullscreen flash, only on click (not intro)
    if (opts.flashAt) {
      const flash = document.createElement('div');
      flash.className = 'shock-flash';
      flash.style.setProperty('--sx', opts.flashAt.x + 'px');
      flash.style.setProperty('--sy', opts.flashAt.y + 'px');
      document.body.appendChild(flash);
      requestAnimationFrame(() => flash.classList.add('go'));
      setTimeout(() => flash.remove(), 1300);
    }

    // particle explosion
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const ang = (i / parts.length) * Math.PI * 2 + Math.random() * 0.6;
      p.x = cx; p.y = cy;
      const speed = 5 + Math.random() * 10;
      p.vx = Math.cos(ang) * speed;
      p.vy = Math.sin(ang) * speed;
      p.age = 0;
      p.hue = i % 3 === 0 ? 30 : (i % 3 === 1 ? 220 : 320);
    }

    // page-wide camera shake
    document.body.animate(
      [
        { transform: 'translate(0,0)' },
        { transform: 'translate(-5px, 2px)' },
        { transform: 'translate(4px, -4px)' },
        { transform: 'translate(-3px, 1px)' },
        { transform: 'translate(2px, -1px)' },
        { transform: 'translate(0,0)' },
      ],
      { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }
    );

    setTimeout(() => wrap.classList.remove('shock'), 1500);
    // logo rainbow drains back to white after the rings finish
    setTimeout(() => wrap.classList.remove('lit'), 1900);
  }

  // Click logo -> shockwave (debounced)
  let shockBusy = false;
  wrap.addEventListener('click', e => {
    if (shockBusy) return;
    shockBusy = true;
    triggerShockwave({ flashAt: { x: e.clientX, y: e.clientY } });
    setTimeout(() => { shockBusy = false; }, 1900);
  });

  /* ===== Wordmark: build per-char with .glyph + .beam structure ===== */
  $$('.wordmark').forEach(w => {
    const text = w.getAttribute('data-text');
    w.innerHTML = '';
    const frag = document.createDocumentFragment();
    [...text].forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'char';
      s.style.setProperty('--ci', i);
      const beam = document.createElement('span');
      beam.className = 'beam';
      beam.setAttribute('aria-hidden', 'true');
      const glyph = document.createElement('span');
      glyph.className = 'glyph';
      glyph.textContent = c === ' ' ? '\u00A0' : c;
      s.appendChild(beam);
      s.appendChild(glyph);
      frag.appendChild(s);
    });
    const tm = document.createElement('span');
    tm.className = 'tm';
    tm.textContent = '\u2122';
    frag.appendChild(tm);
    w.appendChild(frag);
  });

  /* ===== Hero intro choreography =====
     Loader is on screen until ~1.5s. We schedule from `loader.gone`.
     - Logo CSS @keyframes hero-zoom runs 2.6s (auto).
     - At t=2.3s into zoom: shockwave + particle burst.
     - At t=2.7s: wordmark beams in (per-char rainbow → settle white).
     - At t=3.6s: tagline fades in.
     - At t=4.2s: subhead fades in.
     - At t=4.6s: readouts strip + .beamed (TM) appears.
     - At t=4.9s: intro class lifts off the logo. */
  const wordmark = $('.wordmark');
  const tagline  = $('.tagline');
  const subhead  = $('.subhead');
  const readouts = $('.readouts');

  function startIntro() {
    document.body.classList.add('warp');
    setTimeout(() => document.body.classList.remove('warp'), 2100);

    starWarp = 6;
    setTimeout(() => { starWarp = 1; }, 1900);

    // shockwave at landing (~1.7s into the 2.0s zoom)
    setTimeout(() => { triggerShockwave(); }, 1700);

    // wordmark beams in
    setTimeout(() => {
      if (wordmark) {
        wordmark.classList.add('show');
        wordmark.classList.add('beaming');
      }
    }, 2050);

    setTimeout(() => { if (wordmark) wordmark.classList.add('beamed'); }, 3500);
    setTimeout(() => tagline  && tagline.classList.add('show'),  2900);
    setTimeout(() => subhead  && subhead.classList.add('show'),  3300);
    setTimeout(() => readouts && readouts.classList.add('show'), 3700);
    setTimeout(() => wrap.classList.remove('intro'), 4000);
  }

  function waitForLoaderAndStart() {
    if (loader && document.body.contains(loader) && !loader.classList.contains('gone')) {
      setTimeout(waitForLoaderAndStart, 120);
    } else {
      startIntro();
    }
  }
  waitForLoaderAndStart();

  /* ===== Scramble text ===== */
  const CHARS = '!<>-_\\/[]{}—=+*^?#________';
  function scramble(el, finalText, dur = 800) {
    let frame = 0;
    const start = performance.now();
    const queue = [...finalText].map(c => ({
      from: el.textContent[Math.floor(Math.random() * el.textContent.length)] || ' ',
      to: c,
      start: Math.random() * dur * 0.3,
      end: dur * 0.3 + Math.random() * dur * 0.7,
    }));
    function step(now) {
      const elapsed = now - start;
      let out = '';
      let done = 0;
      for (const q of queue) {
        if (elapsed >= q.end) { out += q.to; done++; }
        else if (elapsed < q.start) { out += q.from; }
        else { out += CHARS[Math.floor(Math.random() * CHARS.length)]; }
      }
      el.textContent = out;
      if (done < queue.length) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* Mark JS-enabled so CSS can opt in to the reveal animation. */
  document.documentElement.classList.add('has-js');

  /* ===== Stagger reveal delays per group =====
     Pure CSS animation — content is visible by default; never stuck. */
  $$('.reveal').forEach((el, i) => {
    const section = el.closest('section');
    const idx = section ? $$('.reveal', section).indexOf(el) : i;
    el.style.setProperty('--rd', (Math.max(0, idx) * 80) + 'ms');
  });

  /* ===== Capabilities: 3D cylinder carousel ===== */
  const cyl = $('#cyl');
  if (cyl) {
    const caps = $$('.cap', cyl);
    const dots = $$('#cyl-dots button');
    const idxEl = $('#cyl-idx');
    const labelEl = $('#cyl-label');
    const labels = ['LLM SYSTEMS', 'AI STRATEGY', 'PROTO → PROD', 'RETRIEVAL', 'EVAL FRAMEWORKS', 'SECOND OPINIONS'];
    const N = caps.length;
    let cur = 0;

    function render() {
      // rotate cylinder so card `cur` faces front. Cards are arranged with
      // i increasing clockwise (i=1 on the right, i=N-1 on the left).
      cyl.style.transform = `rotateY(${-cur * 60}deg)`;
      caps.forEach((c, i) => {
        let d = ((i - cur) % N + N) % N;
        if (d > N/2) d -= N;
        c.classList.toggle('active', d === 0);
        c.classList.toggle('neighbor', Math.abs(d) === 1);
      });
      dots.forEach((b, i) => b.classList.toggle('on', i === cur));
      if (idxEl) idxEl.textContent = String(cur + 1).padStart(2, '0');
      if (labelEl) labelEl.textContent = labels[cur] || '';
    }

    function go(n) { cur = ((n % N) + N) % N; render(); resetAuto(); }

    $('#cyl-prev').addEventListener('click', () => go(cur - 1));
    $('#cyl-next').addEventListener('click', () => go(cur + 1));
    dots.forEach(b => b.addEventListener('click', () => go(+b.dataset.i)));

    // Click a side card -> bring it to front
    caps.forEach((c, i) => {
      c.addEventListener('click', () => { if (i !== cur) go(i); });
    });

    // Drag horizontally to spin
    let dragX = null, dragStart = 0;
    cyl.parentElement.addEventListener('pointerdown', e => {
      dragX = e.clientX; dragStart = cur;
    });
    addEventListener('pointermove', e => {
      if (dragX == null) return;
      const delta = (e.clientX - dragX) / 80;
      if (Math.abs(delta) > 1) {
        cur = ((dragStart - Math.round(delta)) % N + N) % N;
        render();
        dragX = e.clientX; dragStart = cur;
      }
    });
    addEventListener('pointerup', () => { dragX = null; resetAuto(); });

    // Keyboard
    addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  go(cur - 1);
      if (e.key === 'ArrowRight') go(cur + 1);
    });

    // Auto-advance
    let autoTimer;
    function resetAuto() {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(() => { cur = (cur + 1) % N; render(); resetAuto(); }, 6000);
    }
    render();
    resetAuto();
    cyl.parentElement.addEventListener('pointerenter', () => clearTimeout(autoTimer));
    cyl.parentElement.addEventListener('pointerleave', resetAuto);
  }

  /* ===== vCard download =====
     Generates a vCard 3.0 (.vcf) Blob and triggers a download.
     - iOS/iPadOS: tapping the .vcf offers "Add to Contacts" via the browser.
     - macOS: opens Contacts.app with an "Add" prompt.
     - Windows: opens "People" or imports into Outlook.
     - Android: opens "Contacts" with an "Add" prompt. */
  const vbtn = $('#vcard-btn');
  if (vbtn) {
    const vcardText = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:McKee;Eaden;;;',
      'FN:Eaden McKee',
      'ORG:Superlinear',
      'TITLE:Founder · Applied AI',
      'EMAIL;type=INTERNET;type=WORK;type=pref:eaden@superlinear.nz',
      'URL:https://www.superlinear.nz',
      'ADR;type=WORK:;;;Auckland;;;New Zealand',
      'item1.X-ABLabel:Location',
      'item1.NOTE:Auckland, New Zealand',
      'NOTE:Location: Auckland, New Zealand. Applied AI specialist · Available for a conversation, not for contracts.',
      'REV:' + new Date().toISOString().split('.')[0] + 'Z',
      'END:VCARD',
      ''
    ].join('\r\n');

    vbtn.addEventListener('click', () => {
      const blob = new Blob([vcardText], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'eaden-mckee.vcf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      // visual ack: flip the card
      vbtn.classList.add('flipped');
      setTimeout(() => vbtn.classList.remove('flipped'), 1800);
    });
  }

  /* ===== Scroll progress bar (with per-section color) ===== */
  const progressBar = $('.scroll-progress span');
  const progressRoot = $('.scroll-progress');
  if (progressBar) {
    function updateProgress() {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const p = Math.min(1, Math.max(0, scrollY / max));
      progressBar.style.width = (p * 100) + '%';
    }
    addEventListener('scroll', updateProgress, { passive: true });
    addEventListener('resize', updateProgress);
    updateProgress();

    // Per-section color: whichever section dominates the upper half of the
    // viewport drives the progress bar's hue.
    const sectionColors = {
      hero:         { bar: '#f0f0f5',                  glow: 'rgba(240,240,245,0.45)' },
      operator:     { bar: 'oklch(0.85 0.16 220)',     glow: 'rgba(120,200,255,0.55)' },
      capabilities: { bar: 'oklch(0.78 0.22 320)',     glow: 'rgba(220,130,255,0.55)' },
      audience:     { bar: 'oklch(0.82 0.18 145)',     glow: 'rgba(120,230,170,0.55)' },
      availability: { bar: 'oklch(0.88 0.16 85)',      glow: 'rgba(255,200,130,0.55)' },
      contact:      { bar: 'linear-gradient(90deg, oklch(0.88 0.18 60), oklch(0.85 0.16 220), oklch(0.78 0.22 320))', glow: 'rgba(220,180,255,0.55)' },
    };
    const sections = ['hero','operator','capabilities','audience','availability','contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    function pickDominantSection() {
      // section whose midpoint is closest to viewport's 40% line
      const target = innerHeight * 0.4;
      let best = sections[0], bestDist = Infinity;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) continue;
        const mid = (Math.max(0, r.top) + Math.min(innerHeight, r.bottom)) / 2;
        const dist = Math.abs(mid - target);
        if (dist < bestDist) { bestDist = dist; best = s; }
      }
      return best;
    }
    let curSection = null;
    function applySectionColor() {
      const s = pickDominantSection();
      if (!s || s.id === curSection) return;
      curSection = s.id;
      const c = sectionColors[s.id];
      if (!c) return;
      progressBar.style.background = c.bar;
      progressBar.style.boxShadow = `0 0 12px ${c.glow}`;
    }
    addEventListener('scroll', applySectionColor, { passive: true });
    addEventListener('resize', applySectionColor);
    applySectionColor();
  }

  /* ===== ID card signal meter ===== */
  const idc = $('#id-canvas');
  if (idc) {
    const ictx = idc.getContext('2d');
    let iw, ih, idpr;
    function sizeId() {
      idpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = idc.parentElement.getBoundingClientRect();
      iw = r.width; ih = r.height;
      idc.width  = iw  * idpr;
      idc.height = ih * idpr;
      ictx.setTransform(idpr, 0, 0, idpr, 0, 0);
    }
    sizeId();
    addEventListener('resize', sizeId);

    // bars + scrolling waveform
    const BARS = 18;
    const phases = Array.from({length: BARS}, () => Math.random() * Math.PI * 2);
    const wave = new Array(120).fill(0);
    let iT = 0;
    function idTick() {
      iT += 0.05;
      ictx.clearRect(0, 0, iw, ih);

      // bars
      const padX = 14, padY = 18;
      const barW = (iw - padX*2) / BARS - 2;
      for (let i = 0; i < BARS; i++) {
        const ph = phases[i] + iT * (0.6 + (i % 5) * 0.07);
        const v = (Math.sin(ph) * 0.5 + 0.5) * 0.7 + 0.2;
        const h = (ih - padY*2 - 16) * v;
        const x = padX + i * (barW + 2);
        const y = ih - padY - h;
        const grd = ictx.createLinearGradient(0, y, 0, y + h);
        grd.addColorStop(0, 'rgba(180, 240, 255, 0.9)');
        grd.addColorStop(1, 'rgba(220, 130, 255, 0.5)');
        ictx.fillStyle = grd;
        ictx.fillRect(x, y, barW, h);
        // reflection
        ictx.fillStyle = 'rgba(160, 220, 255, 0.06)';
        ictx.fillRect(x, y + h + 2, barW, 4);
      }

      // baseline + scanline
      ictx.strokeStyle = 'rgba(160, 220, 255, 0.25)';
      ictx.lineWidth = 1;
      ictx.beginPath();
      ictx.moveTo(padX, ih - padY);
      ictx.lineTo(iw - padX, ih - padY);
      ictx.stroke();

      requestAnimationFrame(idTick);
    }
    idTick();
  }

  /* ===== Mailto: vertical light-beam reveal ===== */
  const mega = $('.mailto-mega');
  if (mega) {
    const txt = mega.getAttribute('data-text');
    const frag = document.createDocumentFragment();
    [...txt].forEach(c => {
      const s = document.createElement('span');
      s.className = 'char';
      if (c === '@') s.classList.add('at');
      const beam = document.createElement('span');
      beam.className = 'beam';
      beam.setAttribute('aria-hidden', 'true');
      const glyph = document.createElement('span');
      glyph.className = 'glyph';
      glyph.textContent = c;
      s.appendChild(beam);
      s.appendChild(glyph);
      frag.appendChild(s);
    });
    mega.innerHTML = ''; mega.appendChild(frag);

    const chars = $$('.char', mega);

    // proximity-based lighting -- nearer chars light first ("beam in")
    addEventListener('pointermove', e => {
      const mr = mega.getBoundingClientRect();
      const within = e.clientY > mr.top - 240 && e.clientY < mr.bottom + 240
                   && e.clientX > mr.left - 240 && e.clientX < mr.right + 240;
      chars.forEach(ch => {
        if (!within) { ch.classList.remove('lit'); return; }
        const r = ch.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width/2);
        const dy = e.clientY - (r.top + r.height/2);
        const d = Math.hypot(dx, dy);
        ch.classList.toggle('lit', d < 220);
      });
    });

    // pointerleave on the mega -> clear
    mega.addEventListener('pointerleave', () => {
      chars.forEach(ch => ch.classList.remove('lit'));
    });

    // wholesale "beam in" cascade on hover-enter
    mega.addEventListener('pointerenter', () => {
      chars.forEach((ch, i) => {
        ch.style.transitionDelay = (i * 22) + 'ms';
        setTimeout(() => { ch.style.transitionDelay = ''; }, 800 + i * 22);
      });
    });
  }

  /* ===== Clock ===== */
  const clockEl = $('#nz-clock');
  const utcEl   = $('#utc-clock');
  const tz = 'Pacific/Auckland';
  function fmt(tzn) {
    return new Intl.DateTimeFormat('en-NZ', {
      timeZone: tzn, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(new Date());
  }
  function updateClock() {
    if (clockEl) clockEl.textContent = fmt(tz) + ' NZST';
    if (utcEl)   utcEl.textContent   = fmt('UTC') + ' UTC';
  }
  updateClock(); setInterval(updateClock, 1000);

  /* ===== Status rotator ===== */
  const statusList = [
    'AVAILABLE FOR A CHAT',
    'BUILDING WITH LLMS',
    'READING ARXIV',
    'NOT TAKING CONTRACTS',
    'OPEN TO POINTING PEOPLE PLACES',
  ];
  let si = 0;
  const statusEl = $('#status-text');
  setInterval(() => {
    si = (si + 1) % statusList.length;
    if (statusEl) scramble(statusEl, statusList[si], 700);
  }, 3500);

  /* ===== Konami-ish: pressing L cycles logo color ===== */
  const logoSvg = $('#logo-svg');
  const palette = ['#f0f0f5', 'oklch(0.85 0.16 220)', 'oklch(0.72 0.22 320)', 'oklch(0.88 0.16 85)'];
  let pi = 0;
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 'l') {
      pi = (pi + 1) % palette.length;
      $$('path', logoSvg).forEach(p => p.style.fill = palette[pi]);
    }
  });

  /* ===== Tilt on audience cards (subtle) ===== */
  $$('.aud').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const cx = e.clientX - r.left, cy = e.clientY - r.top;
      const rx = ((cy / r.height) - 0.5) * -4;
      const ry = ((cx / r.width) - 0.5) * 4;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

})();
