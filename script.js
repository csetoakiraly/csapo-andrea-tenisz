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

  /* ------------------------------------------------------------------------
     4. MINIMALIST EDITORIAL GALLERY RAIL & LIGHTBOX
  ------------------------------------------------------------------------ */
  const galleryRail = document.getElementById('galleryRail');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryProgress = document.getElementById('galleryProgress');
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (galleryRail && galleryCards.length) {
    const total = galleryCards.length;
    const fmt = (n) => String(n).padStart(2, '0');

    function updateGalleryProgress() {
      const maxScroll = galleryRail.scrollWidth - galleryRail.clientWidth;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, galleryRail.scrollLeft / maxScroll)) : 0;
      const currentIdx = Math.min(total, Math.max(1, Math.round(ratio * (total - 1)) + 1));

      if (galleryCounter) galleryCounter.textContent = `${fmt(currentIdx)} / ${fmt(total)}`;
      if (galleryProgress) galleryProgress.style.width = `${Math.max(10, ratio * 100)}%`;
    }

    galleryRail.addEventListener('scroll', updateGalleryProgress, { passive: true });
    window.addEventListener('resize', updateGalleryProgress);
    updateGalleryProgress();

    function scrollRailBy(dir) {
      const step = Math.min(galleryRail.clientWidth * 0.72, 480);
      galleryRail.scrollBy({ left: dir * step, behavior: 'smooth' });
    }

    if (galleryPrev) galleryPrev.addEventListener('click', () => scrollRailBy(-1));
    if (galleryNext) galleryNext.addEventListener('click', () => scrollRailBy(1));

    // Smooth mouse-drag scrolling on desktop (distinguishes click vs drag)
    let isDown = false;
    let startX = 0;
    let startLeft = 0;
    let dragged = false;

    galleryRail.addEventListener('mousedown', (e) => {
      isDown = true;
      dragged = false;
      startX = e.pageX;
      startLeft = galleryRail.scrollLeft;
      galleryRail.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const delta = e.pageX - startX;
      if (Math.abs(delta) > 6) dragged = true;
      galleryRail.scrollLeft = startLeft - delta;
    });

    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      galleryRail.classList.remove('is-dragging');
      setTimeout(() => { dragged = false; }, 50);
    });

    // Lightbox viewer
    let activeLightboxIdx = 0;

    function renderLightbox(index) {
      activeLightboxIdx = Math.max(0, Math.min(total - 1, index));
      const img = galleryCards[activeLightboxIdx].querySelector('img');
      if (lightboxImg && img) {
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.getAttribute('alt') || '';
      }
      if (lightboxCounter) {
        lightboxCounter.textContent = `${fmt(activeLightboxIdx + 1)} / ${fmt(total)}`;
      }
      if (lightboxPrev) lightboxPrev.disabled = activeLightboxIdx === 0;
      if (lightboxNext) lightboxNext.disabled = activeLightboxIdx === total - 1;
    }

    function openLightbox(index) {
      if (!lightbox) return;
      renderLightbox(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
    }

    galleryCards.forEach((card, i) => {
      card.addEventListener('click', () => {
        if (dragged) return;
        openLightbox(i);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(activeLightboxIdx - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(activeLightboxIdx + 1));

    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      // Touch swipe inside lightbox
      let touchStartX = 0;
      lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      lightbox.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) renderLightbox(activeLightboxIdx + (dx < 0 ? 1 : -1));
      }, { passive: true });
    }

    window.addEventListener('keydown', (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') renderLightbox(activeLightboxIdx + 1);
      if (e.key === 'ArrowLeft') renderLightbox(activeLightboxIdx - 1);
    });
  }
})();
