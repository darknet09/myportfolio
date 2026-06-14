/* =========================================
   BISHAL KAR PORTFOLIO — script.js
   ========================================= */

/* ---- Loader ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    startHeroAnimations();
  }, 1200);
});

/* ---- AOS Init ---- */
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
});

/* ---- GSAP Hero Animations ---- */
function startHeroAnimations() {
  gsap.from('.hero-eyebrow', { opacity: 0, y: 30, duration: 0.6, delay: 0.1 });
  gsap.from('.hero-name',    { opacity: 0, y: 40, duration: 0.7, delay: 0.3 });
  gsap.from('.hero-typing-wrap', { opacity: 0, y: 30, duration: 0.6, delay: 0.55 });
  gsap.from('.hero-btns',    { opacity: 0, y: 20, duration: 0.6, delay: 0.75 });
  gsap.from('.hero-scroll-hint', { opacity: 0, x: 20, duration: 0.5, delay: 1.0 });
}

/* ---- Typing Animation ---- */
const phrases = ['Data Analyst', 'Future Product Manager', 'Problem Solver', 'CSE Student'];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typingEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      return setTimeout(type, 2200);
    }
  } else {
    typingEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      return setTimeout(type, 400);
    }
  }
  setTimeout(type, deleting ? 55 : 90);
}
setTimeout(type, 1800);

/* ---- Sidebar Toggle (Mobile) ---- */
const hamburger = document.getElementById('hamburger');
const sidebar   = document.getElementById('sidebar');
const overlay   = document.getElementById('sidebarOverlay');
const closeBtn  = document.getElementById('sidebarClose');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('active');
  hamburger.classList.add('open');
}
function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
  hamburger.classList.remove('open');
}

hamburger.addEventListener('click', () => sidebar.classList.contains('open') ? closeSidebar() : openSidebar());
overlay.addEventListener('click', closeSidebar);
closeBtn.addEventListener('click', closeSidebar);

/* ---- Active Nav on Scroll ---- */
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

/* ---- Nav Click → smooth scroll + close mobile sidebar ---- */
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      closeSidebar();
    }
  });
});

/* ---- Hero Button smooth scroll ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ---- Education Bar Animation ---- */
const eduFills = document.querySelectorAll('.edu-fill');
const eduObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      eduObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
eduFills.forEach(f => eduObserver.observe(f));

/* ---- Feedback Submit → Google Sheets ---- */
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwm32UMaFKZweNFyf_0Dx84AN8uneMNDVtEy69SAOz3vwIBkrx1_r_-XpYN1c1E7QpP/exec';

document.getElementById('submitFeedback').addEventListener('click', async () => {
  const name     = document.getElementById('feedName').value.trim();
  const feedback = document.getElementById('feedMsg').value.trim();

  document.getElementById('feedName').style.borderColor = name     ? '' : 'rgba(200,90,90,0.5)';
  document.getElementById('feedMsg').style.borderColor  = feedback ? '' : 'rgba(200,90,90,0.5)';
  if (!name || !feedback) return;

  const btn = document.getElementById('submitFeedback');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Sending...';

  try {
    await fetch(SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, feedback })
    });

    document.getElementById('feedName').value = '';
    document.getElementById('feedMsg').value  = '';
    document.getElementById('successMsg').classList.add('show');
    setTimeout(() => document.getElementById('successMsg').classList.remove('show'), 4000);
  } catch (err) {
    alert('Something went wrong. Please try again.');
  } finally {
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Send Feedback';
  }
});

/* ---- Subtle Parallax on Hero BG ---- */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroBg  = document.querySelector('.hero-bg-img');
  if (heroBg && scrollY < window.innerHeight) {
    heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.2}px)`;
  }
});

/* ---- Skill card hover GSAP ripple ---- */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, { y: -8, duration: 0.3, ease: 'power2.out' });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
  });
});