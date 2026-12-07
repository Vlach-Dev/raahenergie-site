// ===== NAVBAR SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  hamburger.classList.toggle('active', open);
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
}

hamburger.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

// ===== SMOOTH ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active && !active.classList.contains('btn-nav')) {
        active.style.color = 'var(--orange)';
      }
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' }); // doar secțiunea de pe mijlocul ecranului

sections.forEach(s => observer.observe(s));

// ===== SCROLL REVEAL ANIMATION =====
const revealEls = document.querySelectorAll(
  '.service-card, .about-card, .why-item, .stat, .contact-item'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => {
  el.classList.add('reveal-init');
  revealObserver.observe(el);
});

// ===== CONTACT FORM (Formspree) =====
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Se trimite...';
  btn.disabled = true;

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (res.ok) {
      form.reset();
      success.textContent = '✅ Mesajul a fost trimis! Te vom contacta în curând.';
      success.classList.add('show');
      setTimeout(() => {
        success.classList.remove('show');
        success.textContent = '';
      }, 6000);
    } else {
      alert('A apărut o eroare. Te rugăm să ne contactezi telefonic.');
    }
  } catch {
    alert('A apărut o eroare. Verifică conexiunea la internet.');
  } finally {
    btn.textContent = 'Trimite Mesajul →';
    btn.disabled = false;
  }
});
