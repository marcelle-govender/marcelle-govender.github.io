/* Marcelle Govender · portfolio behaviour */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ── nav ── */
  const nav = $('#nav'), burger = $('#burger');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  const links = $$('.nav-links a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = document.getElementById(a.getAttribute('href').slice(1)); if (s) spy.observe(s); });

  /* ── reveal on scroll ── */
  const rev = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); rev.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  const watch = root => $$('.reveal:not(.visible)', root).forEach(el => rev.observe(el));

  /* ── icons ── */
  const ICON = {
    echo: '<svg viewBox="0 0 48 48"><path d="M8 10h32v22H22l-8 7v-7H8z"/><path d="M16 21h.01M24 21h.01M32 21h.01"/></svg>',
    cue: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2"/></svg>',
    cup: '<svg viewBox="0 0 48 48"><path d="M8 18h26v10a12 12 0 0 1-12 12h-2A12 12 0 0 1 8 28z"/><path d="M34 21h3a5 5 0 0 1 0 10h-4"/><path d="M16 6c-2 3 2 5 0 8M24 6c-2 3 2 5 0 8"/></svg>'
  };
  const STATUS = { live: 'Live', hold: 'On hold', private: 'Private app', academic: 'Academic', personal: 'Personal' };

  const visual = (p, inModal) => {
    const cls = inModal ? 'm-hero' : 'view';
    if (p.shot) {
      const img = `<img src="${p.shot.src}" alt="Screenshot of ${esc(p.title)}" loading="lazy">`;
      if (p.shot.mode === 'phone') return `<div class="${cls} phone"${p.shot.bg ? ` style="background:${p.shot.bg}"` : ''}>${inModal ? img : `<div class="phone-shell">${img}</div>`}</div>`;
      return `<div class="${cls} ${p.shot.mode}">${img}${inModal && p.shot.mode === 'scroll' ? '<span class="m-scroll-tip">scroll me ↓</span>' : ''}</div>`;
    }
    const a = p.art || {};
    if (a.img) return `<div class="${cls} art logo-art" style="background:${a.bg}"><img src="${a.img}" alt="${esc(p.title)} logo" loading="lazy"></div>`;
    return `<div class="${cls} art" style="background:${a.bg};color:${a.fg}"><span class="art-word">${ICON[a.icon] || ''}${esc(a.word)}</span></div>`;
  };

  /* ── project groups ── */
  const data = window.PROJECTS || [], groups = window.GROUPS || [];
  const card = (p, i) => {
    const first = p.links.find(l => !l.internal);
    return `
    <article class="card reveal" data-i="${i}" tabindex="0" aria-label="${esc(p.title)}, open details">
      <span class="status ${p.status}">${STATUS[p.status]}</span>
      <div class="frame">
        <div class="frame-bar"><i></i><i></i><i></i><span>${esc(p.url || p.title.toLowerCase())}</span></div>
        ${visual(p)}
      </div>
      <div class="card-body">
        <div class="card-client">${esc(p.client)}</div>
        <h3>${esc(p.title)}</h3>
        <p class="card-blurb">${esc(p.blurb)}</p>
        <ul class="tags">${p.tags.slice(0, 4).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="card-foot">
          <span class="more">What I did <span>→</span></span>
          ${first ? `<a class="ext" href="${first.url}" target="_blank" rel="noopener">${esc(first.label)} ↗</a>` : ''}
        </div>
      </div>
    </article>`;
  };
  /* card widths: 3 per row, or 2 per row when that fills the rows better */
  const sizeClass = n => (n === 2 || n === 4) ? 'cols-2' : 'cols-3';
  $('#projGroups').innerHTML = groups.map(g => {
    const items = data.map((p, i) => [p, i]).filter(([p]) => p.group === g.key);
    return `
    <div class="group" data-group="${g.key}">
      <div class="group-head reveal">
        <h3 class="script group-title">${esc(g.title)} <span class="count">${items.length}</span></h3>
        <p>${esc(g.note)}</p>
      </div>
      <div class="proj-grid ${sizeClass(items.length)}">${items.map(([p, i]) => card(p, i)).join('')}</div>
    </div>`;
  }).join('');

  const setVh = () => $$('.view.scroll').forEach(v => v.style.setProperty('--vh', v.clientHeight + 'px'));
  addEventListener('resize', setVh); addEventListener('load', setVh); setVh();

  /* ── design studio ── */
  const D = window.DESIGN || { logos: [], flyers: [], posts: [] };
  const allArt = [];
  const tile = (d, cls, extra = '') => {
    const k = allArt.push(d) - 1;
    return `<button class="${cls}" type="button" data-art="${k}" ${extra} aria-label="View ${esc(d.title)} for ${esc(d.who)} larger"><img src="${d.src}" alt="${esc(d.title)} for ${esc(d.who)}" loading="lazy"><b>${esc(d.who)}</b><small>${esc(d.title)}</small></button>`;
  };
  $('#logoGrid').innerHTML = D.logos.map(d => tile(d, `logo-tile${d.dark ? ' dark' : ''}${d.wide ? ' wide' : ''}`)).join('');
  $('#flyerBoard').innerHTML = D.flyers.map((d, i) => tile(d, 'pin', `style="--rot:${((i * 37) % 7 - 3) * 0.9}deg"`)).join('');
  $('#postGrid').innerHTML = D.posts.map(d => tile(d, 'post-tile')).join('');
  const designCount = D.logos.length + D.flyers.length + D.posts.length + 1;

  /* ── filters ── */
  const allGroups = $$('.group');
  $$('.chip').forEach(chip => {
    const f = chip.dataset.filter;
    $('i', chip).textContent = f === 'all' ? data.length + designCount : f === 'design' ? designCount : data.filter(p => p.group === f).length;
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => { c.classList.toggle('is-on', c === chip); c.setAttribute('aria-pressed', c === chip); });
      allGroups.forEach(g => {
        const show = f === 'all' || g.dataset.group === f;
        g.hidden = !show;
        if (show) $$('.reveal', g).forEach(el => { el.classList.add('visible'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); });
      });
      $('.proj-hint').hidden = f === 'design';
      setVh();
    });
  });
  watch(document);

  /* ── project modal ── */
  const modal = $('#projModal'), body = $('#modalBody');
  const openProject = i => {
    const p = data[i];
    body.innerHTML = `
      ${visual(p, true)}
      <div class="m-content">
        <div>
          <div class="card-client">${esc(p.client)} · ${STATUS[p.status]}</div>
          <h2 id="mTitle">${esc(p.title)}</h2>
          <p>${esc(p.blurb)}</p>
          <div class="m-links">${p.links.map(l => `<a class="btn ${l.internal ? 'btn-dark' : 'btn-ghost'}" href="${l.url}" ${l.internal ? '' : 'target="_blank" rel="noopener"'}>${esc(l.label)} ${l.internal ? '→' : '↗'}</a>`).join('')}</div>
        </div>
        <div>
          <h4>What I did</h4>
          <ul class="m-did">${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
          <ul class="tags" style="margin-top:1.2rem">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>`;
    modal.showModal();
    modal.scrollTop = 0;
  };
  $('#projGroups').addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const c = e.target.closest('.card'); if (c) openProject(c.dataset.i);
  });
  $('#projGroups').addEventListener('keydown', e => {
    const c = e.target.closest('.card');
    if (c && e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openProject(c.dataset.i); }
  });
  $('#modalClose').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  /* ── lightbox ── */
  const lb = $('#lightbox');
  $('.design-studio').addEventListener('click', e => {
    const t = e.target.closest('[data-art]'); if (!t) return;
    const d = allArt[t.dataset.art];
    $('#lbImg').src = d.src; $('#lbImg').alt = d.title; $('#lbCap').textContent = `${d.title} · ${d.who}`;
    lb.showModal();
  });
  $('#lbClose').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

  /* ── contact form (Web3Forms) ── */
  const form = $('#contactForm'), status = $('#formStatus');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form));
    if (fd.botcheck) return;
    if (!fd.name.trim() || !fd.message.trim() || !/^\S+@\S+\.\S+$/.test(fd.email)) {
      status.textContent = 'Please add your name, a valid email and a message.'; status.style.color = 'var(--coral)'; return;
    }
    const btn = $('button', form); btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: 'b2ad316a-3970-40e2-afb0-023174539d30', subject: fd.subject || 'New message from your portfolio', name: fd.name, email: fd.email, message: fd.message })
      });
      const out = await res.json();
      if (!out.success) throw new Error(out.message);
      status.textContent = 'Message sent! I\u2019ll get back to you soon.'; status.style.color = 'var(--teal)'; form.reset();
    } catch {
      status.textContent = 'Eish, that didn\u2019t send. Please email me directly instead.'; status.style.color = 'var(--coral)';
    }
    btn.disabled = false; btn.firstChild.textContent = 'Send Message ';
  });
})();
