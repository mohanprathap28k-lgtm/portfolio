// ==========================================================================
// LOADER
// ==========================================================================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 400);
});

// ==========================================================================
// AOS INIT
// ==========================================================================
if (window.AOS) {
  AOS.init({ duration: 800, once: true, offset: 60, easing: 'ease-out-cubic' });
}

// ==========================================================================
// TYPED.JS
// ==========================================================================
if (window.Typed) {
  new Typed('#typed', {
    strings: [
      'IT Support Engineer',
      'Technical Support Specialist',
      'Help Desk Analyst',
      'PC Hardware Technician',
      'Customer Support Executive',
      'Networking Enthusiast'
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1500,
    loop: true
  });
}

// ==========================================================================
// NAVBAR SCROLL STATE + ACTIVE LINK
// ==========================================================================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

function onScroll() {
  const scrollY = window.scrollY;

  navbar.classList.toggle('scrolled', scrollY > 40);
  backToTop.classList.toggle('visible', scrollY > 500);

  // Scroll progress bar
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + '%';

  // Active section highlight
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ==========================================================================
// MOBILE NAV
// ==========================================================================
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksEl.classList.toggle('open');
});

navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksEl.classList.remove('open');
  });
});

// ==========================================================================
// THEME TOGGLE
// ==========================================================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

function applyTheme(isLight) {
  document.body.classList.toggle('light-theme', isLight);
  themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
applyTheme(false);

themeToggle.addEventListener('click', () => {
  const isLight = !document.body.classList.contains('light-theme');
  applyTheme(isLight);
});

// ==========================================================================
// CURSOR GLOW
// ==========================================================================
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// ==========================================================================
// ANIMATED COUNTERS
// ==========================================================================
const counters = document.querySelectorAll('.counter');
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      counter.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(tick);
      else counter.textContent = target;
    }
    requestAnimationFrame(tick);
  });
}

// ==========================================================================
// SKILL BARS
// ==========================================================================
const barFills = document.querySelectorAll('.bar-fill');
function animateBars() {
  barFills.forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}

// ==========================================================================
// INTERSECTION OBSERVERS
// ==========================================================================
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
  }, { threshold: 0.4 }).observe(heroStats);
}

const barsContainer = document.querySelector('.proficiency-bars');
if (barsContainer) {
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) { animateBars(); obs.disconnect(); }
  }, { threshold: 0.3 }).observe(barsContainer);
}

// ==========================================================================
// NETWORK CANVAS BACKGROUND (signature element — topology motif)
// ==========================================================================
const canvas = document.getElementById('networkCanvas');
const ctx = canvas.getContext('2d');
let nodes = [];
let animId;

function resizeCanvas() {
  const hero = document.querySelector('.hero');
  canvas.width = hero.offsetWidth;
  canvas.height = hero.offsetHeight;
}

function initNodes() {
  const count = window.innerWidth < 768 ? 26 : 46;
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.6 + 1
  }));
}

function drawNetwork() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const maxDist = 150;

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx; a.y += a.vy;
    if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        ctx.strokeStyle = `rgba(59, 130, 246, ${0.18 * (1 - dist / maxDist)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  nodes.forEach(n => {
    ctx.fillStyle = 'rgba(34, 211, 238, 0.55)';
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fill();
  });

  animId = requestAnimationFrame(drawNetwork);
}

function setupCanvas() {
  resizeCanvas();
  initNodes();
  cancelAnimationFrame(animId);
  drawNetwork();
}

if (canvas) {
  setupCanvas();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setupCanvas, 250);
  });
}

// ==========================================================================
// CONTACT FORM
// ==========================================================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in every field.';
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:mohanprathap28k@gmail.com?subject=${subject}&body=${body}`;

    formStatus.textContent = 'Opening your email app to send the message...';
    contactForm.reset();
  });
}
