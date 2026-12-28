/* ==========================================================================
   ANDI TENISZ — CSAPÓ ANDREA TENISZEDZŐ
   Lightweight Scroll Progress, Reveals, Counters & Ball-Machine Animation
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. NAVBAR, SCROLL PROGRESS & MOBILE MENU
  ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollFill = document.getElementById('scrollFill');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (scrollFill) scrollFill.style.width = `${progress}%`;
    if (navbar) navbar.classList.toggle('is-scrolled', scrollY > 30);

    let activeId = '';
    sections.forEach((sec) => {
      if (scrollY >= sec.offsetTop - 160) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  handleScroll();

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });
  }

  document.querySelectorAll('.mobile-drawer__link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     2. SCROLL REVEAL & STAT COUNTER
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.counter');
  const doneCounters = new WeakSet();

  function animateCounter(el) {
    if (doneCounters.has(el)) return;
    doneCounters.add(el);
    const target = parseInt(el.dataset.target || '0', 10);
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('.counter').forEach(animateCounter);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    counters.forEach(animateCounter);
  }

  /* ------------------------------------------------------------------------
     3. BALL-MACHINE PRECISION TRAJECTORY ANIMATION
  ------------------------------------------------------------------------ */
  const machineViz = document.getElementById('machineViz');
  const machineBall = document.getElementById('machineBall');
  const machineRipple = document.getElementById('machineRipple');
  const machineRepCount = document.getElementById('machineRepCount');
  const machineSpeedLabel = document.getElementById('machineSpeedLabel');
  const machineSpeedBtns = document.querySelectorAll('[data-machine-speed]');

  if (machineViz && machineBall) {
    const speedPresets = {
      slow: { duration: 1950, pause: 550, label: 'LASSABB TEMPÓ' },
      medium: { duration: 1250, pause: 340, label: 'KÖZEPES TEMPÓ' },
      fast: { duration: 760, pause: 210, label: 'GYORS TEMPÓ' }
    };

    let currentSpeed = 'medium';
    let rep = 1;
    let cycleStart = performance.now();
    let landedThisCycle = false;

    machineSpeedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.machineSpeed;
        if (!speedPresets[key]) return;
        currentSpeed = key;
        cycleStart = performance.now();
        landedThisCycle = false;
        machineSpeedBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (machineSpeedLabel) machineSpeedLabel.textContent = speedPresets[key].label;
      });
    });

    if (!prefersReducedMotion) {
      function tickMachine(now) {
        const rect = machineViz.getBoundingClientRect();
        const inView = rect.bottom > -100 && rect.top < window.innerHeight + 100;

        if (!document.hidden && inView) {
          const cfg = speedPresets[currentSpeed];
          const total = cfg.duration + cfg.pause;
          const elapsed = now - cycleStart;

          if (elapsed >= total) {
            cycleStart = now;
            landedThisCycle = false;
          } else if (elapsed <= cfg.duration) {
            const t = elapsed / cfg.duration;
            const inv = 1 - t;
            const x = inv * inv * 62 + 2 * inv * t * 196 + t * t * 322;
            const y = inv * inv * 116 + 2 * inv * t * 24 + t * t * 136;
            machineBall.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            machineBall.setAttribute('opacity', '1');
            if (machineRipple) machineRipple.setAttribute('opacity', '0');
          } else {
            if (!landedThisCycle) {
              landedThisCycle = true;
              rep = rep >= 100 ? 1 : rep + 1;
              if (machineRepCount) machineRepCount.textContent = String(rep).padStart(3, '0');
            }
            const pt = (elapsed - cfg.duration) / cfg.pause;
            machineBall.setAttribute('opacity', String(Math.max(0, 1 - pt * 1.4).toFixed(2)));
            if (machineRipple) {
              machineRipple.setAttribute('rx', String((8 + pt * 24).toFixed(1)));
              machineRipple.setAttribute('ry', String((2.5 + pt * 7).toFixed(1)));
              machineRipple.setAttribute('opacity', String(Math.max(0, 0.9 - pt).toFixed(2)));
            }
          }
        }

        requestAnimationFrame(tickMachine);
      }
      requestAnimationFrame(tickMachine);
    }
  }
})();
