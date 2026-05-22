// ============================================================
// script.js – FikihGO
// JavaScript murni tanpa library
// ============================================================

// ============================================================
// 1. HAMBURGER MENU MOBILE
// ============================================================
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  navMenu.querySelectorAll('.nav-link, .nav-cta').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });
}

// ============================================================
// 2. ANIMASI FADE-IN SAAT SCROLL
// ============================================================
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.10, rootMargin: '0px 0px -40px 0px' }
);

fadeElements.forEach(function (el) { observer.observe(el); });

// ============================================================
// 3. HIGHLIGHT LINK NAVBAR AKTIF SAAT SCROLL
// ============================================================
const sections = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let currentId = '';
  sections.forEach(function (sec) {
    if (sec.getBoundingClientRect().top <= 90) {
      currentId = sec.getAttribute('id');
    }
  });
  allLinks.forEach(function (link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

// ============================================================
// 4. NAVBAR SHADOW SAAT SCROLL
// ============================================================
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', function () {
    navbar.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,0.22)'
      : '';
  });
}