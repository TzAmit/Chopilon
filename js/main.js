(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', initNavigation);

  function initNavigation() {
    setupHamburgerMenu();
    setupSmoothScroll();
    setupActiveLink();
  }

  function setupHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function () {
      toggleMobileMenu(hamburger, navLinks);
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navLinks.classList.contains('open')) {
          toggleMobileMenu(hamburger, navLinks);
        }
      });
    });
  }

  function toggleMobileMenu(hamburger, navLinks) {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }

  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        var sectionId = this.getAttribute('href').substring(1);
        scrollToSection(sectionId);
      });
    });
  }

  function scrollToSection(sectionId) {
    var section = document.getElementById(sectionId);
    if (!section) return;
    section.scrollIntoView({ behavior: 'smooth' });
  }

  function setupActiveLink() {
    var sections = document.querySelectorAll('main section');
    var navLinks = document.querySelectorAll('.nav-links a');

    if (!('IntersectionObserver' in window)) {
      // Fallback: simple scroll listener
      window.addEventListener('scroll', function () {
        updateActiveLinkFallback(sections, navLinks);
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function updateActiveLinkFallback(sections, navLinks) {
    var scrollPos = window.scrollY + 100;
    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos && (section.offsetTop + section.offsetHeight) > scrollPos) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // Expose for testing
  if (typeof window !== 'undefined') {
    window.scrollToSection = scrollToSection;
    window.toggleMobileMenu = toggleMobileMenu;
  }
})();
