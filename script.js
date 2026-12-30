/* ==========================================================================
   ANDI TENISZ — CSAPÓ ANDREA TENISZEDZŐ
   Bilingual (HU / EN), Scroll Progress, Reveals, Ball Machine & Gallery
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     0. BILINGUAL I18N (HU / EN)
  ------------------------------------------------------------------------ */
  const translations = {
    hu: {
      pageTitle: 'Tenisz Hajdúszoboszlón – Csapó Andrea Teniszedző | ANDI TENISZ',
      brandClub: 'ANDI TENISZ',
      brandName: 'CSAPÓ ANDREA',
      brandRole: 'TENISZEDZŐ',
      navAbout: 'Rólam',
      navPricing: 'Árlista',
      mobilePricing: 'Edzések & Árlista',
      navGallery: 'Galéria',
      navContact: 'Kapcsolat',
      heroEyebrow: 'ANDI TENISZ · HAJDÚSZOBOSZLÓ',
      heroTitle1: 'Tenisz Hajdúszoboszlón –',
      heroTitle2: '<em>női edzővel,</em> minden korosztálynak',
      heroLead: '<strong>Csapó Andrea</strong> vagyok, tenisz sportedző. Női edzőként, közel 20 év versenyzői tapasztalattal várom a teniszezni vágyó gyermekeket és felnőtteket egyéni és csoportos edzéseken Hajdúszoboszlón.',
      heroCtaPrices: 'Árlista megtekintése',
      heroCtaContact: 'Kapcsolat',
      portraitName: 'Csapó Andrea',
      portraitRole: 'Tenisz sportedző · Hajdúszoboszló',
      aboutTag1: 'BEMUTATKOZÁS',
      aboutTitle: 'A tenisz számomra több mint sport: <em>szenvedély,</em> folyamatos fejlődés és életforma.',
      aboutP1: 'Közel 20 év versenyzői tapasztalat áll mögöttem: fiatalon országos versenyeken szerepeltem, később pedig a felnőtt női I. osztályban is játszottam. A versenysport mellett tenisz sportedzői képesítést szereztem.',
      aboutP2: 'A sport megtanított a kitartásra, a fegyelemre, a koncentrációra és a mentális felkészültség fontosságára — ezeket az értékeket edzőként is továbbadom tanítványaimnak.',
      aboutP3: 'Gyermekekkel és felnőttekkel egyaránt foglalkozom. Szeretettel várlak akkor is, ha most ismerkedsz a tenisszel, ha szabadidős, amatőr szinten játszanál, vagy ha kisebb csoportban szeretsz sportolni. Hiszek a türelmes, személyre szabott oktatásban — nálam a kezdő lépések és a közös játék öröme éppolyan fontos, mint a folyamatos fejlődés.',
      statYearsUnit: 'év',
      stat1Label: 'versenyzői tapasztalat',
      stat2Num: 'I. osztály',
      stat2Label: 'felnőtt női & országos múlt',
      stat3Num: 'Sportedző',
      stat3Label: 'gyermek & felnőtt oktatás',
      pricingTag: 'ÁRLISTA',
      pricingTitle: 'Edzések és <em>árak.</em>',
      machineBadge: 'ÚJDONSÁG!',
      machineMeta: 'ADOGATÓGÉPES OKTATÁS',
      machineTitle: 'Adogatógépes teniszoktatás',
      machineDesc1: 'Az adogatógép segítségével ugyanazt a labdát akár <strong>100 alkalommal</strong> is megütheted — mindig pontosan ugyanarra a helyre kapod. A sebességet közösen állítjuk be, így lassabb és gyorsabb tempóban is gyakorolhatsz.',
      machineDesc2: 'Ez lehetőséget ad arra, hogy alaposan megfigyeljük és javítsuk az ütőmozdulataidat. <strong>Én végig melletted leszek, figyelem a technikádat és segítek a fejlődésben!</strong>',
      machineUnit: '/ 60 perc (+ pályadíj)',
      machineRepLabel: 'ISMÉTLÉS',
      speedSlow: 'Lassabb',
      speedMedium: 'Közepes',
      speedFast: 'Gyors',
      speedSlowLabel: 'LASSABB TEMPÓ',
      speedMediumLabel: 'KÖZEPES TEMPÓ',
      speedFastLabel: 'GYORS TEMPÓ',
      card1Title: 'Egyéni teniszoktatás',
      meta60Min: '60 PERC',
      card1Row1: 'Egyéni edzés',
      card1Row2: 'Egyéni edzés adogatógéppel',
      card2Title: 'Felnőtt csoportos oktatás',
      meta2to4: '2–4 FŐ',
      card2Row: '2–4 fő esetén',
      card2Price: '8 000 Ft / fő / alkalom',
      card2Note: 'Pályadíj a résztvevők között megosztva.',
      card3Title: 'Gyermek csoportos oktatás',
      meta2to6: '2–6 FŐ',
      tier2: '2 fő',
      tier2Price: '4 000 Ft / fő',
      tier3: '3 fő',
      tier3Price: '3 500 Ft / fő',
      tier4: '4 fő',
      tier4Price: '3 000 Ft / fő',
      tier56: '5–6 fő',
      tier56Price: '2 500 Ft / fő',
      card4Title: '„Első ütések” csomag',
      card4Badge: '4 ALKALOM · KEZDŐKNEK',
      card4Winter: 'Téli ár · 2027.04.01-ig',
      card4Spring: 'Április 1-től',
      card4Note: 'Tartalmazza a 4 oktatást, az ütőt, a labdákat, a pályahasználatot és az adogatógép használatát.',
      passesTitle: 'Edzésbérletek',
      passesMeta: '5 / 10 ALKALOM',
      pass5: '5 alkalmas bérlet',
      pass10: '10 alkalmas bérlet',
      price7000: '7 000 Ft',
      price8000: '8 000 Ft',
      price33000: '33 000 Ft',
      price65000: '65 000 Ft',
      price49990: '49 990 Ft',
      price39990: '39 990 Ft',
      courtFeeTitle: 'Pályadíj',
      courtFeeMeta: 'KÜLÖN FIZETENDŐ',
      courtWinter: 'Téli pályadíj',
      courtWinterPrice: '7 000 Ft / alkalom',
      courtSummer: 'Nyári pályadíj',
      courtSummerPrice: '4 000 Ft / alkalom',
      courtFeeNote: 'A pályadíj az oktatási díjon felül fizetendő, csoportos edzésnél a résztvevők között megosztva.',
      galleryTag1: 'GALÉRIA',
      galleryTag2: 'EDZÉSEINK',
      galleryTitle: 'Pillanatok a <em>pályáról.</em>',
      galleryHint: 'Kattints bármelyik képre a nagyításhoz',
      contactTag: 'KAPCSOLAT',
      contactTitle: 'Találkozzunk a <em>pályán!</em>',
      contactLead: 'Találkozzunk a pályán, és hozzuk ki együtt a legtöbbet a játékból! <strong>Várlak szeretettel Hajdúszoboszlón</strong> — írj vagy hívj bátran időpont-egyeztetéshez!',
      contactCoachLabel: 'TENISZEDZŐ',
      contactCoachVal: 'Csapó Andrea · Sportedző',
      contactLocLabel: 'HELYSZÍN',
      contactLocVal: 'Hajdúszoboszló, József Attila u. 25.',
      contactPhoneLabel: 'TELEFON',
      mapTag: 'PÁLYA · TÉRKÉP',
      mapTitle: 'Hol találod a pályát?',
      mapAddress: '4200 Hajdúszoboszló, József Attila utca 25. (a Termál Hotel mögött)',
      mapNote: 'Szabadtéri salakpályák és téli fedett sátor, a Termál Hotel mögött.',
      mapBtn: 'Útvonaltervezés',
      footerTagline: 'Fejlődj, játssz, élvezd a teniszt!',
      footerCopy: '© 2026 Csapó Andrea · Teniszedző · Hajdúszoboszló',
      footerTop: 'Vissza a tetejére ↑'
    },
    en: {
      pageTitle: 'Tennis in Hajdúszoboszló – Andrea Csapó Tennis Coach | ANDI TENNIS',
      brandClub: 'ANDI TENNIS',
      brandName: 'ANDREA CSAPÓ',
      brandRole: 'TENNIS COACH',
      navAbout: 'About',
      navPricing: 'Pricing',
      mobilePricing: 'Lessons & Pricing',
      navGallery: 'Gallery',
      navContact: 'Contact',
      heroEyebrow: 'ANDI TENNIS · HAJDÚSZOBOSZLÓ',
      heroTitle1: 'Tennis in Hajdúszoboszló –',
      heroTitle2: '<em>female coaching</em> for all ages',
      heroLead: 'Hi, I’m <strong>Andrea Csapó</strong>, a certified female tennis coach with nearly 20 years of competitive experience. I offer private and group tennis lessons for kids and adults in Hajdúszoboszló.',
      heroCtaPrices: 'View Pricing',
      heroCtaContact: 'Get in Touch',
      portraitName: 'Andrea Csapó',
      portraitRole: 'Certified Tennis Coach · Hajdúszoboszló',
      aboutTag1: 'ABOUT ME',
      aboutTitle: 'For me, tennis is more than a sport — it’s a <em>passion,</em> a journey of growth, and a way of life.',
      aboutP1: 'With nearly 20 years of competitive tennis behind me, I played national junior tournaments growing up before competing in Hungary’s top women’s league (1st Division). Alongside my playing career, I became a certified tennis coach.',
      aboutP2: 'Tennis has taught me perseverance, discipline, focus, and mental resilience — values I love sharing with my students every time we step onto the court.',
      aboutP3: 'I coach both kids and adults of every level — whether you’re picking up a racquet for the very first time, playing recreationally, or looking for a fun small-group session. My teaching is patient and tailored to you, because enjoying the game and feeling confident matter just as much as steady progress.',
      statYearsUnit: 'yrs',
      stat1Label: 'competitive experience',
      stat2Num: '1st Division',
      stat2Label: 'national & top-league career',
      stat3Num: 'Certified',
      stat3Label: 'coach for kids & adults',
      pricingTag: 'PRICING',
      pricingTitle: 'Lessons &amp; <em>pricing.</em>',
      machineBadge: 'NEW',
      machineMeta: 'BALL MACHINE SESSIONS',
      machineTitle: 'Ball Machine Training',
      machineDesc1: 'Hit the exact same shot up to <strong>100 times in a row</strong>, fed to the same spot every time. We dial in the pace together — slower to lock in technique, or faster to sharpen rhythm and reflexes.',
      machineDesc2: 'Focused repetition makes it easy to spot small details and refine your swing. <strong>I’ll be right beside you the whole time, guiding your form and helping your game grow.</strong>',
      machineUnit: '/ 60 min (+ court fee)',
      machineRepLabel: 'REPS',
      speedSlow: 'Slow',
      speedMedium: 'Medium',
      speedFast: 'Fast',
      speedSlowLabel: 'SLOW PACE',
      speedMediumLabel: 'MEDIUM PACE',
      speedFastLabel: 'FAST PACE',
      card1Title: 'Private Lessons',
      meta60Min: '60 MIN',
      card1Row1: 'Private lesson',
      card1Row2: 'Private lesson with ball machine',
      card2Title: 'Adult Group Lessons',
      meta2to4: '2–4 PLAYERS',
      card2Row: 'For 2–4 players',
      card2Price: '8,000 HUF / player',
      card2Note: 'Court fee is split equally among players.',
      card3Title: 'Kids Group Lessons',
      meta2to6: '2–6 KIDS',
      tier2: '2 kids',
      tier2Price: '4,000 HUF / child',
      tier3: '3 kids',
      tier3Price: '3,500 HUF / child',
      tier4: '4 kids',
      tier4Price: '3,000 HUF / child',
      tier56: '5–6 kids',
      tier56Price: '2,500 HUF / child',
      card4Title: '“First Strokes” Starter Pack',
      card4Badge: '4 SESSIONS · BEGINNERS',
      card4Winter: 'Winter rate · until Apr 1, 2027',
      card4Spring: 'From April 1',
      card4Note: 'All-inclusive: 4 lessons, racquet, balls, court rental, and ball machine included.',
      passesTitle: 'Multi-Session Passes',
      passesMeta: '5 OR 10 LESSONS',
      pass5: '5-lesson pass',
      pass10: '10-lesson pass',
      price7000: '7,000 HUF',
      price8000: '8,000 HUF',
      price33000: '33,000 HUF',
      price65000: '65,000 HUF',
      price49990: '49,990 HUF',
      price39990: '39,990 HUF',
      courtFeeTitle: 'Court Fee',
      courtFeeMeta: 'PAID SEPARATELY',
      courtWinter: 'Winter court fee',
      courtWinterPrice: '7,000 HUF / session',
      courtSummer: 'Summer court fee',
      courtSummerPrice: '4,000 HUF / session',
      courtFeeNote: 'Court rental is paid separately on top of coaching fees and split equally for group sessions.',
      galleryTag1: 'GALLERY',
      galleryTag2: 'OUR SESSIONS',
      galleryTitle: 'Moments <em>on court.</em>',
      galleryHint: 'Click any photo to enlarge',
      contactTag: 'CONTACT',
      contactTitle: 'See you <em>on court!</em>',
      contactLead: 'Ready to step onto the court and take your game further? <strong>Come play in Hajdúszoboszló</strong> — send me an email or give me a call to book your session.',
      contactCoachLabel: 'COACH',
      contactCoachVal: 'Andrea Csapó · Certified Coach',
      contactLocLabel: 'LOCATION',
      contactLocVal: '25 József Attila St, Hajdúszoboszló',
      contactPhoneLabel: 'PHONE',
      mapTag: 'COURT · MAP',
      mapTitle: 'Find the courts',
      mapAddress: '25 József Attila St, 4200 Hajdúszoboszló (behind the Thermal Hotel)',
      mapNote: 'Outdoor clay courts and winter indoor dome, right behind Hungarospa Thermal Hotel.',
      mapBtn: 'Get Directions',
      footerTagline: 'Improve, play, and enjoy the game!',
      footerCopy: '© 2026 Andrea Csapó · Tennis Coach · Hajdúszoboszló',
      footerTop: 'Back to top ↑'
    }
  };

  let currentLang = 'hu';
  let currentSpeed = 'medium';
  const langBtns = document.querySelectorAll('[data-lang-btn]');
  const machineSpeedLabel = document.getElementById('machineSpeedLabel');

  function updateMachineSpeedText() {
    if (!machineSpeedLabel) return;
    const dict = translations[currentLang] || translations.hu;
    const map = {
      slow: dict.speedSlowLabel,
      medium: dict.speedMediumLabel,
      fast: dict.speedFastLabel
    };
    machineSpeedLabel.textContent = map[currentSpeed] || dict.speedMediumLabel;
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.hu;
    currentLang = lang === 'en' ? 'en' : 'hu';
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.dataset.langBtn === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateMachineSpeedText();

    try {
      localStorage.setItem('andi-tenisz-lang', currentLang);
    } catch (_) {
      // ignore storage errors in restricted contexts
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
  });

  try {
    const saved = localStorage.getItem('andi-tenisz-lang');
    if (saved === 'en' || saved === 'hu') applyLanguage(saved);
  } catch (_) {
    // default Hungarian
  }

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
  const machineSpeedBtns = document.querySelectorAll('[data-machine-speed]');

  if (machineViz && machineBall) {
    const speedPresets = {
      slow: { duration: 1950, pause: 550 },
      medium: { duration: 1250, pause: 340 },
      fast: { duration: 760, pause: 210 }
    };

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
        updateMachineSpeedText();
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
     4. MINIMALIST EDITORIAL GALLERY RAIL & NON-WRAPPING LIGHTBOX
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

    // Smooth mouse-drag scrolling on desktop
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

    // Non-wrapping Lightbox viewer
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
