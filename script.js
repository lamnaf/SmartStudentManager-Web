(function () {
  'use strict';

  // ===== DOM REFS =====
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');
  const modal = document.getElementById('screenshotModal');
  const modalImage = document.getElementById('modalImage');
  const modalClose = document.getElementById('modalClose');
  const screenshotCards = document.querySelectorAll('.screenshot-card');

  // ===== NAVBAR TOGGLE =====
  navToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    navMenu.classList.toggle('active');
    const expanded = this.getAttribute('aria-expanded') === 'true' || navMenu.classList.contains('active');
    this.setAttribute('aria-expanded', expanded);
  });

  // ===== NAVBAR SCROLL =====
  let lastScroll = 0;
  window.addEventListener('scroll', function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 80) {
      navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
  });

  // ===== ACTIVE LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    let current = '';
    const scrollY = window.pageYOffset + 120;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);

  // ===== NAV LINK CLICK =====
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // ===== BACK TO TOP =====
  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== SCREENSHOT MODAL =====
  screenshotCards.forEach(function (card) {
    card.addEventListener('click', function () {
      const src = this.getAttribute('data-src');
      const alt = this.querySelector('img').getAttribute('alt');
      modalImage.setAttribute('src', src);
      modalImage.setAttribute('alt', alt);
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', function (e) {
    if (e.target === this) {
      closeModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // ===== INTERSECTION OBSERVER ANIMATIONS =====
  if ('IntersectionObserver' in window) {
    const animateElements = document.querySelectorAll(
      '.feature-card, .screenshot-card, .about-text, .about-illustration, .developer-card, .download-card, .section-header'
    );

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    animateElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  // ===== HERO STAT COUNTER =====
  const statNumbers = document.querySelectorAll('.hero-stat-number');

  if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(function (stat) {
      statObserver.observe(stat);
    });
  }

})();
