/**
 * ============================================================
 * RIDA ALHILI — PORTFOLIO MAIN JS
 * Technologies: GSAP + ScrollTrigger, Three.js, Lenis
 * ============================================================
 */

/* ============================================================
   1. PRELOADER ANIMATION
   Counts from 0 → 100, reveals portfolio on complete
   ============================================================ */
(function initPreloader() {
  const preloader   = document.getElementById('preloader');
  const fill        = document.querySelector('.preloader__fill');
  const counter     = document.getElementById('preloader-count');
  let   progress    = 0;

  // Animate counter + bar fill
  const countUp = setInterval(() => {
    progress += Math.random() * 4 + 1;
    if (progress >= 100) {
      progress = 100;
      clearInterval(countUp);
      // Once at 100%, run exit animation
      setTimeout(exitPreloader, 300);
    }
    counter.textContent = Math.floor(progress);
    fill.style.transform = `scaleX(${progress / 100})`;
  }, 40);

  function exitPreloader() {
    gsap.to(preloader, {
      yPercent: -100,
      duration: 1.2,
      ease: 'power4.inOut',
      onComplete: () => {
        preloader.style.display = 'none';
        document.body.classList.remove('loading');
        // Trigger hero entrance animations
        runHeroAnimations();
      }
    });
  }
})();

/* ============================================================
   2. LENIS SMOOTH SCROLL (inertia)
   Creates butter-smooth, momentum-based scrolling
   ============================================================ */
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
  direction: 'vertical',
});

// Connect Lenis to GSAP ticker for optimal performance
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ScrollTrigger needs to know about Lenis scroll position
lenis.on('scroll', ScrollTrigger.update);

/* ============================================================
   3. CUSTOM CURSOR
   Tracks mouse with lerp smoothing + context-aware states
   ============================================================ */
(function initCursor() {
  const cursorEl  = document.getElementById('cursor');
  const dot       = cursorEl.querySelector('.cursor__dot');
  const ring      = cursorEl.querySelector('.cursor__ring');
  const label     = document.getElementById('cursor-label');

  let mouseX = 0, mouseY = 0;
  let dotX   = 0, dotY   = 0;
  let ringX  = 0, ringY  = 0;

  // Track raw mouse
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Position label slightly offset
    label.style.left = mouseX + 'px';
    label.style.top  = mouseY + 'px';
  });

  // Lerp animation loop for smooth trailing
  (function cursorLoop() {
    dotX  += (mouseX - dotX)  * 0.92; // dot is fast
    dotY  += (mouseY - dotY)  * 0.92;
    ringX += (mouseX - ringX) * 0.15; // ring lags behind
    ringY += (mouseY - ringY) * 0.15;

    dot.style.left  = dotX  + 'px';
    dot.style.top   = dotY  + 'px';
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';

    requestAnimationFrame(cursorLoop);
  })();

  // Add context states via data-cursor attributes
  document.querySelectorAll('[data-cursor]').forEach((el) => {
    const type = el.dataset.cursor;

    el.addEventListener('mouseenter', () => {
      document.body.classList.remove('cursor-hover','cursor-btn','cursor-view');
      if (type === 'btn')   { document.body.classList.add('cursor-btn'); }
      if (type === 'view')  { document.body.classList.add('cursor-view'); label.textContent = 'View'; }
      if (type === 'link' || type === 'logo' || type === 'email') {
        document.body.classList.add('cursor-hover');
      }
    });

    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover','cursor-btn','cursor-view');
      label.textContent = '';
    });
  });
})();

/* ============================================================
   4. THREE.JS — WEBGL PARTICLE BACKGROUND
   Animated floating particles in the hero section
   ============================================================ */
(function initWebGLParticles() {
  const canvas   = document.getElementById('hero-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  // Create particle geometry
  const PARTICLE_COUNT = 180;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const velocities= new Float32Array(PARTICLE_COUNT * 3);
  const sizes     = new Float32Array(PARTICLE_COUNT);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const i3 = i * 3;
    positions[i3]     = (Math.random() - 0.5) * 20;
    positions[i3 + 1] = (Math.random() - 0.5) * 15;
    positions[i3 + 2] = (Math.random() - 0.5) * 10;

    velocities[i3]     = (Math.random() - 0.5) * 0.003;
    velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
    velocities[i3 + 2] = 0;

    sizes[i] = Math.random() * 3 + 1;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));

  // Particle material — electric blue
  const material = new THREE.PointsMaterial({
    color:       0x0066ff,
    size:        0.04,
    transparent: true,
    opacity:     0.5,
    sizeAttenuation: true,
    blending:    THREE.AdditiveBlending,
    depthWrite:  false,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Connection lines between close particles
  const lineMat = new THREE.LineBasicMaterial({
    color:       0x0066ff,
    transparent: true,
    opacity:     0.06,
    blending:    THREE.AdditiveBlending,
  });

  let linesMesh = null;

  function updateLines() {
    const pos    = geometry.attributes.position.array;
    const verts  = [];
    const thresh = 2.8; // connection distance

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const dx = pos[i*3]   - pos[j*3];
        const dy = pos[i*3+1] - pos[j*3+1];
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < thresh) {
          verts.push(pos[i*3], pos[i*3+1], pos[i*3+2]);
          verts.push(pos[j*3], pos[j*3+1], pos[j*3+2]);
        }
      }
    }

    if (linesMesh) scene.remove(linesMesh);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3));
    linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(linesMesh);
  }

  // Mouse influence on camera
  let targetX = 0, targetY = 0;
  document.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth  - 0.5) * 0.4;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.2;
  });

  let frame = 0;

  function animate() {
    requestAnimationFrame(animate);

    const pos = geometry.attributes.position.array;

    // Move particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3]     += velocities[i3];
      pos[i3 + 1] += velocities[i3 + 1];

      // Wrap around bounds
      if (pos[i3]     >  11) pos[i3]     = -11;
      if (pos[i3]     < -11) pos[i3]     =  11;
      if (pos[i3 + 1] >   8) pos[i3 + 1] =  -8;
      if (pos[i3 + 1] <  -8) pos[i3 + 1] =   8;
    }

    geometry.attributes.position.needsUpdate = true;

    // Update connections every 4 frames (performance)
    if (frame % 4 === 0) updateLines();
    frame++;

    // Smooth camera mouse parallax
    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (-targetY - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    // Slow rotation
    particles.rotation.z += 0.0003;

    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });
})();

/* ============================================================
   5. HERO ENTRANCE ANIMATIONS (runs after preloader)
   Staggers name, tagline, CTA with GSAP
   ============================================================ */
function runHeroAnimations() {

  // Animate hero name words sliding up
  gsap.fromTo('.hero__name-word', {
    yPercent: 110,
    skewX: 5,
  }, {
    yPercent: 0,
    skewX: 0,
    duration: 1.4,
    ease: 'power4.out',
    stagger: 0.12,
  });

  // Eyebrow fade-slide in
  gsap.to('.hero__eyebrow', {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.5,
    ease: 'power3.out',
    from: { y: 20 },
  });

  // Tagline
  gsap.to('.hero__tagline', {
    opacity: 1,
    duration: 1,
    delay: 0.8,
    ease: 'power3.out',
  });

  // CTA
  gsap.to('.hero__cta', {
    opacity: 1,
    duration: 1,
    delay: 1,
    ease: 'power3.out',
  });

  // NAV items
  gsap.fromTo('#nav', {
    yPercent: -100,
    opacity: 0,
  }, {
    yPercent: 0,
    opacity: 1,
    duration: 1.2,
    delay: 0.3,
    ease: 'power4.out',
  });
}

/* ============================================================
   6. NAV SCROLL BEHAVIOR
   Adds .scrolled class for compact padding
   ============================================================ */
(function initNav() {
  const nav     = document.getElementById('nav');
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen  = false;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  });

  // Hamburger toggle
  menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);

    // Animate hamburger → X
    const spans = menuBtn.querySelectorAll('span');
    if (menuOpen) {
      gsap.to(spans[0], { rotate: 45,  y: 6,  duration: 0.4, ease: 'power3.out' });
      gsap.to(spans[1], { rotate: -45, y: -6, duration: 0.4, ease: 'power3.out' });
    } else {
      gsap.to(spans, { rotate: 0, y: 0, duration: 0.4, ease: 'power3.out' });
    }
  });

  // Close on link click
  document.querySelectorAll('.mobile-menu__link').forEach((link) => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      const spans = menuBtn.querySelectorAll('span');
      gsap.to(spans, { rotate: 0, y: 0, duration: 0.4, ease: 'power3.out' });
    });
  });
})();

/* ============================================================
   7. GSAP SCROLLTRIGGER — SECTION ANIMATIONS
   Each section has its own scroll-triggered animation
   ============================================================ */
(function initScrollAnimations() {

  /* --- Section labels fade in --- */
  gsap.utils.toArray('.section-label').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => el.classList.add('visible'),
    });
  });

  /* --- Generic reveal blocks --- */
  gsap.utils.toArray('.reveal-block').forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        setTimeout(() => el.classList.add('visible'), i * 80);
      },
    });
  });

  /* --- About heading character reveal --- */
  gsap.utils.toArray('.split-text').forEach((el) => {
    // Simple line-by-line reveal
    gsap.fromTo(el, {
      opacity: 0,
      y: 60,
    }, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
      }
    });
  });

  /* --- About image parallax (moves at different speed) --- */
  gsap.to('.about__image', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: {
      trigger: '#about',
      start:  'top bottom',
      end:    'bottom top',
      scrub:  true,
    }
  });

  /* --- Projects stagger in --- */
  gsap.utils.toArray('.project').forEach((el, i) => {
    gsap.fromTo(el, {
      opacity: 0,
      y: 50,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      },
      delay: i * 0.07,
    });
  });

  /* --- Skills bars animate when in view --- */
  gsap.utils.toArray('.skill-item').forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        setTimeout(() => el.classList.add('visible'), i * 100);
      },
    });
  });

  /* --- Timeline items slide in --- */
  gsap.utils.toArray('.timeline__item').forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        setTimeout(() => el.classList.add('visible'), i * 120);
      },
    });
  });

  /* --- Counter animation (about stats) --- */
  gsap.utils.toArray('.stat__num').forEach((el) => {
    const target = parseInt(el.dataset.target);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.fromTo({ val: 0 }, { val: target }, {
          duration: 1.8,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = Math.round(this.targets()[0].val);
          }
        });
      }
    });
  });

  /* --- Contact heading parallax --- */
  gsap.to('.contact__bg-text', {
    yPercent: -30,
    ease: 'none',
    scrollTrigger: {
      trigger: '#contact',
      start:  'top bottom',
      end:    'bottom top',
      scrub:  true,
    }
  });

  /* --- Contact links stagger --- */
  gsap.utils.toArray('.contact__link').forEach((el, i) => {
    gsap.fromTo(el, {
      opacity: 0,
      x: -30,
    }, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: i * 0.1,
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
      }
    });
  });

})();

/* ============================================================
   8. PROJECT IMAGE DISTORTION ON HOVER
   Uses CSS clip-path transitions + slight skew for impact
   ============================================================ */
(function initProjectHover() {
  document.querySelectorAll('.project').forEach((project) => {
    const img = project.querySelector('.project__image');
    if (!img) return;

    project.addEventListener('mouseenter', () => {
      gsap.to(img, { scale: 1.03, skewX: 1, duration: 0.6, ease: 'power2.out' });
    });

    project.addEventListener('mouseleave', () => {
      gsap.to(img, { scale: 1, skewX: 0, duration: 0.6, ease: 'power2.out' });
    });

    // Parallax inside image on mousemove
    project.addEventListener('mousemove', (e) => {
      const rect = project.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width  - 0.5;
      const relY = (e.clientY - rect.top)  / rect.height - 0.5;
      gsap.to(img, {
        x: relX * 15,
        y: relY * 10,
        duration: 0.8,
        ease: 'power2.out',
      });
    });

    project.addEventListener('mouseleave', () => {
      gsap.to(img, { x: 0, y: 0, duration: 0.6, ease: 'power2.out' });
    });
  });
})();

/* ============================================================
   9. ABOUT IMAGE DISTORTION (canvas-based CSS filter trick)
   On hover — adds chromatic aberration-style filter
   ============================================================ */
(function initImageDistortion() {
  const imgWrap = document.querySelector('.about__image-wrap');
  const img     = document.querySelector('.about__image');
  if (!imgWrap || !img) return;

  imgWrap.addEventListener('mouseenter', () => {
    gsap.to(img, {
      filter: 'saturate(1.3) contrast(1.1) brightness(1.05)',
      duration: 0.6,
      ease: 'power2.out',
    });
  });

  imgWrap.addEventListener('mouseleave', () => {
    gsap.to(img, {
      filter: 'grayscale(20%) contrast(1.05)',
      duration: 0.6,
      ease: 'power2.out',
    });
  });

  // Subtle parallax on mouse move within the image
  imgWrap.addEventListener('mousemove', (e) => {
    const rect = imgWrap.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width  - 0.5;
    const relY = (e.clientY - rect.top)  / rect.height - 0.5;
    gsap.to(img, {
      x: relX * 20,
      y: relY * 12,
      scale: 1.06,
      duration: 0.9,
      ease: 'power2.out',
    });
  });

  imgWrap.addEventListener('mouseleave', () => {
    gsap.to(img, {
      x: 0, y: 0, scale: 1.05,
      duration: 0.6,
      ease: 'power2.out',
    });
  });
})();

/* ============================================================
   10. MICRO-INTERACTIONS — interest tags / orbit tags hover glow
   ============================================================ */
(function initMicroInteractions() {

  // Magnetic effect on buttons
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width  / 2) * 0.25;
      const relY = (e.clientY - rect.top  - rect.height / 2) * 0.25;
      gsap.to(btn, { x: relX, y: relY, duration: 0.4, ease: 'power2.out' });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // Stagger orbit tags on section scroll
  ScrollTrigger.create({
    trigger: '.skills__orbit',
    start: 'top 85%',
    onEnter: () => {
      gsap.fromTo('.orbit__tag', {
        opacity: 0,
        y: 20,
        scale: 0.9,
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.07,
        duration: 0.6,
        ease: 'back.out(1.5)',
      });
    }
  });

  // Interest tags stagger
  ScrollTrigger.create({
    trigger: '.about__interests',
    start: 'top 88%',
    onEnter: () => {
      gsap.fromTo('.interest-tag', {
        opacity: 0,
        scale: 0.85,
      }, {
        opacity: 1,
        scale: 1,
        stagger: 0.06,
        duration: 0.5,
        ease: 'back.out(1.7)',
      });
    }
  });

})();

/* ============================================================
   11. PAGE TRANSITION OVERLAY
   Thin blue bar sweeps across the screen on internal link clicks
   ============================================================ */
(function initPageTransitions() {

  // Create overlay element
  const overlay = document.createElement('div');
  overlay.id = 'page-transition';
  Object.assign(overlay.style, {
    position: 'fixed',
    inset: '0',
    background: 'var(--blue)',
    zIndex: '9990',
    transformOrigin: 'left',
    transform: 'scaleX(0)',
    pointerEvents: 'none',
  });
  document.body.appendChild(overlay);

  // Intercept anchor clicks for smooth cross-section transitions
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      // Sweep in
      gsap.timeline()
        .to(overlay, { scaleX: 1, duration: 0.45, ease: 'power4.in' })
        .call(() => {
          lenis.scrollTo(target, { immediate: true });
        })
        .to(overlay, {
          scaleX: 0,
          transformOrigin: 'right',
          duration: 0.45,
          ease: 'power4.out',
          delay: 0.1,
        });
    });
  });
})();

/* ============================================================
   12. PARALLAX — hero content on scroll
   Slowly translates hero text as user scrolls
   ============================================================ */
gsap.to('.hero__content', {
  yPercent: 18,
  ease: 'none',
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end:   'bottom top',
    scrub: true,
  }
});

/* ============================================================
   13. WORK SECTION — horizontal scroll hint text
   Subtle floating label near the heading
   ============================================================ */
gsap.fromTo('.work__heading', {
  x: -30,
  opacity: 0,
}, {
  x: 0,
  opacity: 1,
  duration: 1.2,
  ease: 'power4.out',
  scrollTrigger: {
    trigger: '.work__heading',
    start: 'top 80%',
  }
});

/* ============================================================
   PERFORMANCE: Cleanup & refresh on window resize
   ============================================================ */
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});
