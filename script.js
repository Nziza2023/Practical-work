/* ============================================================
   WANDERLUST RWANDA — Global JavaScript
   Features:
     1. Responsive Hamburger Menu
     2. Contact Form Validation
     3. Real-time Clock & Dynamic Greeting
   ============================================================ */

/* ---- 1. HAMBURGER MENU ---- */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    }
  });

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
}

/* ---- 2. CONTACT FORM VALIDATION ---- */
function initFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const rules = {
    name:    { required: true, minLength: 2, label: 'Full name' },
    email:   { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, label: 'Email' },
    phone:   { required: false, pattern: /^[+\d\s\-()]{7,15}$/, label: 'Phone' },
    subject: { required: true, minLength: 4, label: 'Subject' },
    message: { required: true, minLength: 10, label: 'Message' },
  };

  function validateField(id) {
    const field = document.getElementById(id);
    if (!field) return true;
    const rule   = rules[id];
    const val    = field.value.trim();
    const errEl  = document.getElementById(id + 'Error');
    let   error  = '';

    if (rule.required && !val) {
      error = `${rule.label} is required.`;
    } else if (val && rule.minLength && val.length < rule.minLength) {
      error = `${rule.label} must be at least ${rule.minLength} characters.`;
    } else if (val && rule.pattern && !rule.pattern.test(val)) {
      error = `Please enter a valid ${rule.label.toLowerCase()}.`;
    }

    field.classList.toggle('error', !!error);
    if (errEl) {
      errEl.textContent = error;
      errEl.classList.toggle('visible', !!error);
    }
    return !error;
  }

  // Live validation on blur
  Object.keys(rules).forEach(id => {
    const field = document.getElementById(id);
    if (field) {
      field.addEventListener('blur',  () => validateField(id));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(id);
      });
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = Object.keys(rules).map(id => validateField(id)).every(Boolean);
    if (valid) {
      const success = document.getElementById('formSuccess');
      form.style.display = 'none';
      if (success) success.style.display = 'block';
    } else {
      // Focus first error field
      const firstErr = form.querySelector('.error');
      if (firstErr) firstErr.focus();
    }
  });
}

/* ---- 3. REAL-TIME CLOCK & DYNAMIC GREETING ---- */
function initClock() {
  const clockEl    = document.getElementById('clockTime');
  const greetEl    = document.getElementById('greeting');
  const dateEl     = document.getElementById('clockDate');

  if (!clockEl) return;

  function getGreeting(h) {
    if (h >= 5  && h < 12) return '🌤 Good morning, traveller!';
    if (h >= 12 && h < 17) return '☀️ Good afternoon, traveller!';
    if (h >= 17 && h < 21) return '🌆 Good evening, traveller!';
    return '🌙 Good night, traveller!';
  }

  function updateClock() {
    const now   = new Date();
    const h     = now.getHours();
    const m     = String(now.getMinutes()).padStart(2, '0');
    const s     = String(now.getSeconds()).padStart(2, '0');
    const ampm  = h >= 12 ? 'PM' : 'AM';
    const h12   = h % 12 || 12;

    if (clockEl)  clockEl.textContent  = `${h12}:${m}:${s} ${ampm}`;
    if (greetEl)  greetEl.textContent  = getGreeting(h);
    if (dateEl)   dateEl.textContent   = now.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* ---- NAVBAR SCROLL EFFECT ---- */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  });
}

/* ---- ACTIVE NAV LINK ---- */
function setActiveNavLink() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

/* ---- IMAGE GALLERY LIGHTBOX (Gallery page) ---- */
function initGallery() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.style.cssText = `
    display:none; position:fixed; inset:0; z-index:9999;
    background:rgba(0,0,0,0.92); align-items:center;
    justify-content:center; padding:1rem;
  `;
  overlay.innerHTML = `
    <button id="lbClose" aria-label="Close" style="position:absolute;top:20px;right:28px;
      background:none;border:none;color:#fff;font-size:2rem;cursor:pointer;">&times;</button>
    <img id="lbImg" src="" alt="" style="max-width:90vw;max-height:88vh;
      border-radius:8px;object-fit:contain;" />
  `;
  document.body.appendChild(overlay);

  items.forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      document.getElementById('lbImg').src = img.src;
      document.getElementById('lbImg').alt = img.alt;
      overlay.style.display = 'flex';
    });
  });

  document.getElementById('lbClose').addEventListener('click', () => {
    overlay.style.display = 'none';
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.style.display = 'none';
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay.style.display = 'none';
  });
}

/* ---- PACKAGE TABS (Packages page) ---- */
function initPackageTabs() {
  const tabs    = document.querySelectorAll('.pkg-tab');
  const panes   = document.querySelectorAll('.pkg-pane');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t  => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

/* ---- COUNTER ANIMATION (About page) ---- */
function initCounters() {
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const end = parseInt(el.dataset.target, 10);
      let   cur = 0;
      const inc = Math.ceil(end / 60);
      const timer = setInterval(() => {
        cur = Math.min(cur + inc, end);
        el.textContent = cur.toLocaleString();
        if (cur >= end) clearInterval(timer);
      }, 25);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(el => observer.observe(el));
}

/* ---- INIT ALL ---- */
document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  initFormValidation();
  initClock();
  initNavbar();
  setActiveNavLink();
  initGallery();
  initPackageTabs();
  initCounters();
});
