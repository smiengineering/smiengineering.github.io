(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* preloader */
  const done = () => document.body.classList.add('loaded');
  if (document.readyState === 'complete') setTimeout(done, 300);
  else addEventListener('load', () => setTimeout(done, 250));
  setTimeout(done, 2200); // never block longer than this

  $('#yr').textContent = new Date().getFullYear();

  /* ---------- data ---------- */
  const projects = [
    { id: 'aku', cat: 'health', img: 'proj-aku', title: 'Aga Khan University Hospital', city: 'Karachi', status: 'Multiple buildings', live: false,
      desc: 'We have completed a number of projects on the AKUH campus, including high-rise building works in the Khimji Building, the Laboratory Building, the ACB II Building and the UC Building.',
      meta: { Client: 'Seasonmaster', Consultants: 'Y.H. Consultants · FND Consulting Engineers · SMC Consulting Engineers', Scope: 'Ventilation and air conditioning, internal and external plumbing, fire suppression' } },
    { id: 'indus', cat: 'health', img: 'proj-indus', title: 'Indus Hospital, Korangi Campus', city: 'Karachi', status: 'Ongoing', live: true,
      desc: 'Indus Hospital opened in 2007 as a 150-bed hospital in Korangi and now has 1,398 beds. SMI Engineering is delivering the complete MEP works.',
      meta: { Client: 'Seasonmaster', Consultant: 'Y.H. Associates', Scope: 'Complete MEP works', Status: 'Ongoing' } },
    { id: 'siut', cat: 'health', img: 'proj-siut', title: 'SIUT Hospital', city: 'Karachi', status: 'Completed June 2025', live: false,
      desc: 'The Sindh Institute of Urology & Transplantation is a leading dialysis and kidney transplant centre in Pakistan.',
      meta: { Client: 'Seasonmaster', Consultant: 'Y.H. Associates', Scope: 'Air conditioning, ventilation and fire fighting systems', Completion: 'June 2025' } },
    { id: 'getz', cat: 'pharma', img: 'proj-getz', title: 'Getz Pharma', city: 'Karachi', status: 'Completed 2023', live: false,
      desc: 'Getz Pharma (Pvt) Limited is the largest branded generic pharmaceutical company in Pakistan and operates worldwide.',
      meta: { Client: 'Seasonmaster', Consultant: 'FND Consulting Engineers', Scope: 'Ventilation, air conditioning, plumbing and fire fighting', Completion: '2023' } },
    { id: 'sami', cat: 'pharma', img: 'proj-sami', title: 'Sami Pharma', city: 'Karachi', status: 'Ongoing', live: true,
      desc: 'Sami Pharma is the second-largest pharmaceutical company in Pakistan, with more than forty years of manufacturing and over 100 distributors nationwide.',
      meta: { Client: 'Seasonmaster', Consultant: 'A. Saadat Co. Consulting Engineers', Scope: 'Ventilation, air conditioning, plumbing and fire fighting', Status: 'Ongoing' } },
    { id: 'dolmen', cat: 'commercial', img: 'proj-dolmen', title: 'Dolmen City Mall', city: 'Clifton, Karachi', status: 'Completed 2011', live: false,
      desc: 'Dolmen City is a mixed-use development with an executive tower, Harbour Front, a shopping mall and three further towers. SMI Engineering was awarded the HVAC works for the ground and second floors of the shopping centre.',
      meta: { Client: 'Seasonmaster', Consultant: 'FND Consulting Engineers', Scope: 'Ventilation, air conditioning, plumbing and fire fighting', Completion: '2011' } }
  ];
  const clients = [['aku','The Aga Khan University Hospital'],['indus','Indus Hospital & Health Network'],['siut','SIUT Pakistan'],['healthtek','Healthtek'],['getz','Getz Healthcare'],['pg','P&G'],['tata','Tata Pakistan'],['nishat','Nishat Group'],['kia','KIA'],['hyundai','Hyundai'],['dawn','Dawn Bread'],['ebm','EBM'],['hascol','Hascol'],['dg-cement','DG Cement'],['junaid-jamshed','Junaid Jamshed'],['dolmen','Dolmen'],['emporium','Emporium Mall'],['goldcrest','Goldcrest Mall'],['carrefour','Carrefour'],['imtiaz','Imtiaz'],['emaar','Emaar'],['penta-square','Penta Square'],['sindbads','Sindbad\'s'],['hbl','HBL'],['faysal-bank','Faysal Bank'],['first-microfinance','The First MicroFinance Bank']];

  /* ---------- render projects ---------- */
  const grid = $('#projectGrid');
  grid.innerHTML = projects.map((p, i) => `
    <button class="proj reveal" style="--d:${(i % 3) * .08}s" data-cat="${p.cat}" data-id="${p.id}" aria-label="View details: ${p.title}">
      <img src="assets/img/${p.img}.webp" alt="${p.title}, ${p.city}" loading="lazy">
      <span class="proj-status ${p.live ? 'on' : ''}"><i></i>${p.status}</span>
      <span class="proj-info"><h3>${p.title}</h3><p>${p.city} · ${p.meta.Scope}</p>
      <span class="more">View project <svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></span>
    </button>`).join('');

  $('#logoWall').innerHTML = clients.map(([f, n], i) =>
    `<div class="reveal" style="--d:${(i % 6) * .05}s"><img src="assets/clients/${f}.webp" alt="${n}" title="${n}" loading="lazy"></div>`).join('');

  /* filters */
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => x.classList.toggle('active', x === b));
    const f = b.dataset.filter;
    $$('.proj').forEach(p => {
      const show = f === 'all' || p.dataset.cat === f;
      p.classList.toggle('hide', !show);
      if (show) { p.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('in'))); }
    });
  }));

  /* modal */
  const modal = $('#modal');
  let lastFocus;
  const catName = { health: 'Healthcare', pharma: 'Pharma & Industrial', commercial: 'Commercial & Mixed-use' };
  const openModal = id => {
    const p = projects.find(x => x.id === id); if (!p) return;
    lastFocus = document.activeElement;
    $('#mImg').src = `assets/img/${p.img}.webp`; $('#mImg').alt = p.title;
    $('#mSector').textContent = catName[p.cat];
    $('#mTitle').textContent = `${p.title}, ${p.city}`;
    $('#mDesc').textContent = p.desc;
    $('#mMeta').innerHTML = Object.entries(p.meta).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    modal.hidden = false; document.body.style.overflow = 'hidden';
    $('.modal-x', modal).focus();
  };
  const closeModal = () => { modal.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  grid.addEventListener('click', e => { const c = e.target.closest('.proj'); if (c) openModal(c.dataset.id); });
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* marquee: duplicate for seamless loop */
  const track = $('.marquee-track');
  track.innerHTML += track.innerHTML;
  $$('img', track).slice(track.children.length / 2).forEach(i => i.setAttribute('aria-hidden', 'true'));

  /* ---------- reveal + counters ---------- */
  const countUp = el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', start = end > 1000 && end < 2100 ? end - 40 : 0;
    if (reduce) { el.textContent = end.toLocaleString() + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      const v = Math.round(start + (end - start) * e);
      el.textContent = (end >= 2000 && end < 2100 ? v : v.toLocaleString()) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(countUp);
    if (e.target.matches('[data-count]')) countUp(e.target);
    io.unobserve(e.target);
  }), { threshold: .14, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* timeline progress */
  const tl = $('#timeline');
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    tl.style.setProperty('--p', 1);
    $$('li', tl).forEach((li, i) => setTimeout(() => li.classList.add('in'), 250 * i));
    o.disconnect();
  }, { threshold: .4 }).observe(tl);

  /* ---------- nav ---------- */
  const nav = $('#nav'), prog = $('#progress');
  let lastY = 0, ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 30);
    nav.classList.toggle('hide', y > lastY && y > 600 && !document.body.classList.contains('menu-open'));
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    lastY = y; ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  const burger = $('#burger');
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); }));

  /* active section highlight */
  const links = $$('#navLinks a[href^="#"]');
  const secIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); s && secIO.observe(s); });

  /* ---------- hero word rotator ---------- */
  const words = $$('#rotator span');
  let wi = 0; words[0].classList.add('on');
  if (!reduce) setInterval(() => {
    const cur = words[wi]; cur.classList.remove('on'); cur.classList.add('out');
    setTimeout(() => cur.classList.remove('out'), 650);
    wi = (wi + 1) % words.length; words[wi].classList.add('on');
  }, 2600);

  /* ---------- tabs ---------- */
  const tabs = $$('.tabs [role=tab]'), ink = $('.tab-ink');
  const moveInk = t => { ink.style.left = t.offsetLeft + 'px'; ink.style.width = t.offsetWidth + 'px'; };
  const selectTab = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      const p = $('#' + x.getAttribute('aria-controls')); p.hidden = !on; p.classList.toggle('active', on); });
    moveInk(t);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); selectTab(n); }
    });
  });
  requestAnimationFrame(() => moveInk(tabs[0]));
  addEventListener('resize', () => moveInk($('.tabs [aria-selected=true]')));

  /* ---------- pointer effects (desktop only) ---------- */
  if (fine && !reduce) {
    $$('.spot').forEach(c => {
      const g = document.createElement('span'); g.className = 'spot-glow'; c.prepend(g);
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
    });
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
    const hv = $('#heroVisual');
    hv.addEventListener('pointermove', e => { const r = hv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $$('.tilt', hv).forEach((c, i) => c.style.transform = `rotateY(${x * (8 + i * 4)}deg) rotateX(${-y * (8 + i * 4)}deg) translateZ(${i * 10}px)`); });
    hv.addEventListener('pointerleave', () => $$('.tilt', hv).forEach(c => c.style.transform = ''));
  }

  /* ---------- airflow canvas ---------- */
  const cv = $('#flow'), ctx = cv.getContext('2d');
  let W, H, dpr, t = 0, running = true, mx = .7, my = .4, tmx = .7, tmy = .4;
  const LINES = innerWidth < 720 ? 18 : 30;
  const resize = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize(); addEventListener('resize', resize);
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth; tmy = e.clientY / innerHeight; }, { passive: true });
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    mx += (tmx - mx) * .04; my += (tmy - my) * .04;
    for (let i = 0; i < LINES; i++) {
      const k = i / LINES, base = H * (.3 + k * .55);
      const amp = 38 + 70 * Math.sin(k * Math.PI) + (my - .5) * 60;
      const g = ctx.createLinearGradient(0, 0, W, 0);
      const a = .05 + .28 * Math.sin(k * Math.PI);
      g.addColorStop(0, `rgba(39,198,234,0)`); g.addColorStop(.35, `rgba(39,198,234,${a})`);
      g.addColorStop(.7, `rgba(47,108,245,${a})`); g.addColorStop(1, `rgba(23,195,163,${a * .6})`);
      ctx.strokeStyle = g; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = -20; x <= W + 20; x += 14) {
        const nx = x / W;
        const y = base + Math.sin(nx * 5.2 + t * .9 + k * 2.4) * amp * .5 + Math.sin(nx * 2.1 - t * .6 + k * 5) * amp * .5
          + Math.exp(-((nx - mx) ** 2) * 18) * (my - .5) * 120 * Math.sin(k * Math.PI);
        x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // flowing particles
    for (let i = 0; i < 26; i++) {
      const k = (i * .618) % 1, px = ((t * 40 * (.5 + k) + i * 137) % (W + 40)) - 20, nx = px / W, kk = (i % LINES) / LINES;
      const amp = 38 + 70 * Math.sin(kk * Math.PI);
      const py = H * (.3 + kk * .55) + Math.sin(nx * 5.2 + t * .9 + kk * 2.4) * amp * .5 + Math.sin(nx * 2.1 - t * .6 + kk * 5) * amp * .5
        + Math.exp(-((nx - mx) ** 2) * 18) * (my - .5) * 120 * Math.sin(kk * Math.PI);
      ctx.fillStyle = `rgba(140,230,255,${.35 + .5 * Math.sin(kk * Math.PI)})`;
      ctx.beginPath(); ctx.arc(px, py, 1.6, 0, 7); ctx.fill();
    }
    t += .008;
    if (running && !reduce) requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was && !reduce) requestAnimationFrame(draw); }).observe(cv);
  document.addEventListener('visibilitychange', () => { const was = running; running = !document.hidden; if (running && !was && !reduce) requestAnimationFrame(draw); });
  draw();

  /* ---------- quote builder ---------- */
  const form = $('#qform'), stepsEl = $$('.qstep', form), bars = $$('.steps span', form);
  const back = $('#qback'), next = $('#qnext'), send = $('#qsend'), err = $('#qerr');
  let step = 0;
  $$('.opts', form).forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (g.classList.contains('multi')) b.classList.toggle('sel');
    else { $$('button', g).forEach(x => x.classList.toggle('sel', x === b)); setTimeout(() => go(1), 260); }
    err.textContent = '';
  }));
  const sel = n => $$(`[data-name=${n}] .sel`, form).map(b => b.textContent);
  const valid = () => {
    if (step === 0 && !sel('type').length) return 'Please select a project type.';
    if (step === 1 && !sel('services').length) return 'Please select at least one service.';
    if (step === 2) { if (!form.elements.name.value.trim()) return 'Please enter your name.';
      if (form.elements.phone.value.replace(/\D/g, '').length < 7) return 'Please enter a valid phone number.'; }
    return '';
  };
  const go = d => {
    if (d > 0) { const m = valid(); if (m) { err.textContent = m; return; } }
    err.textContent = ''; step = Math.max(0, Math.min(2, step + d));
    stepsEl.forEach((s, i) => s.classList.toggle('active', i === step));
    bars.forEach((b, i) => b.classList.toggle('on', i <= step));
    back.disabled = step === 0; next.hidden = step === 2; send.hidden = step !== 2;
  };
  next.addEventListener('click', () => go(1));
  back.addEventListener('click', () => go(-1));
  send.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const m = valid(); if (m) { err.textContent = m; return; }
    const f = form.elements;
    const text = `Hello SMI Engineering, I would like a proposal.\n\n` +
      `Project type: ${sel('type')[0]}\nServices: ${sel('services').join(', ')}\n` +
      `Name: ${f.name.value.trim()}\nCompany: ${f.company.value.trim() || '-'}\nPhone: ${f.phone.value.trim()}\nCity: ${f.city.value.trim() || '-'}\n` +
      `Brief: ${f.msg.value.trim() || '-'}`;
    if (b.dataset.via === 'wa') window.open('https://wa.me/923343530230?text=' + encodeURIComponent(text), '_blank', 'noopener');
    else location.href = 'mailto:info@smiengineering.com?subject=' + encodeURIComponent('Project proposal request: ' + sel('type')[0]) + '&body=' + encodeURIComponent(text);
  });
})();
