/* ============ GOLDEN THREAD CURSOR ============ */
(function () {
  const cursor   = document.getElementById('cursor');
  const hoverEls = () => document.querySelectorAll(
    'a, button, .lb-item, .svc-card, .faq-q, input, textarea, select'
  );

  let mouseX = -200, mouseY = -200;
  let posX   = -200, posY   = -200;

  // Smooth lag follow — the slight delay reads as silk
  (function tick() {
    posX += (mouseX - posX) * 0.10;
    posY += (mouseY - posY) * 0.10;
    cursor.style.left = posX + 'px';
    cursor.style.top  = posY + 'px';
    requestAnimationFrame(tick);
  })();

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Hover
  function bindHover() {
    hoverEls().forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }
  bindHover();

  // Click compress
  window.addEventListener('mousedown', () => {
    cursor.classList.add('click');
    setTimeout(() => cursor.classList.remove('click'), 180);
  });

  // Hide on leave
  document.addEventListener('mouseleave', () => cursor.classList.add('hidden'));
  document.addEventListener('mouseenter', () => cursor.classList.remove('hidden'));
})();


/* ============ NAVBAR ============ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });

/* ============ MOBILE MENU ============ */
function openMob() {
  document.getElementById('mobMenu').classList.add('open');
  document.getElementById('mobOverlay').classList.add('show');
}

function closeMob() {
  document.getElementById('mobMenu').classList.remove('open');
  document.getElementById('mobOverlay').classList.remove('show');
}

/* ============ MARQUEE BUILD ============ */
(function () {
  const items = ['Bridal', 'Editorial', 'Reception', 'Engagement', 'Pre-Wedding', 'Destination', 'Saree Draping', 'Party Glam', 'Bridal Trials', 'Airbrush'];
  const track = document.getElementById('marqueeTrack');
  let html = '';
  for (let r = 0; r < 4; r++) {
    items.forEach(t => {
      html += `<span class="marquee-item">${t}</span><span class="marquee-item marquee-dot">·</span>`;
    });
  }
  track.innerHTML = html;
})();

/* ============ INTERSECTION OBSERVER ============ */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      e.target.querySelectorAll('[data-target]').forEach(startCounter);
    }
  });
}, { threshold: .14 });

document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

/* ============ COUNTER ANIMATION ============ */
function startCounter(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = '1';
  const target = +el.dataset.target;
  const isDecimal = el.dataset.decimal === 'true';
  const suffix = el.dataset.suffix || '';
  const dur = 1800;
  const t0 = performance.now();

  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = Math.floor(ease * target);
    el.textContent = isDecimal ? (val / 10).toFixed(1) + suffix : val + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ============ FAQ ACCORDION ============ */
function toggleFaq(btn) {
  const item = btn.parentElement;
  const ans = item.querySelector('.faq-a');
  const inner = item.querySelector('.faq-a-inner');
  const isOpen = item.classList.contains('open');

  // close all
  document.querySelectorAll('.faq-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-a').style.maxHeight = '0';
  });

  if (!isOpen) {
    item.classList.add('open');
    ans.style.maxHeight = inner.scrollHeight + 32 + 'px';
  }
}

/* ============ FORM SUBMIT ============ */
document.getElementById('formSubmit').addEventListener('click', function (e) {
  e.preventDefault();
  this.textContent = '✓ Enquiry Sent!';
  this.style.background = '#5a8a5a';
  setTimeout(() => {
    this.textContent = 'Send Enquiry →';
    this.style.background = '';
  }, 3500);
});

/* ============ THREE.JS 3D HERO OBJECT ============ */
(function () {
  const canvas = document.getElementById('hero-canvas');
  const W = canvas.offsetWidth, H = canvas.offsetHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W, H);
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
  cam.position.set(0, 0, 7);

  // Rose petal geometry (lathe)
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const x = Math.sin(t * Math.PI) * 0.9 * (1 - t * 0.4);
    const y = t * 3.5 - 1.75;
    pts.push(new THREE.Vector2(x, y));
  }
  const petal1Geo = new THREE.LatheGeometry(pts, 28);

  // Materials
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xb8945a,
    metalness: 0.92,
    roughness: 0.08,
    emissive: 0xb8945a,
    emissiveIntensity: 0.04,
  });
  const roseMat = new THREE.MeshStandardMaterial({
    color: 0xd4a08a,
    metalness: 0.7,
    roughness: 0.2,
    emissive: 0xc4927a,
    emissiveIntensity: 0.06,
    transparent: true,
    opacity: 0.92,
  });

  // Main central petal
  const petal1 = new THREE.Mesh(petal1Geo, goldMat);
  scene.add(petal1);

  // Orbit petals
  const orbitGroup = new THREE.Group();
  const smallPts = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const x = Math.sin(t * Math.PI) * 0.55 * (1 - t * 0.3);
    const y = t * 2.2 - 1.1;
    smallPts.push(new THREE.Vector2(x, y));
  }
  const smallPetalGeo = new THREE.LatheGeometry(smallPts, 20);
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Mesh(smallPetalGeo, roseMat);
    const angle = (i / 5) * Math.PI * 2;
    p.position.set(Math.cos(angle) * 1.6, Math.sin(angle) * 0.3, Math.sin(angle) * 1.4);
    p.rotation.z = angle + Math.PI / 2;
    p.rotation.x = Math.PI / 8;
    p.scale.set(0.55, 0.55, 0.55);
    orbitGroup.add(p);
  }
  scene.add(orbitGroup);

  // Floating gem (icosahedron)
  const gemGeo = new THREE.IcosahedronGeometry(0.22, 1);
  const gemMat = new THREE.MeshStandardMaterial({
    color: 0xfaf0e0,
    metalness: 0.4,
    roughness: 0.02,
    emissive: 0xc4927a,
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0.88,
  });
  const gem = new THREE.Mesh(gemGeo, gemMat);
  gem.position.set(1.1, 1.4, 0.3);
  scene.add(gem);

  // Orbiting ring
  const ringGeo = new THREE.TorusGeometry(1.85, 0.022, 16, 80);
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xd4af7a, metalness: 0.95, roughness: 0.05 });
  const torusRing = new THREE.Mesh(ringGeo, ringMat);
  torusRing.rotation.x = Math.PI / 2.5;
  scene.add(torusRing);

  // Lighting
  scene.add(new THREE.AmbientLight(0xfaf6f0, 0.4));
  const keyLight = new THREE.PointLight(0xb8945a, 4, 20);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);
  const fillLight = new THREE.PointLight(0xc4927a, 2.5, 18);
  fillLight.position.set(-3, -2, 4);
  scene.add(fillLight);
  const rimLight = new THREE.PointLight(0xffffff, 1.5, 15);
  rimLight.position.set(0, 5, 2);
  scene.add(rimLight);

  let t = 0;
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / innerWidth - .5) * .5;
    mouseY = (e.clientY / innerHeight - .5) * .3;
  });

  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;
    petal1.rotation.y = t * 0.4 + mouseX * 0.6;
    petal1.rotation.x = Math.sin(t * 0.3) * 0.18 + mouseY * 0.4;
    petal1.position.y = Math.sin(t * 0.7) * 0.18;
    orbitGroup.rotation.y = t * 0.55;
    orbitGroup.rotation.x = Math.sin(t * 0.4) * 0.12 + mouseY * 0.3;
    gem.rotation.x = t * 1.1;
    gem.rotation.y = t * 0.8;
    gem.position.y = 1.4 + Math.sin(t * 1.2) * 0.2;
    torusRing.rotation.z = t * 0.25;
    torusRing.rotation.y = t * 0.15;
    renderer.render(scene, cam);
  }
  animate();

  window.addEventListener('resize', () => {
    const W = canvas.offsetWidth, H = canvas.offsetHeight;
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
    renderer.setSize(W, H);
  });
})();


/* ============ LOADER ============ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 1800);
});