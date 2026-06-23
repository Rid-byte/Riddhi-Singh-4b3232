/* ==========================================================
   Riddhi Singh — Portfolio Script
   ========================================================== */

'use strict';

/* ----------------------------------------------------------
   LOADER
   ---------------------------------------------------------- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('hidden'), 600);
});

/* ----------------------------------------------------------
   CUSTOM CURSOR
   ---------------------------------------------------------- */
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

let mouseX = 0, mouseY = 0;
let curX   = 0, curY   = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursorDot) {
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  }
});

function animateCursor() {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  if (cursor) {
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
  }
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .pcard, .svc-card, .tcard').forEach(el => {
  el.addEventListener('mouseenter', () => cursor && cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor && cursor.classList.remove('hovered'));
});

/* ----------------------------------------------------------
   NAV — scroll behaviour + active link + mobile menu
   ---------------------------------------------------------- */
const nav       = document.getElementById('nav');
const navBurger = document.getElementById('navBurger');
const navMenu   = document.getElementById('navMenu');
const navLinks  = document.querySelectorAll('.nav__link');

window.addEventListener('scroll', () => {
  nav && nav.classList.toggle('scrolled', window.scrollY > 30);
  highlightActiveLink();
}, { passive: true });

navBurger && navBurger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navBurger.classList.toggle('open', open);
  navBurger.setAttribute('aria-expanded', String(open));
});

// Close mobile menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navBurger && navBurger.classList.remove('open');
    navBurger && navBurger.setAttribute('aria-expanded', 'false');
  });
});

function highlightActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* ----------------------------------------------------------
   TYPED TEXT
   ---------------------------------------------------------- */
const typedEl   = document.getElementById('typedEl');
const phrases   = [
  'REST APIs',
  'Laravel Apps',
  'Backend Systems',
  'E-Commerce Stores',
  'MySQL Databases',
  'Scalable Solutions',
];
let phraseIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];

  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting  = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 55 : 95);
}
typeLoop();

/* ----------------------------------------------------------
   PARTICLE CANVAS
   ---------------------------------------------------------- */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const COUNT   = 70;
  const CONNECT = 120;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function rand(a, b) { return a + Math.random() * (b - a); }

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x:  rand(0, canvas.width),
      y:  rand(0, canvas.height),
      vx: rand(-0.3, 0.3),
      vy: rand(-0.3, 0.3),
      r:  rand(1, 2.5),
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(108,99,255,0.5)';
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108,99,255,${(1 - dist / CONNECT) * 0.25})`;
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ----------------------------------------------------------
   COUNTER ANIMATION
   ---------------------------------------------------------- */
function animateCounters() {
  document.querySelectorAll('.stat__n[data-target]').forEach(el => {
    const target   = +el.dataset.target;
    const duration = 1600;
    const step     = 16;
    const steps    = duration / step;
    let current    = 0;

    const timer = setInterval(() => {
      current += target / steps;
      el.textContent = Math.min(Math.round(current), target);
      if (Math.round(current) >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      }
    }, step);
  });
}

/* ----------------------------------------------------------
   SCROLL ANIMATIONS (IntersectionObserver)
   ---------------------------------------------------------- */
let countersAnimated = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add('visible');

    // Animate skill bars inside this element
    entry.target.querySelectorAll('.skill-bar__fill[data-pct]').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });

    // Trigger counters once when hero stats become visible
    if (!countersAnimated && entry.target.closest('#home')) {
      countersAnimated = true;
      animateCounters();
    }

    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

// Also trigger counters via hero section visibility
const heroSection = document.getElementById('home');
if (heroSection) {
  const heroObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !countersAnimated) {
      countersAnimated = true;
      animateCounters();
    }
  }, { threshold: 0.3 });
  heroObs.observe(heroSection);
}

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Skill bars that are already visible on page load
window.addEventListener('load', () => {
  document.querySelectorAll('.skill-bar__fill[data-pct]').forEach(bar => {
    const card = bar.closest('.skill-card');
    if (card && card.classList.contains('visible')) {
      bar.style.width = bar.dataset.pct + '%';
    }
  });
});

/* ----------------------------------------------------------
   CONTACT FORM
   ---------------------------------------------------------- */
const contactForm   = document.getElementById('contactForm');
const formStatus    = document.getElementById('formStatus');

contactForm && contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');

  // Basic validation
  const name    = contactForm.querySelector('#cName').value.trim();
  const email   = contactForm.querySelector('#cEmail').value.trim();
  const message = contactForm.querySelector('#cMsg').value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    showStatus('Please fill in all required fields.', 'error');
    return;
  }
  if (!emailRe.test(email)) {
    showStatus('Please enter a valid email address.', 'error');
    return;
  }

  // Simulate sending (replace with real endpoint / EmailJS / Formspree)
  btn.disabled      = true;
  btn.textContent   = 'Sending…';
  setTimeout(() => {
    showStatus('Message sent! I\'ll get back to you soon.', 'success');
    contactForm.reset();
    btn.disabled    = false;
    btn.innerHTML   = 'Send Message <svg viewBox="0 0 24 24"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>';
  }, 1400);
});

function showStatus(msg, type) {
  if (!formStatus) return;
  formStatus.textContent = msg;
  formStatus.className   = 'form-status ' + type;
  setTimeout(() => { formStatus.textContent = ''; formStatus.className = 'form-status'; }, 5000);
}
