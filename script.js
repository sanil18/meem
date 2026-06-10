(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* typewriter name loop */
  const typedEl = document.getElementById('typed-name');
  if (typedEl) {
    const full = 'Jahura Akter Meem.';
    const redStart = full.indexOf('Meem');
    const redEnd = redStart + 'Meem'.length;
    const render = (n) => {
      let html = '';
      for (let i = 0; i < n; i++) {
        const ch = full[i] === ' ' ? '\u00A0' : full[i];
        html += (i >= redStart && i < redEnd) ? '<em>' + ch + '</em>' : ch;
      }
      typedEl.innerHTML = html;
    };
    if (reduced) {
      render(full.length);
    } else {
      let i = 0, dir = 1;
      const tick = () => {
        render(i);
        let delay = dir > 0 ? 95 : 45;
        if (dir > 0 && i === full.length) { dir = -1; delay = 1800; }
        else if (dir < 0 && i === 0) { dir = 1; delay = 600; }
        else { i += dir; }
        setTimeout(tick, delay);
      };
      tick();
    }
  }

  /* scroll progress */
  const bar = document.getElementById('progress');
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* lazy scroll reveals */
  const targets = document.querySelectorAll('.reveal, .stagger, .meta-cell');
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    targets.forEach(el => io.observe(el));
  }

  /* animated counters */
  const counters = document.querySelectorAll('.stat-num[data-count]');
  const render = (el, val, target, suffix, pad) => {
    let txt = String(val);
    if (pad) txt = txt.padStart(pad, '0');
    el.innerHTML = txt + (suffix ? '<span class="suffix">' + suffix + '</span>' : '');
  };
  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const pad = el.dataset.pad ? parseInt(el.dataset.pad, 10) : 0;
    if (reduced) { render(el, target, target, suffix, pad); return; }
    const dur = 1300; const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      render(el, Math.round(eased * target), target, suffix, pad);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (reduced || !('IntersectionObserver' in window)) {
    counters.forEach(runCounter);
  } else {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.4 });
    counters.forEach(el => cio.observe(el));
  }
})();
