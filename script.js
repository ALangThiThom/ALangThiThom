/**
 * Main JavaScript for Portfolio
 * Handles theme toggle, navigation, animations, and interactions
 */

// ===== THEME TOGGLE =====
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const html = document.documentElement;

  function setTheme(dark) {
    html.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeIcon.textContent = dark ? '☀️' : '🌙';
    themeToggle.innerHTML = `<span id="themeIcon">${dark ? '☀️' : '🌙'}</span> ${dark ? 'Light' : 'Dark'}`;
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    setTheme(true);
  }

  // Toggle theme on click
  themeToggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    setTheme(!isDark);
  });
}

// ===== MOBILE NAVIGATION =====
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ===== TYPING EFFECT =====
function initTypingEffect() {
  const phrases = [
    "I find bugs so users don't have to.",
    "I build and test web applications.",
    "I turn broken into bulletproof.",
    "Tester Intern · Full Stack Curious."
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const typingEl = document.getElementById('typingText');

  function typeLoop() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      typingEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;

      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, 2200);
        return;
      }
    } else {
      typingEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;

      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }

    setTimeout(typeLoop, deleting ? 40 : 70);
  }

  setTimeout(typeLoop, 800);
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const fadeEls = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach((el) => {
    observer.observe(el);
  });
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== CUSTOM CURSOR =====
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  // Animate cursor
  function animateCursor() {
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';

    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;

    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Hover effects for interactive elements
  const interactiveEls = document.querySelectorAll('a, button, .project-card, .skill-item, .stat-card, .contact-item');

  interactiveEls.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(2.5)';
      ring.style.opacity = '0.2';
    });

    el.addEventListener('mouseleave', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.opacity = '0.5';
    });
  });
}

// ===== FORM SUBMISSION =====
function initFormSubmission() {
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }
}

function handleFormSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg = document.getElementById('fmsg').value.trim();

  // Validate fields
  if (!name || !email || !msg) {
    alert('Please fill in all fields.');
    return;
  }

  // Create mailto link
  const subject = `Internship Inquiry from ${encodeURIComponent(name)}`;
  const body = encodeURIComponent(`${msg}\n\nFrom: ${name}\nEmail: ${email}`);
  const mailto = `mailto:thom.a27@student.passerellesnumeriques.org?subject=${subject}&body=${body}`;

  // Open email client
  window.location.href = mailto;

  // Show success message
  const formMsg = document.getElementById('formMsg');
  formMsg.style.display = 'block';

  // Optional: Reset form
  setTimeout(() => {
    contactForm.reset();
    formMsg.style.display = 'none';
  }, 2000);
}

// ===== INITIALIZE ALL =====
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initTypingEffect();
  initScrollAnimations();
  initScrollToTop();
  initCustomCursor();
  initFormSubmission();
});
