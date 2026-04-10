/* ============================================================
   RIDA ALHILI PORTFOLIO — AWWWARDS ANIMATION LAYER
   animations.js — Modular animation system
   Built on top of existing design. Never modifies layout/content.
   
   Architecture:
   1. Lenis smooth scroll engine
   2. GSAP + ScrollTrigger orchestration
   3. Hero cinematic reveal (character split + parallax)
   4. Image clip-path reveals
   5. Staggered content sections
   6. Magnetic buttons
   7. Smart navbar (blur + shrink)
   8. Mouse parallax on hero image
   9. Cursor trailer enhancement
   10. Section transition fades
   11. Mobile-aware (heavy effects disabled < 768px)
   ============================================================ */

/* ─────────────────────────────────────────────────────
   UTILITY — isMobile check
   Disables heavy animations on small screens for perf
───────────────────────────────────────────────────── */
const isMobile = () => window.innerWidth < 768;

/* ─────────────────────────────────────────────────────
   1. LENIS SMOOTH SCROLL ENGINE
   Creates buttery inertia scroll; synced to GSAP ticker
   so ScrollTrigger stays frame-perfect.
───────────────────────────────────────────────────── */
function initLenis() {
  // Lenis is loaded via CDN in index.html
  if (typeof Lenis === 'undefined') return null;

  const lenis = new Lenis({
    duration: 1.25,          // scroll inertia — longer = silkier
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
    direction: 'vertical',
    smooth: true,
    smoothTouch: false,      // native on mobile
    touchMultiplier: 2,
  });

  // Sync Lenis RAF with GSAP ticker so ScrollTrigger stays accurate
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Expose globally so smooth-scroll links work
  window.lenisInstance = lenis;

  // Re-wire anchor links to use Lenis scrollTo
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80, duration: 1.4 });
      // close mobile menu
      const mobileMenu = document.getElementById('mobile-menu');
      const hamburger = document.getElementById('hamburger');
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        if (hamburger) hamburger.classList.remove('open');
      }
    });
  });

  return lenis;
}

/* ─────────────────────────────────────────────────────
   2. TEXT SPLIT — Hero title character reveal
   Wraps each character in a span for staggered animation.
   Only targets .anim-split elements.
───────────────────────────────────────────────────── */
function splitTextChars(element) {
  const text = element.innerHTML;
  // Preserve HTML tags (like <br> and <span>) — only split text nodes
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue.trim()) textNodes.push(node);
  }

  textNodes.forEach(textNode => {
    const chars = textNode.nodeValue.split('');
    const fragment = document.createDocumentFragment();
    chars.forEach(char => {
      const span = document.createElement('span');
      span.className = 'anim-char';
      span.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;';
      const inner = document.createElement('span');
      inner.className = 'anim-char-inner';
      inner.style.cssText = 'display:inline-block;will-change:transform,opacity;';
      inner.textContent = char === ' ' ? '\u00A0' : char;
      span.appendChild(inner);
      fragment.appendChild(span);
    });
    textNode.parentNode.replaceChild(fragment, textNode);
  });

  return element.querySelectorAll('.anim-char-inner');
}

/* ─────────────────────────────────────────────────────
   3. HERO CINEMATIC ENTRANCE
   
   Sequence:
   - Badge slides up + fades in
   - Hero title characters cascade up (staggered)
   - Subtitle + paragraph fade in
   - CTA buttons scale in
   - Social buttons pop in
   - Hero image slides left + fades in
   - Float badges bounce in
   - Scroll indicator fades in
   
   Trigger: page load (on DOMContentLoaded, after existing
   initHeroAnimations already ran — we augment, not replace)
───────────────────────────────────────────────────── */
function initCinematicHero() {
  if (typeof gsap === 'undefined') return;

  // The existing hero animations handle the basic reveal.
  // We layer on top with character-level splitting for the title.
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle || isMobile()) return;

  // Wait for existing tl to finish (~2s), then add char layer
  // Actually we'll replace the title animation with a richer version
  // by resetting it and running our own.

  // Mark the title so we know we've processed it
  if (heroTitle.dataset.animSplit) return;
  heroTitle.dataset.animSplit = 'true';

  const chars = splitTextChars(heroTitle);
  if (!chars.length) return;

  // Start chars hidden (translateY 80px)
  gsap.set(chars, { yPercent: 110, opacity: 0 });

  gsap.to(chars, {
    yPercent: 0,
    opacity: 1,
    duration: 0.9,
    ease: 'power4.out',
    stagger: {
      each: 0.022,
      from: 'start',
    },
    delay: 0.4, // slight delay after page load
  });
}

/* ─────────────────────────────────────────────────────
   4. HERO MOUSE PARALLAX
   Hero image + orbs react to cursor position.
   Creates a floating depth effect.
───────────────────────────────────────────────────── */
function initHeroMouseParallax() {
  if (isMobile()) return;

  const heroImage = document.querySelector('.hero-image');
  const floatBadges = document.querySelectorAll('.float-badge');
  const orbs = document.querySelectorAll('.hero-orb');
  if (!heroImage) return;

  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;
  let raf;

  const heroSection = document.getElementById('home');

  heroSection?.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;  // -1 to 1
    mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  heroSection?.addEventListener('mouseleave', () => {
    mouseX = 0;
    mouseY = 0;
  });

  const tick = () => {
    currentX += (mouseX - currentX) * 0.06;
    currentY += (mouseY - currentY) * 0.06;

    // Image moves subtly opposite to cursor (parallax depth)
    gsap.set(heroImage, {
      x: currentX * -14,
      y: currentY * -8,
    });

    // Float badges drift slightly with cursor
    floatBadges.forEach((badge, i) => {
      const factor = i === 0 ? 1 : -0.7;
      gsap.set(badge, {
        x: currentX * 10 * factor,
        y: currentY * 6 * factor,
      });
    });

    // Orbs drift lazily
    orbs.forEach((orb, i) => {
      const f = [0.4, -0.3, 0.2][i] ?? 0.2;
      gsap.set(orb, {
        x: currentX * 20 * f,
        y: currentY * 15 * f,
      });
    });

    raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);
}

/* ─────────────────────────────────────────────────────
   5. IMAGE REVEAL — clip-path sweep
   Every image with class .reveal-img gets a clip-path
   wipe animation when it enters the viewport.
   Applied to: activity images, about photo, exp thumbs
───────────────────────────────────────────────────── */
function initImageReveals() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // About photo — dramatic clip-path reveal from left
  const aboutImg = document.querySelector('.about-frame');
  if (aboutImg) {
    gsap.fromTo(aboutImg,
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.2,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: aboutImg,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  // Activity card images — scale reveal
  gsap.utils.toArray('.activity-img').forEach((img, i) => {
    gsap.fromTo(img,
      { scale: 1.15, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.1,
        ease: 'power3.out',
        delay: (i % 2) * 0.12,
        scrollTrigger: {
          trigger: img,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Experience thumbnail rows — staggered pop-in
  document.querySelectorAll('.exp-gallery-grid').forEach(grid => {
    const items = grid.querySelectorAll('.exp-img-item');
    gsap.fromTo(items,
      { opacity: 0, scale: 0.88, y: 16 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        ease: 'back.out(1.4)',
        stagger: 0.08,
        scrollTrigger: {
          trigger: grid,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/* ─────────────────────────────────────────────────────
   6. STAGGERED SECTION REVEALS
   Adds richer stagger to groups of cards / list items
   that already have reveal-up classes. We supplement
   the existing IntersectionObserver with GSAP stagger.
───────────────────────────────────────────────────── */
function initStaggeredReveals() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Domain cards in About section
  const domainCards = document.querySelectorAll('.domain-card');
  if (domainCards.length) {
    gsap.fromTo(domainCards,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: domainCards[0].parentElement,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  // Certification rows stagger
  const certRows = document.querySelectorAll('.cert-row');
  if (certRows.length) {
    gsap.fromTo(certRows,
      { opacity: 0, x: 30 },
      {
        opacity: 1, x: 0,
        duration: 0.55,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: certRows[0].parentElement,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  // Contact cards
  const contactCards = document.querySelectorAll('.contact-card-item');
  if (contactCards.length) {
    gsap.fromTo(contactCards,
      { opacity: 0, y: 40, scale: 0.94 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.65,
        ease: 'back.out(1.2)',
        stagger: 0.12,
        scrollTrigger: {
          trigger: contactCards[0].parentElement,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  // Section headings — word by word
  document.querySelectorAll('h3').forEach(heading => {
    if (heading.closest('#home')) return; // skip hero
    if (heading.dataset.animDone) return;
    heading.dataset.animDone = 'true';

    gsap.fromTo(heading,
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/* ─────────────────────────────────────────────────────
   7. MAGNETIC BUTTONS
   Buttons drift toward cursor on hover, snap back on leave.
   Applied to: .cta-primary, .cta-secondary, .nav-cta,
               .cv-dl-btn, .social-btn
───────────────────────────────────────────────────── */
function initMagneticButtons() {
  if (isMobile()) return;
  if (typeof gsap === 'undefined') return;

  const magnetTargets = document.querySelectorAll(
    '.cta-primary, .cta-secondary, .nav-cta, .cv-dl-btn, .social-btn'
  );

  magnetTargets.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.30; // strength factor
      const dy = (e.clientY - cy) * 0.30;

      gsap.to(btn, {
        x: dx,
        y: dy,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)',
      });
    });
  });
}

/* ─────────────────────────────────────────────────────
   8. SMART NAVBAR
   Augments existing navbar behavior with:
   - Smooth shrink on scroll
   - Blur intensity increase
   - Logo scale-down animation
   - Backdrop color transition
───────────────────────────────────────────────────── */
function initSmartNavbar() {
  if (typeof gsap === 'undefined') return;

  const nav = document.getElementById('navbar');
  const logoText = nav?.querySelector('.logo-text');
  if (!nav) return;

  // Use ScrollTrigger for precise control
  ScrollTrigger.create({
    start: 'top -60',
    end: 99999,
    onEnter: () => {
      gsap.to(nav, {
        paddingTop: '10px',
        paddingBottom: '10px',
        duration: 0.4,
        ease: 'power2.out',
      });
      if (logoText) {
        gsap.to(logoText, { fontSize: '1.25rem', duration: 0.4, ease: 'power2.out' });
      }
    },
    onLeaveBack: () => {
      gsap.to(nav, {
        paddingTop: '16px',
        paddingBottom: '16px',
        duration: 0.4,
        ease: 'power2.out',
      });
      if (logoText) {
        gsap.to(logoText, { fontSize: '1.5rem', duration: 0.4, ease: 'power2.out' });
      }
    },
  });
}

/* ─────────────────────────────────────────────────────
   9. SCROLL PARALLAX — multi-layer depth
   Section blobs and background grids move at different
   rates as you scroll, creating cinematic depth.
───────────────────────────────────────────────────── */
function initScrollParallax() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (isMobile()) return;

  // Section glow blobs — slow drift
  document.querySelectorAll('.section-glow-blob').forEach(blob => {
    gsap.to(blob, {
      y: -80,
      ease: 'none',
      scrollTrigger: {
        trigger: blob.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      },
    });
  });

  // Hero orb1 parallax (slower)
  const orb1 = document.querySelector('.orb-1');
  if (orb1) {
    gsap.to(orb1, {
      y: -120,
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });
  }

  // Hero orb2 — moves opposite direction
  const orb2 = document.querySelector('.orb-2');
  if (orb2) {
    gsap.to(orb2, {
      y: 80,
      x: -40,
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 2,
      },
    });
  }

  // Hero grid — subtle upward drift
  const heroGrid = document.querySelector('.hero-grid');
  if (heroGrid) {
    gsap.to(heroGrid, {
      y: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }
}

/* ─────────────────────────────────────────────────────
   10. TIMELINE SCRUB ANIMATION
   Replaces the IntersectionObserver-based timeline line
   with a scroll-scrubbed GSAP version that draws the
   line exactly as you scroll through the section.
───────────────────────────────────────────────────── */
function initTimelineScrub() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const line = document.getElementById('timelineLine');
  const timelineWrap = document.querySelector('.timeline-wrap');
  if (!line || !timelineWrap) return;

  // Set initial state
  gsap.set(line, { height: 0 });

  ScrollTrigger.create({
    trigger: timelineWrap,
    start: 'top 70%',
    end: 'bottom 60%',
    scrub: 1.5,
    onUpdate: (self) => {
      const targetH = timelineWrap.scrollHeight * self.progress;
      line.style.height = targetH + 'px';
    },
  });

  // Timeline dot pulse-in on scroll
  document.querySelectorAll('.tl-dot').forEach((dot, i) => {
    gsap.fromTo(dot,
      { scale: 0, opacity: 0 },
      {
        scale: 1, opacity: 1,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: dot,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/* ─────────────────────────────────────────────────────
   11. SECTION ENTRANCE TRANSITIONS
   Each section fades + lifts slightly when entering
   viewport. Creates smooth cross-section flow.
───────────────────────────────────────────────────── */
function initSectionTransitions() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const sections = ['#about', '#experience', '#skills', '#projects', '#activities', '#contact'];

  sections.forEach(sel => {
    const el = document.querySelector(sel);
    if (!el) return;

    gsap.fromTo(el,
      { opacity: 0.3 },
      {
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          end: 'top 60%',
          scrub: false,
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/* ─────────────────────────────────────────────────────
   12. MICRO-INTERACTIONS — hover enhancements
   Adds subtle scale + glow to cards on hover via GSAP
   (CSS transitions already exist; we layer GSAP on top
   for physics-based snapping and glow effects).
───────────────────────────────────────────────────── */
function initMicroInteractions() {
  if (typeof gsap === 'undefined') return;
  if (isMobile()) return;

  // Skill cards — enhance existing tilt with spring scale
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { scale: 1.03, duration: 0.35, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // Project cards — lift with shadow bloom
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -8, scale: 1.02, duration: 0.35, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // Activity cards
  document.querySelectorAll('.activity-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -5, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // Cert rows — slide right spring
  document.querySelectorAll('.cert-row').forEach(row => {
    row.addEventListener('mouseenter', () => {
      gsap.to(row, { x: 6, duration: 0.3, ease: 'power2.out' });
    });
    row.addEventListener('mouseleave', () => {
      gsap.to(row, { x: 0, duration: 0.45, ease: 'elastic.out(1, 0.4)' });
    });
  });

  // Nav links — underline stretch
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', () => {
      gsap.to(link, { scale: 1.04, duration: 0.25, ease: 'power2.out' });
    });
    link.addEventListener('mouseleave', () => {
      gsap.to(link, { scale: 1, duration: 0.35, ease: 'power2.out' });
    });
  });
}

/* ─────────────────────────────────────────────────────
   13. CURSOR TRAIL ENHANCEMENT
   Adds a subtle glowing trail following the cursor,
   separate from the existing dot/ring system.
───────────────────────────────────────────────────── */
function initCursorTrail() {
  if (isMobile()) return;
  if (typeof gsap === 'undefined') return;

  // Create trail dots
  const TRAIL_COUNT = 8;
  const trail = [];

  for (let i = 0; i < TRAIL_COUNT; i++) {
    const dot = document.createElement('div');
    dot.className = 'cursor-trail-dot';
    dot.style.cssText = `
      position: fixed;
      width: ${4 - i * 0.35}px;
      height: ${4 - i * 0.35}px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9990;
      background: var(--primary);
      opacity: ${0.18 - i * 0.018};
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
      will-change: transform;
    `;
    document.body.appendChild(dot);
    trail.push({ el: dot, x: 0, y: 0 });
  }

  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const animateTrail = () => {
    let x = mouseX, y = mouseY;
    trail.forEach((dot, i) => {
      const lerp = 0.45 - i * 0.04;
      dot.x += (x - dot.x) * lerp;
      dot.y += (y - dot.y) * lerp;
      dot.el.style.left = dot.x + 'px';
      dot.el.style.top = dot.y + 'px';
      x = dot.x;
      y = dot.y;
    });
    requestAnimationFrame(animateTrail);
  };
  requestAnimationFrame(animateTrail);
}

/* ─────────────────────────────────────────────────────
   14. SCROLL PROGRESS BAR
   A 1px line at the top of viewport that fills as
   user scrolls — subtle but premium touch.
───────────────────────────────────────────────────── */
function initScrollProgressBar() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress-bar';
  bar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 2px;
    width: 0%;
    background: linear-gradient(90deg, var(--primary), #7c3aed, #f97316);
    z-index: 9999;
    pointer-events: none;
    transform-origin: left;
    box-shadow: 0 0 8px rgba(0, 212, 255, 0.5);
  `;
  document.body.prepend(bar);

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ─────────────────────────────────────────────────────
   15. SKILL LIST ITEM STAGGER
   Skill list items inside .skill-card animate in
   sequentially when the card enters view.
───────────────────────────────────────────────────── */
function initSkillListStagger() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  document.querySelectorAll('.skill-card').forEach(card => {
    const items = card.querySelectorAll('li');
    if (!items.length) return;

    gsap.fromTo(items,
      { opacity: 0, x: -12 },
      {
        opacity: 1,
        x: 0,
        duration: 0.4,
        ease: 'power2.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/* ─────────────────────────────────────────────────────
   16. EXPERIENCE CARDS — accordion-style reveal
   Each exp-card content fades in with a slight slide
   as the timeline scrolls to it.
───────────────────────────────────────────────────── */
function initExperienceReveal() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  document.querySelectorAll('.exp-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, x: 30, scale: 0.98 },
      {
        opacity: 1, x: 0, scale: 1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/* ─────────────────────────────────────────────────────
   MAIN INIT — called after DOMContentLoaded
   Runs all animation systems in correct order.
───────────────────────────────────────────────────── */
function initAnimations() {
  // GSAP plugins must be registered first
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    // Tell ScrollTrigger to use Lenis scroll position
    ScrollTrigger.defaults({ markers: false });
  }

  // 1. Smooth scroll (must be first, before ScrollTrigger)
  const lenis = initLenis();

  // 2. Scroll progress bar
  initScrollProgressBar();

  // 3. Cinematic hero entrance
  initCinematicHero();

  // 4. Mouse parallax on hero
  initHeroMouseParallax();

  // 5. Image reveals
  initImageReveals();

  // 6. Staggered reveals
  initStaggeredReveals();

  // 7. Magnetic buttons
  initMagneticButtons();

  // 8. Smart navbar
  initSmartNavbar();

  // 9. Scroll parallax depth
  initScrollParallax();

  // 10. Timeline scrub
  initTimelineScrub();

  // 11. Section transitions
  initSectionTransitions();

  // 12. Micro-interactions
  initMicroInteractions();

  // 13. Cursor trail
  initCursorTrail();

  // 14. Skill list stagger
  initSkillListStagger();

  // 15. Experience reveal
  initExperienceReveal();

  // Refresh ScrollTrigger after everything is set up
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

/* ─────────────────────────────────────────────────────
   BOOT — wait for DOM + existing script.js to settle
───────────────────────────────────────────────────── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimations);
} else {
  // Small delay so existing GSAP timelines register first
  setTimeout(initAnimations, 80);
}
