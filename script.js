/* ══════════════════════════════════════
   SERENITY SLEEP — JAVASCRIPT
══════════════════════════════════════ */

/* ── CUSTOM CURSOR ── */
(function initCursor() {
  const cursor     = document.createElement('div');
  const cursorRing = document.createElement('div');
  cursor.className     = 'cursor';
  cursorRing.className = 'cursor-ring';
  document.body.append(cursor, cursorRing);

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .product-card, .feature-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); cursorRing.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); cursorRing.classList.remove('hover'); });
  });
})();


/* ── STARFIELD CANVAS ── */
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const STAR_COUNT = 220;
  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x:       Math.random() * window.innerWidth,
    y:       Math.random() * window.innerHeight,
    r:       Math.random() * 1.6 + 0.2,
    alpha:   Math.random(),
    speed:   Math.random() * 0.008 + 0.003,
    twinkle: Math.random() * Math.PI * 2,
  }));

  // Shooting stars
  const shooters = [];
  function spawnShooter() {
    shooters.push({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height * 0.5,
      len:   Math.random() * 120 + 60,
      speed: Math.random() * 8 + 5,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
      alpha: 1,
    });
    setTimeout(spawnShooter, Math.random() * 6000 + 3000);
  }
  spawnShooter();

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(s => {
      s.twinkle += s.speed;
      const a = (Math.sin(s.twinkle) + 1) / 2 * 0.85 + 0.15;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      // Vary color slightly — white to faint lavender
      const hue = Math.random() > 0.85 ? 270 : 0;
      ctx.fillStyle = hue
        ? `hsla(270, 60%, 85%, ${a * 0.7})`
        : `rgba(255,255,255,${a * 0.8})`;
      ctx.fill();
    });

    // Draw shooters
    for (let i = shooters.length - 1; i >= 0; i--) {
      const s = shooters[i];
      const ex = s.x + Math.cos(s.angle) * s.len;
      const ey = s.y + Math.sin(s.angle) * s.len;
      const grad = ctx.createLinearGradient(s.x, s.y, ex, ey);
      grad.addColorStop(0, `rgba(196,181,253,0)`);
      grad.addColorStop(0.5, `rgba(196,181,253,${s.alpha * 0.9})`);
      grad.addColorStop(1, `rgba(255,255,255,0)`);
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.alpha -= 0.018;
      if (s.alpha <= 0) shooters.splice(i, 1);
    }

    requestAnimationFrame(draw);
  }
  draw();
})();


/* ── FLOATING PARTICLES (Hero) ── */
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width:  ${size}px;
      height: ${size}px;
      left:   ${Math.random() * 100}%;
      bottom: ${Math.random() * 20}%;
      animation-duration:  ${Math.random() * 10 + 8}s;
      animation-delay:     ${Math.random() * 8}s;
      opacity: 0;
      background: hsl(${260 + Math.random() * 40}, 80%, ${70 + Math.random() * 20}%);
    `;
    container.appendChild(p);
  }
})();


/* ── NAVBAR SCROLL EFFECT ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ── MOBILE HAMBURGER ── */
(function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    // Animate spans into X
    const spans = btn.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
})();


/* ── SCROLL REVEAL ── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  els.forEach(el => observer.observe(el));
})();


/* ── PRODUCT FILTER TABS ── */
(function initFilters() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        if (match) {
          card.style.opacity   = '1';
          card.style.transform = 'scale(1)';
          card.style.display   = '';
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { if (card.style.opacity === '0') card.style.display = 'none'; }, 350);
        }
      });
    });
  });
})();


/* ── ADD TO CART TOAST ── */
(function initCart() {
  const toast = document.getElementById('cartToast');
  if (!toast) return;

  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2600);
    });
  });
})();


/* ── TESTIMONIALS SLIDER ── */
(function initSlider() {
  const track  = document.getElementById('testimonialsTrack');
  const dotsEl = document.getElementById('sliderDots');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  if (!track) return;

  const cards  = track.querySelectorAll('.testimonial-card');
  const total  = cards.length;
  let current  = 0;
  let perView  = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  let maxIndex = Math.max(0, total - perView);

  // Build dots
  function buildDots() {
    dotsEl.innerHTML = '';
    for (let i = 0; i <= maxIndex; i++) {
      const d = document.createElement('div');
      d.className = 'dot' + (i === current ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(d);
    }
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIndex));
    const cardWidth = cards[0].getBoundingClientRect().width + 28;
    track.style.transform = `translateX(-${current * cardWidth}px)`;
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  buildDots();
  prevBtn && prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(current + 1));

  // Auto-advance
  let autoplay = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoplay));
  track.addEventListener('mouseleave', () => { autoplay = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 5000); });

  // Recalc on resize
  window.addEventListener('resize', () => {
    perView  = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    maxIndex = Math.max(0, total - perView);
    current  = Math.min(current, maxIndex);
    buildDots();
    goTo(current);
  });

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  });
})();


/* ── ANIMATED CLOCK HANDS ── */
(function initClock() {
  const hour = document.getElementById('hourHand');
  const min  = document.getElementById('minuteHand');
  if (!hour || !min) return;

  function setTime() {
    const now    = new Date();
    const h      = now.getHours() % 12;
    const m      = now.getMinutes();
    const s      = now.getSeconds();
    const hDeg   = (h / 12) * 360 + (m / 60) * 30;
    const mDeg   = (m / 60) * 360 + (s / 60) * 6;
    hour.style.transform = `rotate(${hDeg}deg)`;
    min.style.transform  = `rotate(${mDeg}deg)`;
  }
  setTime();
  setInterval(setTime, 1000);

  // Update "X PM" label
  const label = document.querySelector('.clock-label');
  if (label) {
    const now = new Date();
    let h = now.getHours();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    label.textContent = `${h} ${ampm}`;
  }
})();


/* ── BREATHING EXERCISE ── */
(function initBreathe() {
  const circle  = document.getElementById('breatheCircle');
  const text    = document.getElementById('breatheText');
  const btn     = document.getElementById('breatheBtn');
  if (!circle || !btn) return;

  let running = false;
  let timer   = null;

  const phases = [
    { label: 'Breathe In',  cls: 'inhale', duration: 4000 },
    { label: 'Hold',        cls: 'hold',   duration: 4000 },
    { label: 'Breathe Out', cls: 'exhale', duration: 4000 },
    { label: 'Hold',        cls: 'hold',   duration: 2000 },
  ];
  let phaseIdx = 0;

  function runPhase() {
    if (!running) return;
    const phase = phases[phaseIdx];
    circle.className = 'breathe-circle ' + phase.cls;
    text.textContent = phase.label;
    timer = setTimeout(() => {
      phaseIdx = (phaseIdx + 1) % phases.length;
      runPhase();
    }, phase.duration);
  }

  btn.addEventListener('click', () => {
    if (!running) {
      running = true;
      btn.textContent = 'Stop Exercise';
      phaseIdx = 0;
      runPhase();
    } else {
      running = false;
      clearTimeout(timer);
      btn.textContent = 'Start Breathing Exercise';
      circle.className = 'breathe-circle';
      text.textContent = 'Breathe In';
    }
  });

  circle.addEventListener('click', () => btn.click());
})();


/* ── NEWSLETTER FORM ── */
(function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('.form-input');
    const btn   = form.querySelector('.btn');

    btn.innerHTML = '<span>&#10003; You\'re In!</span>';
    btn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
    input.value = '';
    input.placeholder = 'Welcome to the Serenity family!';

    setTimeout(() => {
      btn.innerHTML = '<span>Claim 15% Off</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      btn.style.background = '';
      input.placeholder = 'Enter your email address';
    }, 4000);
  });
})();


/* ── PARALLAX HERO MOON ── */
(function initParallax() {
  const moonWrap = document.querySelector('.hero-moon-wrap');
  if (!moonWrap) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    moonWrap.style.transform = `translateY(${y * 0.2}px)`;
  }, { passive: true });
})();


/* ── SMOOTH ACTIVE NAV LINKS on SCROLL ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(a => {
            a.classList.toggle(
              'nav-active',
              a.getAttribute('href') === '#' + e.target.id
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach(s => observer.observe(s));
})();


/* ── NUMBER COUNTER ANIMATION ── */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el  = entry.target;
      const raw = el.textContent.trim();

      // Extract number and suffix
      const match = raw.match(/([\d.]+)(.*)/);
      if (!match) return;

      const target  = parseFloat(match[1]);
      const suffix  = match[2];
      const isFloat = match[1].includes('.');
      const dur     = 1800;
      const start   = performance.now();

      function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / dur, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        const value    = target * ease;
        el.textContent = (isFloat ? value.toFixed(1) : Math.floor(value)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  stats.forEach(s => observer.observe(s));
})();


/* ── CARD TILT EFFECT ── */
(function initTilt() {
  const cards = document.querySelectorAll('.feature-card, .product-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -6;
      const tiltY  = dx *  6;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(() => card.style.transition = '', 500);
    });
  });
})();


/* ── GLOWING TRAIL on HERO ── */
(function initGlowTrail() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  hero.addEventListener('mousemove', e => {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: absolute;
      width: 6px; height: 6px;
      background: rgba(168,85,247,0.6);
      border-radius: 50%;
      left: ${e.clientX}px;
      top:  ${e.clientY + window.scrollY}px;
      pointer-events: none;
      z-index: 0;
      transition: opacity 0.8s, transform 0.8s;
    `;
    hero.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.opacity   = '0';
      dot.style.transform = 'scale(3)';
    });
    setTimeout(() => dot.remove(), 900);
  });
})();
