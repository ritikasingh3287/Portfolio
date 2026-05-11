/* ═══════════════════════════════════════════════
   RITIKA SINGH — MAGAZINE PORTFOLIO
   script.js
   ═══════════════════════════════════════════════ */

/* ─────────────────────────────
   DARK / LIGHT THEME
───────────────────────────── */
function toggleTheme() {
  const html  = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next  = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('rs-theme', next);
  updateThemeBtn(next);
}

function updateThemeBtn(theme) {
  const icon  = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');
  if (theme === 'dark') {
    icon.textContent  = '☀️';
    label.textContent = 'Light';
  } else {
    icon.textContent  = '☽';
    label.textContent = 'Dark';
  }
}

/* apply saved theme immediately */
(function () {
  const saved = localStorage.getItem('rs-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.addEventListener('DOMContentLoaded', () => updateThemeBtn(saved));
})();


/* ─────────────────────────────
   MOBILE MENU
───────────────────────────── */
function toggleMenu() {
  const menu = document.getElementById('mobMenu');
  menu.classList.toggle('open');
}

function closeMenu() {
  document.getElementById('mobMenu').classList.remove('open');
}

/* close on outside click */
document.addEventListener('click', function (e) {
  const menu = document.getElementById('mobMenu');
  const hamburger = document.getElementById('hamburger');
  if (menu.classList.contains('open') &&
      !menu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});


/* ─────────────────────────────
   ACTIVE NAV LINK ON SCROLL
───────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });


/* ─────────────────────────────
   SCROLL REVEAL
───────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ─────────────────────────────
   CONTACT FORM SUBMIT
───────────────────────────── */
function submitForm(e) {
  e.preventDefault();

  /* simple validation */
  const form = e.target;
  const name  = form.querySelector('input[type="text"]');
  const email = form.querySelector('input[type="email"]');

  if (!name.value.trim() || !email.value.trim()) {
    alert('Please fill in your name and email.');
    return;
  }

  /* show success */
  document.getElementById('formInner').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}


/* ─────────────────────────────
   SMOOTH SCROLL FOR ALL ANCHORS
───────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navHeight = document.getElementById('navbar').offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ─────────────────────────────
   TICKER PAUSE ON HOVER
───────────────────────────── */
const ticker = document.querySelector('.ticker-track');
if (ticker) {
  ticker.addEventListener('mouseenter', () => {
    ticker.style.animationPlayState = 'paused';
  });
  ticker.addEventListener('mouseleave', () => {
    ticker.style.animationPlayState = 'running';
  });
}
