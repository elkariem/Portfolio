/* =============================================
   DOM READY
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTyping();
  initReveal();
  initSkillBars();
  initCounters();
  initActiveNav();
});

/* =============================================
   NAVIGATION
   ============================================= */
function initNavigation() {
  const nav = document.querySelector('.nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.getElementById('navOverlay');
  const links = document.querySelectorAll('.nav-link');

  // Sticky nav on scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const active = hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', active);
    document.body.style.overflow = active ? 'hidden' : '';
  });

  // Close menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      overlay.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu on overlay click
  overlay.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    overlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
}

/* =============================================
   TYPING ANIMATION
   ============================================= */
function initTyping() {
  const el = document.getElementById('typing');
  if (!el) return;

  const words = [
    'scalable RESTful APIs',
    'clean enterprise architectures',
    'high-performance backends',
    'distributed .NET systems'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isWaiting = false;

  function type() {
    const current = words[wordIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === current.length) {
      isWaiting = true;
      setTimeout(() => {
        isDeleting = true;
        isWaiting = false;
        type();
      }, 1800);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, 400);
      return;
    }

    const speed = isDeleting ? 40 : 70;
    setTimeout(type, speed);
  }

  type();
}

/* =============================================
   REVEAL ON SCROLL (IntersectionObserver)
   ============================================= */
function initReveal() {
  const els = document.querySelectorAll('.reveal');

  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  els.forEach(el => observer.observe(el));
}

/* =============================================
   SKILL BAR ANIMATION
   ============================================= */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');

  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.style.width;
        bar.style.width = '0';
        requestAnimationFrame(() => {
          bar.style.width = width;
        });
        bar.classList.add('animated');
        observer.unobserve(bar);
      }
    });
  }, {
    threshold: 0.3
  });

  bars.forEach(bar => observer.observe(bar));
}

/* =============================================
   COUNTER ANIMATION
   ============================================= */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
  let current = 0;
  const duration = 1200;
  const step = Math.max(1, Math.floor(target / 30));
  const increment = Math.ceil(duration / (target / step));
  let elapsed = 0;

  function tick() {
    elapsed += increment;
    current = Math.min(current + step, target);
    el.textContent = current;

    if (current < target) {
      setTimeout(tick, increment);
    } else {
      el.textContent = target;
    }
  }

  tick();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================= */
function initActiveNav() {
  const links = document.querySelectorAll('.nav-link');
  const sections = [];

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const section = document.querySelector(href);
      if (section) sections.push({ link, section });
    }
  });

  if (!sections.length) return;

  function update() {
    const scrollY = window.scrollY + 120;
    let current = sections[0].link;

    sections.forEach(({ link, section }) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        current = link;
      }
    });

    sections.forEach(({ link }) => {
      link.style.color = link === current
        ? 'var(--accent)'
        : '';
    });
  }

  window.addEventListener('scroll', update);
  update();
}
