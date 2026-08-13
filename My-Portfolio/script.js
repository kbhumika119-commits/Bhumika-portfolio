/* =========================================================
   1. THEME TOGGLE (light / dark) — persisted with localStorage
========================================================= */
const themeToggle = document.querySelector('.js-theme-toggle');
const toggleLabel = document.querySelector('.js-toggle-label');

function applyTheme(isLight) {
  document.body.classList.toggle('light-mode', isLight);
  toggleLabel.textContent = isLight ? 'LIGHT' : 'DARK';
}

// On load: respect saved preference
const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'light');

themeToggle.addEventListener('click', () => {
  const isLight = !document.body.classList.contains('light-mode');
  applyTheme(isLight);
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

/* =========================================================
   2. MOBILE NAV TOGGLE
========================================================= */
const hamburger = document.querySelector('.js-hamburger');
const navLinksWrap = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksWrap.classList.toggle('open');
});

// close mobile menu after clicking a link
document.querySelectorAll('.js-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksWrap.classList.remove('open');
  });
});

/* =========================================================
   3. NAVBAR SCROLL STATE + ACTIVE LINK HIGHLIGHT
========================================================= */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.js-nav-link');
const backToTop = document.querySelector('.js-back-to-top');

window.addEventListener('scroll', () => {
  // navbar shrink/blur after scrolling past hero
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // back-to-top button visibility
  backToTop.classList.toggle('show', window.scrollY > 500);

  // highlight active nav link based on scroll position
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   4. HERO TYPING EFFECT
========================================================= */
const typedEl = document.querySelector('.js-role');
const roles = ['Frontend Developer',
  'Python Developer',
  'Creative Web Designer',
  'Graphic Designer',
  'Video Editor'];
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400); // pause at full word
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

/* =========================================================
   5. SCROLL REVEAL (Intersection Observer)
   Fades/slides sections in as they enter the viewport.
========================================================= */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* =========================================================
   6. ANIMATED SKILL BARS
   Fill width only once the skills section scrolls into view.
========================================================= */
const skillFills = document.querySelectorAll('.js-skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.value + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* =========================================================
   7. PROJECT FILTERING
========================================================= */
const filterBtns = document.querySelectorAll('.js-filters .filter-btn');
const projectCards = document.querySelectorAll('.js-project-grid .project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const matches = filter === 'all' || card.dataset.category.includes(filter);
      card.classList.toggle('hidden', !matches);
    });
  });
});

/* =========================================================
   8. CONTACT FORM VALIDATION (client-side only)
========================================================= */
const form = document.querySelector('.js-contact-form');
const formStatus = document.querySelector('.js-form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  form.querySelectorAll('.form-row').forEach(row => {
    const input = row.querySelector('input, textarea');
    const errorEl = row.querySelector('.js-error');
    row.classList.remove('error');
    errorEl.textContent = '';

    if (!input.value.trim()) {
      row.classList.add('error');
      errorEl.textContent = 'This field is required.';
      isValid = false;
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      row.classList.add('error');
      errorEl.textContent = 'Enter a valid email address.';
      isValid = false;
    }
  });

  if (isValid) {
    formStatus.textContent = 'Message sent — thanks for reaching out!';
    form.reset();
  } else {
    formStatus.textContent = '';
  }
});