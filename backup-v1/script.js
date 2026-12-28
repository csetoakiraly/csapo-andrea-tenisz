/* ==========================================================================
   CSAPÓ ANDREA — TENISZOKTATÓ
   Interactive Tennis Choreography, Physics, Court Explorer & UI Polish
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     1. PRELOADER SCOREBOARD SEQUENCE ("00 — 00" -> "GAME")
  ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderScore = document.getElementById('preloaderScore');

  function runPreloader() {
    if (!preloader || prefersReducedMotion) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      if (preloader) preloader.remove();
      return;
    }

    const scores = ['00 — 00', '15 — 00', '30 — 00', '40 — 00', 'GAME'];
    let idx = 0;

    const ticker = setInterval(() => {
      idx += 1;
      if (idx < scores.length && preloaderScore) {
        preloaderScore.textContent = scores[idx];
      }
      if (idx >= scores.length - 1) {
        clearInterval(ticker);
      }
    }, 200);

    setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
    }, 1080);

    setTimeout(() => {
      preloader.remove();
    }, 2050);
  }

  runPreloader();

  /* ------------------------------------------------------------------------
     2. CUSTOM SPRING CURSOR & MAGNETIC BUTTONS
  ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  if (!isTouchDevice && !prefersReducedMotion && cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let cursorVisible = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
      }
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    });

    document.addEventListener('mouseleave', () => {
      cursorVisible = false;
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });

    function animateCursorRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateCursorRing);
    }
    requestAnimationFrame(animateCursorRing);

    // Contextual cursor labels
    const labeledEls = document.querySelectorAll('[data-cursor]');
    labeledEls.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const text = el.getAttribute('data-cursor');
        if (cursorLabel) cursorLabel.textContent = text;
        cursorRing.classList.add('is-expanded');
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('is-expanded');
        if (cursorLabel) cursorLabel.textContent = '';
      });
    });

    // Subtle hover state on normal links/buttons
    const interactiveEls = document.querySelectorAll('a:not([data-cursor]), button:not([data-cursor])');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('is-hover-link'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('is-hover-link'));
    });

    // Magnetic pull effect
    const magneticEls = document.querySelectorAll('.magnetic');
    magneticEls.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate3d(${relX * 0.18}px, ${relY * 0.22}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. HERO CANVAS: FLOATING CLAY DUST & INTERACTIVE RALLY ARCS
  ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById('heroCanvas');
  const heroSection = document.getElementById('hero');

  if (heroCanvas && heroSection && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let rallyArcs = [];
    let pointer = { x: -999, y: -999 };

    function resizeHeroCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = heroSection.clientWidth;
      height = heroSection.clientHeight;
      heroCanvas.width = width * dpr;
      heroCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(48, Math.max(20, Math.floor(width / 32)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 0.7,
        vx: (Math.random() - 0.35) * 0.32,
        vy: -Math.random() * 0.25 - 0.08,
        alpha: Math.random() * 0.45 + 0.15,
        hue: Math.random() > 0.78 ? '212, 242, 56' : '244, 210, 185'
      }));
    }

    function spawnRallyArc(startX, startY) {
      const goRight = startX < width * 0.5;
      const endX = goRight ? width * (0.72 + Math.random() * 0.2) : width * (0.1 + Math.random() * 0.2);
      const endY = height * (0.3 + Math.random() * 0.4);
      const cpX = (startX + endX) / 2;
      const cpY = Math.min(startY, endY) - (90 + Math.random() * 90);
      rallyArcs.push({
        sx: startX,
        sy: startY,
        cpx: cpX,
        cpy: cpY,
        ex: endX,
        ey: endY,
        t: 0,
        alpha: 0.75
      });
    }

    // Spawn an ambient subtle rally arc every few seconds
    const ambientRally = setInterval(() => {
      if (document.hidden || window.scrollY > height) return;
      spawnRallyArc(width * 0.18, height * (0.55 + Math.random() * 0.2));
    }, 5200);

    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    heroSection.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const rect = heroSection.getBoundingClientRect();
      spawnRallyArc(e.clientX - rect.left, e.clientY - rect.top);
    });

    // Rotating Hero Emblem launches a dramatic dual rally arc burst!
    const heroEmblem = document.getElementById('heroEmblem');
    if (heroEmblem) {
      heroEmblem.addEventListener('click', () => {
        const emRect = heroEmblem.getBoundingClientRect();
        const heroRect = heroSection.getBoundingClientRect();
        const ox = emRect.left - heroRect.left + emRect.width / 2;
        const oy = emRect.top - heroRect.top + emRect.height / 2;
        spawnRallyArc(ox, oy);
        setTimeout(() => spawnRallyArc(width * 0.16, height * 0.62), 260);
      });
    }

    // Subtle mouse-driven depth parallax on Hero background photo
    const heroParallaxImg = document.getElementById('heroParallaxImg');
    if (heroParallaxImg && !isTouchDevice) {
      heroSection.addEventListener('mousemove', (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 14;
        const ny = (e.clientY / window.innerHeight - 0.5) * 10;
        heroParallaxImg.style.translate = `${-nx}px ${-ny}px`;
      });
    }

    function quadraticPoint(p0, p1, p2, t) {
      const inv = 1 - t;
      return inv * inv * p0 + 2 * inv * t * p1 + t * t * p2;
    }

    function drawHeroCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Drifting sunlit clay dust particles
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 0) {
          p.x += (dx / dist) * 0.7;
          p.y += (dy / dist) * 0.7;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }

      // Subtle glowing tennis rally arcs
      for (let i = rallyArcs.length - 1; i >= 0; i--) {
        const arc = rallyArcs[i];
        arc.t += 0.014;
        if (arc.t > 0.85) arc.alpha -= 0.025;

        const maxT = Math.min(arc.t, 1);
        const tailStart = Math.max(0, maxT - 0.32);

        ctx.beginPath();
        const steps = 24;
        for (let s = 0; s <= steps; s++) {
          const st = tailStart + (maxT - tailStart) * (s / steps);
          const x = quadraticPoint(arc.sx, arc.cpx, arc.ex, st);
          const y = quadraticPoint(arc.sy, arc.cpy, arc.ey, st);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(212, 242, 56, ${Math.max(0, arc.alpha * 0.45)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Glowing tennis ball head
        if (arc.t <= 1) {
          const bx = quadraticPoint(arc.sx, arc.cpx, arc.ex, maxT);
          const by = quadraticPoint(arc.sy, arc.cpy, arc.ey, maxT);
          ctx.beginPath();
          ctx.arc(bx, by, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 242, 56, ${Math.max(0, arc.alpha)})`;
          ctx.fill();
        }

        if (arc.alpha <= 0) rallyArcs.splice(i, 1);
      }

      requestAnimationFrame(drawHeroCanvas);
    }

    resizeHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas);
    requestAnimationFrame(drawHeroCanvas);
    window.addEventListener('beforeunload', () => clearInterval(ambientRally));
  }

  /* ------------------------------------------------------------------------
     4. NAVBAR SCROLL STATE, MOBILE DRAWER & SCROLL PROGRESS BAR
  ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollFill = document.getElementById('scrollFill');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const parallaxImgs = document.querySelectorAll('.parallax-img');

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (scrollFill) scrollFill.style.width = `${progress}%`;
    if (navbar) navbar.classList.toggle('is-scrolled', scrollY > 40);

    // Highlight active section in nav
    let activeId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollY >= top) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });

    // Smooth parallax on editorial photography
    if (!prefersReducedMotion) {
      parallaxImgs.forEach((img) => {
        const rect = img.parentElement.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
        const speed = parseFloat(img.dataset.speed || '0.07');
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        img.style.transform = `translate3d(0, ${centerOffset * speed}px, 0)`;
      });
    }
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        handleScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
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
     5. INTERSECTION OBSERVER: REVEALS & ANIMATED COUNTERS
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.counter');
  const counterDone = new WeakSet();

  function animateCounter(el) {
    if (counterDone.has(el)) return;
    counterDone.add(el);
    const target = parseInt(el.dataset.target || '0', 10);
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1250;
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
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    counters.forEach(animateCounter);
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE COURT DIAGRAM (PÁLYATÉRKÉP)
  ------------------------------------------------------------------------ */
  const zoneData = {
    baseline: {
      badge: '01 / ALAPVONAL',
      score: '15 — 0',
      title: 'Stabil tenyeres, fonák és ritmusérzék',
      desc: 'Az alapvonalról indul minden jó labdamenet. Lépésről lépésre építjük fel a természetes ütőfogást, a tiszta találati pontot és a laza, sérülésmentes lendületet — így az ütéseid erőlködés nélkül lesznek pontosak.',
      list: [
        'Helyes ütőfogás és testhelyzet',
        'Dinamikus lábmunka és egyensúly',
        'Biztos, hosszú labdamenetek felépítése'
      ],
      metricLabel: 'Technika & Ritmus',
      meter: '92%',
      x: 126,
      y: 210
    },
    serve: {
      badge: '02 / SZERVAZÓNA',
      score: '30 — 0',
      title: 'Magabiztos szerva és biztos fogadás',
      desc: 'A szerva az egyetlen ütés, amely teljes egészében a te kezedben van. Megtanuljuk a pontos labdafeldobást, a vállkímélő lendületet és a nyugodt, kiszámítható fogadást.',
      list: [
        'Stabil labdafeldobás és ritmus',
        'Első és biztonságos második szerva',
        'Határozott szervafogadás minden tempóra'
      ],
      metricLabel: 'Pontosság & Lendület',
      meter: '86%',
      x: 412,
      y: 155
    },
    net: {
      badge: '03 / HÁLÓJÁTÉK',
      score: '40 — 0',
      title: 'Bátor röpte, lecsapás és gyors reakció',
      desc: 'A hálónál dől el igazán, mennyire élvezed a dinamikus teniszt. Rövid, tiszta mozdulatokkal és gyors előkészítéssel magabiztossá válik a röptéd és a lecsapásod is.',
      list: [
        'Kompakt tenyeres és fonák röpte',
        'Időzítés és jó helyezkedés a hálónál',
        'Biztos lecsapás magas labdákra'
      ],
      metricLabel: 'Reakció & Bátorság',
      meter: '80%',
      x: 312,
      y: 262
    },
    tactics: {
      badge: '04 / TELJES PÁLYA',
      score: 'GAME',
      title: 'Játékintelligencia és meccs-magabiztosság',
      desc: 'Összekapcsoljuk a tanult ütéseket valódi mérkőzéshelyzetekben: mikor támadj, mikor nyiss szöget, és hogyan maradj higgadt szoros pontoknál is.',
      list: [
        'Pontépítés és okos pályahasználat',
        'Páros és egyéni taktikai minták',
        'Mentális nyugalom éles szituációkban'
      ],
      metricLabel: 'Stratégia & Fókusz',
      meter: '96%',
      x: 546,
      y: 265
    }
  };

  const hotspots = document.querySelectorAll('.hotspot');
  const courtPills = document.querySelectorAll('.court-pill');
  const courtZones = document.querySelectorAll('.court-zone');
  const courtBallGroup = document.getElementById('courtBallGroup');
  const ballTrailPath = document.getElementById('ballTrailPath');
  const courtPanel = document.getElementById('courtPanel');

  let currentBallPos = { x: 126, y: 210 };
  let ballAnimFrame = null;

  function animateCourtBallTo(targetX, targetY) {
    if (!courtBallGroup) return;
    if (ballAnimFrame) cancelAnimationFrame(ballAnimFrame);

    const startX = currentBallPos.x;
    const startY = currentBallPos.y;
    const midX = (startX + targetX) / 2;
    const midY = Math.min(startY, targetY) - 64;

    if (ballTrailPath) {
      ballTrailPath.setAttribute('d', `M ${startX} ${startY} Q ${midX} ${midY} ${targetX} ${targetY}`);
    }

    if (prefersReducedMotion) {
      currentBallPos = { x: targetX, y: targetY };
      courtBallGroup.setAttribute('transform', `translate(${targetX}, ${targetY})`);
      return;
    }

    const duration = 560;
    const startTime = performance.now();

    function frame(now) {
      const raw = Math.min((now - startTime) / duration, 1);
      const t = 1 - Math.pow(1 - raw, 3);
      const inv = 1 - t;
      const x = inv * inv * startX + 2 * inv * t * midX + t * t * targetX;
      const y = inv * inv * startY + 2 * inv * t * midY + t * t * targetY;

      currentBallPos = { x, y };
      courtBallGroup.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);

      if (raw < 1) {
        ballAnimFrame = requestAnimationFrame(frame);
      }
    }

    ballAnimFrame = requestAnimationFrame(frame);
  }

  function selectCourtZone(zoneKey) {
    const data = zoneData[zoneKey];
    if (!data) return;

    hotspots.forEach((h) => h.classList.toggle('is-active', h.dataset.zone === zoneKey));
    courtPills.forEach((p) => {
      const active = p.dataset.zone === zoneKey;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });
    courtZones.forEach((z) => z.classList.toggle('is-active', z.id === `zone-${zoneKey}`));

    animateCourtBallTo(data.x, data.y);

    if (courtPanel) {
      courtPanel.classList.add('is-swapping');
      setTimeout(() => {
        document.getElementById('zoneBadge').textContent = data.badge;
        document.getElementById('zoneScore').textContent = data.score;
        document.getElementById('zoneTitle').textContent = data.title;
        document.getElementById('zoneDesc').textContent = data.desc;
        document.getElementById('zoneMetricLabel').textContent = data.metricLabel;
        document.getElementById('zoneMeterFill').style.width = data.meter;

        const listEl = document.getElementById('zoneList');
        listEl.innerHTML = data.list.map((item) => `<li>${item}</li>`).join('');
        courtPanel.classList.remove('is-swapping');
      }, 150);
    }
  }

  hotspots.forEach((spot) => {
    spot.addEventListener('click', () => selectCourtZone(spot.dataset.zone));
    spot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectCourtZone(spot.dataset.zone);
      }
    });
  });

  courtPills.forEach((pill) => {
    pill.addEventListener('click', () => selectCourtZone(pill.dataset.zone));
  });

  /* ------------------------------------------------------------------------
     7. PROGRAM FILTERING & 3D CARD TILT
  ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const programCards = document.querySelectorAll('.program-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      programCards.forEach((card, i) => {
        const cats = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('is-filtering-in');
        card.style.animationDelay = '';
        if (match) {
          void card.offsetWidth;
          card.style.animationDelay = `${i * 0.05}s`;
          card.classList.add('is-filtering-in');
          card.addEventListener('animationend', () => {
            card.classList.remove('is-filtering-in');
            card.style.animationDelay = '';
          }, { once: true });
        }
      });
    });
  });

  // Subtle 3D tilt + spotlight glare on desktop cards
  if (!isTouchDevice && !prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     7B. INTERACTIVE BALL-MACHINE PRECISION VISUALIZER (ADOGATÓGÉP)
  ------------------------------------------------------------------------ */
  const machineViz = document.getElementById('machineViz');
  const machineBall = document.getElementById('machineBall');
  const machineRipple = document.getElementById('machineRipple');
  const machineRepCount = document.getElementById('machineRepCount');
  const machineSpeedLabel = document.getElementById('machineSpeedLabel');
  const machineSpeedBtns = document.querySelectorAll('[data-machine-speed]');

  if (machineViz && machineBall) {
    const speedPresets = {
      slow: { duration: 1950, pause: 550, label: 'LASSABB TEMPÓ · TECHNIKA' },
      medium: { duration: 1250, pause: 340, label: 'KÖZEPES TEMPÓ · RITMUS' },
      fast: { duration: 760, pause: 210, label: 'GYORS TEMPÓ · REAKCIÓ' }
    };

    let currentSpeed = 'medium';
    let rep = 1;
    let cycleStart = performance.now();
    let landedThisCycle = false;

    machineSpeedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const speedKey = btn.dataset.machineSpeed;
        if (!speedPresets[speedKey]) return;
        currentSpeed = speedKey;
        cycleStart = performance.now();
        landedThisCycle = false;
        machineSpeedBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (machineSpeedLabel) {
          machineSpeedLabel.textContent = speedPresets[speedKey].label;
        }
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
            const x = inv * inv * 64 + 2 * inv * t * 196 + t * t * 322;
            const y = inv * inv * 122 + 2 * inv * t * 28 + t * t * 142;
            machineBall.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            machineBall.setAttribute('opacity', '1');
            if (machineRipple) machineRipple.setAttribute('opacity', '0');
          } else {
            if (!landedThisCycle) {
              landedThisCycle = true;
              rep = rep >= 100 ? 1 : rep + 1;
              if (machineRepCount) {
                machineRepCount.textContent = String(rep).padStart(3, '0');
              }
            }
            const pt = (elapsed - cfg.duration) / cfg.pause;
            machineBall.setAttribute('opacity', String(Math.max(0, 1 - pt * 1.4).toFixed(2)));
            if (machineRipple) {
              machineRipple.setAttribute('rx', String((8 + pt * 26).toFixed(1)));
              machineRipple.setAttribute('ry', String((2.5 + pt * 7.5).toFixed(1)));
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
     8. TESTIMONIALS CAROUSEL
  ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prevReview');
  const nextBtn = document.getElementById('nextReview');
  const reviewCounter = document.getElementById('reviewCounter');
  const reviewProgress = document.getElementById('reviewProgress');
  let activeSlide = 0;

  function showSlide(index) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === activeSlide));

    if (reviewCounter) {
      reviewCounter.textContent = `0${activeSlide + 1} / 0${slides.length}`;
    }
    if (reviewProgress) {
      reviewProgress.style.width = `${((activeSlide + 1) / slides.length) * 100}%`;
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(activeSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(activeSlide + 1));

  let autoCarousel = setInterval(() => {
    if (!document.hidden) showSlide(activeSlide + 1);
  }, 6800);

  const stage = document.getElementById('testimonialStage');
  if (stage) {
    stage.addEventListener('mouseenter', () => clearInterval(autoCarousel));
    stage.addEventListener('mouseleave', () => {
      autoCarousel = setInterval(() => {
        if (!document.hidden) showSlide(activeSlide + 1);
      }, 6800);
    });
  }

  /* ------------------------------------------------------------------------
     9. INTERACTIVE BOOKING FORM + PROGRAM PRE-SELECTION + CONFETTI
  ------------------------------------------------------------------------ */
  const choiceGroups = document.querySelectorAll('.choice-pills');
  const inputLevel = document.getElementById('inputLevel');
  const inputProgram = document.getElementById('inputProgram');

  function setChoiceValue(groupName, value) {
    const group = document.querySelector(`.choice-pills[data-choice-group="${groupName}"]`);
    if (!group) return;
    group.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.value === value);
    });
    if (groupName === 'level' && inputLevel) inputLevel.value = value;
    if (groupName === 'program' && inputProgram) inputProgram.value = value;
  }

  choiceGroups.forEach((group) => {
    const groupName = group.dataset.choiceGroup;
    group.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => setChoiceValue(groupName, btn.dataset.value));
    });
  });

  // Program cards pre-select program in contact form
  document.querySelectorAll('[data-select-program]').forEach((cta) => {
    cta.addEventListener('click', () => {
      setChoiceValue('program', cta.dataset.selectProgram);
    });
  });

  // Tennis-themed celebration burst on form submit
  function launchTennisConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#D4F238', '#F6F2EA', '#CE5F45', '#A8E61D'];
    const bits = Array.from({ length: 42 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 6.5;
      return {
        x: w / 2,
        y: h * 0.36,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        r: 3 + Math.random() * 4.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      };
    });

    function drawBurst() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const b of bits) {
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.16;
        b.life -= 0.016;
        if (b.life > 0) {
          alive = true;
          ctx.globalAlpha = Math.max(0, b.life);
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = b.color;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(drawBurst);
      else ctx.clearRect(0, 0, w, h);
    }

    requestAnimationFrame(drawBurst);
  }

  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const formError = document.getElementById('formError');
  const successSummary = document.getElementById('successSummary');
  const resetBookingBtn = document.getElementById('resetBookingBtn');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inputName').value.trim();
      const contact = document.getElementById('inputContact').value.trim();
      const level = inputLevel ? inputLevel.value : '';
      const program = inputProgram ? inputProgram.value : '';

      if (!name || !contact) {
        if (formError) {
          formError.textContent = 'Kérlek, add meg a neved és egy elérhetőséget (e-mail vagy telefonszám).';
        }
        return;
      }

      if (formError) formError.textContent = '';

      if (successSummary) {
        successSummary.textContent = `Kedves ${name}! Rögzítettük a teszt megkeresésedet (${program} · ${level}). Hamarosan jelentkezem a(z) ${contact} elérhetőségen!`;
      }

      bookingForm.hidden = true;
      if (bookingSuccess) bookingSuccess.hidden = false;
      launchTennisConfetti();
    });
  }

  if (resetBookingBtn && bookingForm && bookingSuccess) {
    resetBookingBtn.addEventListener('click', () => {
      bookingForm.reset();
      setChoiceValue('level', 'Teljesen kezdő');
      setChoiceValue('program', 'Egyéni oktatás');
      bookingSuccess.hidden = true;
      bookingForm.hidden = false;
    });
  }
})();
