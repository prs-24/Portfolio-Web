// ═══════════════════════════════════════════
//  PRS Portfolio — Main JavaScript
//  Navigation, Animations, Contact Form
// ═══════════════════════════════════════════

// ──────────────────────────────────────────
//  Supabase Configuration
// ──────────────────────────────────────────
const SUPABASE_URL = 'https://fnjgjznyswnsdpxobdys.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZuamdqem55c3duc2RweG9iZHlzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1MzgxODIsImV4cCI6MjA4OTExNDE4Mn0._yqETAlkTIwuJSntRQKlHM0ccgnO5ErTou6q6WX0gtc';

// Initialise Supabase client
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ──────────────────────────────────────────
//  EmailJS Configuration
//  Replace the placeholder values below with
//  your actual IDs from emailjs.com dashboard
// ──────────────────────────────────────────
const EMAILJS_PUBLIC_KEY  = 'KZuodPWi4kKpos9Az';       // Account → General → Public Key
const EMAILJS_SERVICE_ID  = 'service_l9rl17a';       // Email Services → Service ID
const EMAILJS_TEMPLATE_ID = 'template_odvi87c';      // Email Templates → Template ID

// Initialise EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// ──────────────────────────────────────────
//  DOM Ready
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMobileMenu();
  initScrollAnimations();
  initTypingEffect();
  initContactForm();
});

// ──────────────────────────────────────────
//  1. Navigation — Scroll & Active Section
// ──────────────────────────────────────────
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });
}

// ──────────────────────────────────────────
//  2. Mobile Menu
// ──────────────────────────────────────────
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuBtn.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      menuBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ──────────────────────────────────────────
//  3. Scroll Animations (Intersection Observer)
// ──────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
  });
}

// ──────────────────────────────────────────
//  4. Typing Effect
// ──────────────────────────────────────────
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const phrases = [
    'ML Engineer',
    'Embedded Systems & IoT developer',
    'Problem Solver',
    'Open Source Contributor',
    'Creative Thinker',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  setTimeout(type, 1200);
}

// ──────────────────────────────────────────
//  5. Contact Form — Supabase + EmailJS
// ──────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn  = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    // Get form values
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Client-side validation
    const errors = [];
    if (name.length < 2)                            errors.push('Name must be at least 2 characters');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email');
    if (subject.length < 2)                         errors.push('Subject must be at least 2 characters');
    if (message.length < 10)                        errors.push('Message must be at least 10 characters');

    if (errors.length > 0) {
      showFormStatus(formStatus, errors.join('. '), 'error');
      return;
    }

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-loading');

    try {
      // 1 — Save to Supabase
      const { error: supabaseError } = await supabaseClient
        .from('contact_messages')
        .insert([{ name, email, subject, message }]);

      if (supabaseError) {
        console.error('Supabase error:', supabaseError);
        showFormStatus(formStatus, `Error saving message: ${supabaseError.message}`, 'error');
        return;
      }

      // 2 — Send email notification via EmailJS
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  name,
        from_email: email,
        subject:    subject,
        message:    message,
      });

      // Both succeeded
      form.reset();
      showToast('✅', "Message sent! I'll get back to you soon.");
      showFormStatus(formStatus, 'Message sent successfully! 🎉', 'success');

    } catch (err) {
      console.error('Unexpected error:', err);
      showFormStatus(formStatus, 'Something went wrong. Please try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove('btn-loading');
    }
  });
}

function showFormStatus(element, message, type) {
  element.classList.remove('hidden');
  element.className = `mt-4 p-4 rounded-xl text-sm font-heading font-medium ${
    type === 'success'
      ? 'bg-green-500/10 border border-green-500/30 text-green-400'
      : 'bg-red-500/10 border border-red-500/30 text-red-400'
  }`;
  element.textContent = message;

  setTimeout(() => {
    element.classList.add('hidden');
  }, 5000);
}

// ──────────────────────────────────────────
//  6. Toast Notifications
// ──────────────────────────────────────────
function showToast(icon, message) {
  const toast = document.getElementById('toast');
  const toastIcon = document.getElementById('toast-icon');
  const toastMessage = document.getElementById('toast-message');

  toastIcon.textContent = icon;
  toastMessage.textContent = message;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
