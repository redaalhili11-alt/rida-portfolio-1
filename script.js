/* ================================================================
   RIDA ALHILI — Visual Upgrade v2
   Lenis smooth scroll + GSAP ScrollTrigger + Magnetic + Zoom 1.25x
   ================================================================ */

(function loadLenis() {
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js';
  s.onload = boot;
  s.onerror = () => init(); // fallback
  document.head.appendChild(s);
})();

let lenis = null;

function boot() {
  lenis = new Lenis({
    duration: 1.35,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.85,
    touchMultiplier: 1.8,
  });
  function rafLoop(time) { lenis.raf(time); requestAnimationFrame(rafLoop); }
  requestAnimationFrame(rafLoop);
  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  init();
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => { if (!lenis) init(); }, 900);
});

function init() {
  lucide.createIcons();
  initThreeJS();
  initCursor();
  initNavbar();
  initHeroGSAP();
  initScrollReveal();
  initParallax();
  initImageZoom();
  initMagneticBtns();
  initTimelineScrub();
  initTypewriter();
  initVanillaTilt();
  initMobileMenu();
  initSmoothScrollLinks();
}

/* ── THREE.JS ─────────────────────────────────────────────────── */
function initThreeJS() {
  const container = document.getElementById('canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  function makeCloud(count, spread, size, opacity, palette) {
    const pos = new Float32Array(count*3), col = new Float32Array(count*3);
    for (let i=0; i<count; i++) {
      pos[i*3]=(Math.random()-.5)*spread; pos[i*3+1]=(Math.random()-.5)*spread; pos[i*3+2]=(Math.random()-.5)*spread;
      const c=palette[Math.floor(Math.random()*palette.length)];
      col[i*3]=c[0]; col[i*3+1]=c[1]; col[i*3+2]=c[2];
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
    geo.setAttribute('color',new THREE.BufferAttribute(col,3));
    const mat=new THREE.PointsMaterial({size,vertexColors:true,transparent:true,opacity,sizeAttenuation:true});
    return new THREE.Points(geo,mat);
  }

  const c1=makeCloud(170,16,.022,.5,[[0,.83,1],[.49,.23,.93],[.98,.45,.09]]);
  const c2=makeCloud(60,8,.04,.22,[[0,.9,.8],[.6,.2,1]]);
  scene.add(c1,c2);
  camera.position.z=4.5;

  let mx=0,my=0,tx=0,ty=0,heroVis=true;
  document.addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-.5)*.6;my=(e.clientY/innerHeight-.5)*.6;});
  const heroEl=document.getElementById('home');
  if(heroEl&&typeof IntersectionObserver!=='undefined'){
    new IntersectionObserver(([e])=>{heroVis=e.isIntersecting;}).observe(heroEl);
  }
  (function animate(){
    requestAnimationFrame(animate);
    if(!heroVis)return;
    tx+=(mx-tx)*.025; ty+=(my-ty)*.025;
    c1.rotation.y+=.0006+tx*.012; c1.rotation.x+=.0003+ty*.012;
    c2.rotation.y-=.001; c2.rotation.z+=.0005;
    renderer.render(scene,camera);
  })();
  window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
}

/* ── CURSOR ───────────────────────────────────────────────────── */
function initCursor() {
  const dot=document.getElementById('cursorDot'),ring=document.getElementById('cursorRing');
  if(!dot||!ring||window.matchMedia('(pointer:coarse)').matches)return;
  let dx=0,dy=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{dx=e.clientX;dy=e.clientY;});
  (function loop(){rx+=(dx-rx)*.13;ry+=(dy-ry)*.13;dot.style.transform=`translate(${dx}px,${dy}px) translate(-50%,-50%)`;ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;requestAnimationFrame(loop);})();
  document.querySelectorAll('a,button,[onclick],.cert-row,.exp-img-item').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hovering'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hovering'));
  });
}

/* ── NAVBAR ───────────────────────────────────────────────────── */
function initNavbar() {
  const nav=document.getElementById('navbar');
  if(!nav)return;
  const upd=()=>{
    const s=window.scrollY>60;
    nav.style.background=s?'rgba(3,7,18,.95)':'rgba(3,7,18,.6)';
    nav.style.boxShadow=s?'0 4px 40px rgba(0,0,0,.35)':'none';
  };
  window.addEventListener('scroll',upd,{passive:true});
  const secs=[...document.querySelectorAll('section[id]')];
  const links=[...document.querySelectorAll('.nav-link')];
  window.addEventListener('scroll',()=>{
    const cur=secs.reduce((a,s)=>window.scrollY>=s.offsetTop-120?s.id:a,'');
    links.forEach(l=>l.style.color=l.getAttribute('href')==='#'+cur?'#fff':'');
  },{passive:true});
}

/* ── HERO GSAP ────────────────────────────────────────────────── */
function initHeroGSAP() {
  if(typeof gsap==='undefined')return;
  gsap.registerPlugin(ScrollTrigger);
  const tl=gsap.timeline({defaults:{ease:'expo.out'},delay:.2});
  tl.fromTo('.hero-badge',{opacity:0,y:24},{opacity:1,y:0,duration:.8})
    .fromTo('.hero-title',{opacity:0,y:56,skewY:2},{opacity:1,y:0,skewY:0,duration:1},'-=.45')
    .fromTo('.hero-content > div.text-xl',{opacity:0,y:20},{opacity:1,y:0,duration:.6},'-=.5')
    .fromTo('.hero-content > p',{opacity:0,y:20},{opacity:1,y:0,duration:.6},'-=.4')
    .fromTo('.cta-primary,.cta-secondary',{opacity:0,y:22,scale:.96},{opacity:1,y:0,scale:1,duration:.6,stagger:.12},'-=.35')
    .fromTo('.social-btn',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.5,stagger:.08},'-=.25')
    .fromTo('.hero-image',{opacity:0,x:60,scale:.92},{opacity:1,x:0,scale:1,duration:1.1},'-=.9')
    .fromTo('.float-badge',{opacity:0,scale:.75},{opacity:1,scale:1,duration:.55,stagger:.18},'-=.5')
    .fromTo('.scroll-indicator',{opacity:0},{opacity:1,duration:.5},'-=.2');

  gsap.to('.hero-orb',{y:-80,scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:1.4}});
  gsap.to('.hero-img-wrapper',{y:40,scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:1}});
}

/* ── SCROLL REVEAL ────────────────────────────────────────────── */
function initScrollReveal() {
  if(typeof gsap==='undefined'){
    const io=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});
    },{threshold:.1,rootMargin:'0px 0px -50px 0px'});
    document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el=>io.observe(el));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll('.reveal-up').forEach(el=>{
    const delay=parseFloat(el.style.getPropertyValue('--delay')||'0')/1000;
    gsap.fromTo(el,{opacity:0,y:55},{opacity:1,y:0,duration:.85,delay,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none none'}});
  });
  document.querySelectorAll('.reveal-left').forEach(el=>{
    gsap.fromTo(el,{opacity:0,x:-50},{opacity:1,x:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'}});
  });
  document.querySelectorAll('.reveal-right').forEach(el=>{
    gsap.fromTo(el,{opacity:0,x:50},{opacity:1,x:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'}});
  });
  document.querySelectorAll('.skill-card').forEach((card,i)=>{
    gsap.fromTo(card,{opacity:0,y:60,scale:.96},{opacity:1,y:0,scale:1,duration:.8,delay:i*.13,ease:'back.out(1.4)',scrollTrigger:{trigger:card,start:'top 88%',toggleActions:'play none none none'}});
  });
  document.querySelectorAll('.proj-card').forEach((card,i)=>{
    gsap.fromTo(card,{opacity:0,y:70,rotateX:8},{opacity:1,y:0,rotateX:0,duration:.9,delay:i*.12,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%',toggleActions:'play none none none'}});
  });
  document.querySelectorAll('.activity-card').forEach((card,i)=>{
    gsap.fromTo(card,{opacity:0,y:50},{opacity:1,y:0,duration:.8,delay:i*.1,ease:'power2.out',scrollTrigger:{trigger:card,start:'top 88%',toggleActions:'play none none none'}});
  });
  document.querySelectorAll('.cert-row').forEach((row,i)=>{
    gsap.fromTo(row,{opacity:0,x:-30},{opacity:1,x:0,duration:.6,delay:i*.08,ease:'power2.out',scrollTrigger:{trigger:row,start:'top 90%',toggleActions:'play none none none'}});
  });
}

/* ── PARALLAX ─────────────────────────────────────────────────── */
function initParallax() {
  if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined')return;
  gsap.to('.about-frame',{y:-30,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:1.2}});
  document.querySelectorAll('.section-glow-blob').forEach((blob,i)=>{
    gsap.to(blob,{y:i%2===0?-60:60,x:i%2===0?20:-20,ease:'none',scrollTrigger:{trigger:blob.parentElement,start:'top bottom',end:'bottom top',scrub:2}});
  });
  document.querySelectorAll('.activity-img').forEach(img=>{
    gsap.fromTo(img,{y:-20},{y:20,ease:'none',scrollTrigger:{trigger:img.closest('.activity-card'),start:'top bottom',end:'bottom top',scrub:1.5}});
  });
  gsap.to('.hero-grid',{y:100,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:1}});
}

/* ── IMAGE ZOOM 1.25× (hover + touch) ───────────────────────── */
function initImageZoom() {
  const SCALE  = 'scale(1.25)';
  const RESET  = 'scale(1)';
  const TRANS  = 'transform .55s cubic-bezier(.25,.46,.45,.94)';

  // containers whose child <img> should zoom
  const containerSels = ['.exp-img-item','.activity-img-box','.about-frame'];
  containerSels.forEach(sel=>{
    document.querySelectorAll(sel).forEach(wrap=>{
      const img = wrap.querySelector('img');
      if(!img)return;
      img.style.transition = TRANS;
      wrap.style.overflow  = 'hidden';
      const on  = ()=>{ img.style.transition=TRANS; img.style.transform=SCALE; };
      const off = ()=>{ img.style.transition=TRANS; img.style.transform=RESET; };
      wrap.addEventListener('mouseenter',on);
      wrap.addEventListener('mouseleave',off);
      wrap.addEventListener('touchstart',()=>{ on(); setTimeout(off,700); },{passive:true});
    });
  });

  // hero image wrapper itself
  const heroWrap = document.querySelector('.hero-img-wrapper');
  if(heroWrap){
    const hi = heroWrap.querySelector('img');
    if(hi){
      hi.style.transition=TRANS;
      heroWrap.addEventListener('mouseenter',()=>{hi.style.transition=TRANS;hi.style.transform=SCALE;});
      heroWrap.addEventListener('mouseleave',()=>{hi.style.transition=TRANS;hi.style.transform=RESET;});
      heroWrap.addEventListener('touchstart',()=>{hi.style.transition=TRANS;hi.style.transform=SCALE;setTimeout(()=>{hi.style.transform=RESET;},700);},{passive:true});
    }
  }
}

/* ── MAGNETIC BUTTONS ─────────────────────────────────────────── */
function initMagneticBtns() {
  if(window.matchMedia('(pointer:coarse)').matches)return;
  document.querySelectorAll('.cta-primary,.cta-secondary,.nav-cta,.social-btn').forEach(btn=>{
    btn.addEventListener('mousemove',e=>{
      const r=btn.getBoundingClientRect();
      btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.22}px)`;
    });
    btn.addEventListener('mouseleave',()=>{
      btn.style.transition='transform .5s cubic-bezier(.25,.46,.45,.94)';
      btn.style.transform='translate(0,0)';
      setTimeout(()=>btn.style.transition='',500);
    });
  });
}

/* ── TIMELINE SCRUB ───────────────────────────────────────────── */
function initTimelineScrub() {
  const line=document.getElementById('timelineLine');
  if(!line)return;
  if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'){
    gsap.fromTo(line,{height:0},{height:'100%',ease:'none',scrollTrigger:{trigger:'.timeline-wrap',start:'top 80%',end:'bottom 20%',scrub:1}});
  } else {
    const io=new IntersectionObserver(([e])=>{
      if(e.isIntersecting){line.style.height=document.querySelector('.timeline-wrap')?.scrollHeight+'px';io.disconnect();}
    },{threshold:.1});
    const sec=document.getElementById('experience');
    if(sec)io.observe(sec);
  }
}

/* ── TYPEWRITER ───────────────────────────────────────────────── */
function initTypewriter() {
  const texts=['Supply Chain & Operations','Lean & TPM Specialist','Data-Driven Engineer','Industrial Engineering Student'];
  let ti=0,ci=0,del=false;
  const el=document.getElementById('typing-text');
  if(!el)return;
  function type(){
    const cur=texts[ti];
    el.textContent=del?cur.slice(0,--ci):cur.slice(0,++ci);
    let spd=del?38:88;
    if(!del&&ci===cur.length){spd=2200;del=true;}
    else if(del&&ci===0){del=false;ti=(ti+1)%texts.length;spd=420;}
    setTimeout(type,spd);
  }
  setTimeout(type,1300);
}

/* ── VANILLA TILT ─────────────────────────────────────────────── */
function initVanillaTilt() {
  if(typeof VanillaTilt==='undefined')return;
  VanillaTilt.init(document.querySelectorAll('[data-tilt]'),{max:9,speed:450,glare:true,'max-glare':.1});
}

/* ── MOBILE MENU ──────────────────────────────────────────────── */
function initMobileMenu() {
  const btn=document.getElementById('mobile-menu-btn'),menu=document.getElementById('mobile-menu'),ham=document.getElementById('hamburger');
  if(!btn||!menu)return;
  btn.addEventListener('click',()=>{menu.classList.toggle('hidden');ham?.classList.toggle('open');});
}

/* ── SMOOTH SCROLL LINKS ──────────────────────────────────────── */
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      e.preventDefault();
      const target=document.querySelector(a.getAttribute('href'));
      if(!target)return;
      if(lenis)lenis.scrollTo(target,{offset:-80,duration:1.4});
      else target.scrollIntoView({behavior:'smooth',block:'start'});
      document.getElementById('mobile-menu')?.classList.add('hidden');
      document.getElementById('hamburger')?.classList.remove('open');
    });
  });
}

/* ── PDF MODAL ────────────────────────────────────────────────── */
function openPdf(pdfUrl,title){
  const modal=document.getElementById('pdfModal'),viewer=document.getElementById('pdfViewer'),titleEl=document.getElementById('pdfTitle');
  if(!modal||!viewer)return;
  viewer.src=pdfUrl;
  if(titleEl)titleEl.innerHTML=`<i data-lucide="file-text" class="w-4 h-4" style="color:var(--primary)"></i>${title}`;
  lucide.createIcons();
  modal.classList.remove('hidden');modal.classList.add('flex');
  document.body.style.overflow='hidden';
  if(lenis)lenis.stop();
  const box=modal.querySelector('.modal-box');
  if(box&&typeof gsap!=='undefined')gsap.fromTo(box,{scale:.92,opacity:0,y:24},{scale:1,opacity:1,y:0,duration:.4,ease:'back.out(1.5)'});
}
function closePdf(){
  const modal=document.getElementById('pdfModal'),viewer=document.getElementById('pdfViewer');
  if(!modal)return;
  const box=modal.querySelector('.modal-box');
  const done=()=>{modal.classList.add('hidden');modal.classList.remove('flex');if(viewer)viewer.src='';document.body.style.overflow='';if(lenis)lenis.start();};
  if(box&&typeof gsap!=='undefined')gsap.to(box,{scale:.92,opacity:0,y:20,duration:.28,ease:'power2.in',onComplete:done});
  else done();
}

/* ── LIGHTBOX ─────────────────────────────────────────────────── */
function openLightbox(src){
  const lb=document.getElementById('lightbox'),img=document.getElementById('lightbox-img');
  if(!lb||!img)return;
  img.src=src;lb.classList.remove('hidden');lb.classList.add('flex');
  document.body.style.overflow='hidden';if(lenis)lenis.stop();
  img.style.opacity='0';img.style.transform='scale(.85)';
  setTimeout(()=>{img.style.transition='opacity .4s ease,transform .45s cubic-bezier(.34,1.56,.64,1)';img.style.opacity='1';img.style.transform='scale(1)';},30);
}
function closeLightbox(){
  const lb=document.getElementById('lightbox'),img=document.getElementById('lightbox-img');
  if(!lb||!img)return;
  img.style.transition='opacity .3s ease,transform .3s ease';img.style.opacity='0';img.style.transform='scale(.88)';
  setTimeout(()=>{lb.classList.add('hidden');lb.classList.remove('flex');img.src='';document.body.style.overflow='';if(lenis)lenis.start();},300);
}

document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePdf();closeLightbox();}});
