/* ============================================================
   MUHAMMAD RAHEEL – PORTFOLIO SCRIPTS
   Sections:
     1. Dynamic Year
     2. Hamburger / Mobile Menu
     3. Scroll Reveal (IntersectionObserver)
     4. Active Nav Link Highlight
     5. Contact Form (client-side feedback)
   ============================================================ */


/* ── 1. DYNAMIC YEAR ──────────────────────────────────────── */

document.getElementById('year').textContent = new Date().getFullYear();


/* ── 2. HAMBURGER / MOBILE MENU ───────────────────────────── */

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});


/* ── 3. SCROLL REVEAL ─────────────────────────────────────── */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ── 4. ACTIVE NAV LINK HIGHLIGHT ─────────────────────────── */

const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a, .mobile-menu a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(sec => sectionObserver.observe(sec));

// Add active style via CSS var — inject a small rule dynamically
const style = document.createElement('style');
style.textContent = `.nav-links a.active, .mobile-menu a.active { color: var(--accent); }`;
document.head.appendChild(style);


/* ── 5. CONTACT FORM ──────────────────────────────────────── */

const form       = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  // Basic validation
  if (!name || !email || !message) {
    showStatus('Please fill in all required fields.', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    showStatus('Please enter a valid email address.', 'error');
    return;
  }

  // ── Replace this block with your actual form submission logic ──
  // e.g. fetch to Formspree, EmailJS, or your backend API
  //
  // Example with Formspree:
  //   fetch('https://formspree.io/f/YOUR_ID', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ name, email, subject: form.subject.value, message })
  //   })
  //   .then(r => r.ok ? showStatus('Message sent! I\'ll get back to you soon.', 'success') : showStatus('Something went wrong. Try emailing directly.', 'error'))
  //   .catch(() => showStatus('Network error. Please try again.', 'error'));

  // Simulated success for now:
  showStatus(`Thanks ${name}! I'll get back to you soon.`, 'success');
  form.reset();
});

function showStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.style.color = type === 'success' ? 'var(--accent)' : '#f87171';
  setTimeout(() => { formStatus.textContent = ''; }, 5000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
