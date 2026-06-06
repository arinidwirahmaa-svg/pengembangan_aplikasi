// ============================================================
// script.js – FikihGO Landing Page
// Berisi: hamburger menu, smooth scroll, animasi scroll,
//         dan penanganan gambar gagal dimuat.
// ============================================================

// ---- 1. HAMBURGER MENU (untuk mobile) ----
// Ambil elemen hamburger dan daftar menu
var hamburger = document.getElementById('hamburger');
var navMenu   = document.getElementById('nav-menu');

// Saat tombol hamburger diklik, buka/tutup menu
hamburger.addEventListener('click', function () {
  navMenu.classList.toggle('open');
});

// Saat link menu diklik, tutup menu otomatis
var navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('open');
  });
});


// ---- 2. SMOOTH SCROLL ----
// Saat link internal (#...) diklik, scroll ke section secara halus
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      // Hitung posisi dengan mempertimbangkan tinggi navbar
      var navbarHeight = document.getElementById('navbar').offsetHeight;
      var targetTop    = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});


// ---- 3. ANIMASI FADE-IN SAAT SCROLL ----
// Elemen dengan kelas "fade-in" akan muncul saat terlihat di layar

// Buat IntersectionObserver untuk memantau elemen
var observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      // Jika elemen sudah masuk area tampilan, tambahkan kelas "visible"
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Cukup sekali, tidak perlu pantau lagi
      }
    });
  },
  {
    threshold: 0.15 // Muncul saat 15% elemen terlihat
  }
);

// Pantau semua elemen dengan kelas "fade-in"
document.querySelectorAll('.fade-in').forEach(function (el) {
  observer.observe(el);
});


// ---- 4. PENANGANAN GAMBAR GAGAL DIMUAT ----
// Jika gambar tidak bisa dimuat, tampilkan teks fallback sederhana

document.querySelectorAll('img').forEach(function (img) {
  img.addEventListener('error', function () {
    // Tambahkan kelas fallback ke elemen induk gambar
    var parent = this.parentElement;
    if (parent) {
      parent.classList.add('img-fallback');
    }
    // Sembunyikan gambar yang rusak agar tidak tampil ikon rusak
    this.style.display = 'none';
  });
});


// ---- 5. NAVBAR AKTIF SAAT SCROLL ----
// Tandai link navbar yang sesuai section yang sedang dilihat (opsional)

window.addEventListener('scroll', function () {
  var sections = document.querySelectorAll('section[id]');
  var navbarHeight = document.getElementById('navbar').offsetHeight;
  var scrollY = window.pageYOffset;

  sections.forEach(function (section) {
    var sectionTop    = section.offsetTop - navbarHeight - 20;
    var sectionBottom = sectionTop + section.offsetHeight;
    var id            = section.getAttribute('id');
    var link          = document.querySelector('.nav-link[href="#' + id + '"]');

    if (link) {
      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        link.style.color = '#ffffff';
        link.style.fontWeight = 'bold';
      } else {
        link.style.color = '';
        link.style.fontWeight = '';
      }
    }
  });
});
