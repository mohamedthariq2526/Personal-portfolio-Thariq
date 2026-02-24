'use strict';

// =====================================
// MOBILE NAVIGATION TOGGLE
// =====================================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu after clicking a nav link
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// =====================================
// SCROLL PROGRESS BAR
// =====================================
const progressBar = document.getElementById('scroll-progress');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${Math.min(progress, 100)}%`;
  }
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('load', updateScrollProgress);

// =====================================
// HERO PARALLAX EFFECT (subtle)
// =====================================
const heroSection = document.getElementById('hero');

function handleParallax() {
  if (!heroSection) return;

  const offset = window.scrollY * 0.2;
  heroSection.style.backgroundPosition = `center calc(50% + ${offset}px)`;
}

window.addEventListener('scroll', handleParallax, { passive: true });

// =====================================
// SCROLL REVEAL ANIMATIONS
// Uses IntersectionObserver for performance
// =====================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: '0px 0px -20px 0px',
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// =====================================
// CONTACT FORM VALIDATION
// Backend integration can be added in the submit success block below.
// =====================================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorMessage = document.getElementById('error-message');
    const formStatus = document.getElementById('form-status');

    let isValid = true;

    // Reset errors
    [errorName, errorEmail, errorMessage].forEach((errorEl) => {
      if (errorEl) errorEl.textContent = '';
    });
    if (formStatus) formStatus.textContent = '';

    // Name validation
    if (!nameInput.value.trim()) {
      errorName.textContent = 'Please enter your name.';
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailInput.value.trim()) {
      errorEmail.textContent = 'Please enter your email.';
      isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      errorEmail.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    // Message validation
    if (!messageInput.value.trim()) {
      errorMessage.textContent = 'Please enter a message.';
      isValid = false;
    } else if (messageInput.value.trim().length < 10) {
      errorMessage.textContent = 'Message should be at least 10 characters long.';
      isValid = false;
    }

    if (!isValid) return;

    // SUCCESS PLACEHOLDER:
    // Replace this with a fetch() call to your backend API when ready.
    if (formStatus) {
      formStatus.textContent = 'Thanks! Your message has been validated successfully.';
    }

    contactForm.reset();
  });
}
