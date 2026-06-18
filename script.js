document.addEventListener("DOMContentLoaded", function () {
  // --- AMANKAN LOGIKA HAMBURGER MENU MOBILE ---
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    // Deteksi Aksi Klik Tombol Garis Tiga
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation(); // Amankan dari bentrokan fungsi klik dokumen luar
      navLinks.classList.toggle("active");
    });

    // Otomatis Sembunyikan Menu jika salah satu link dipencet
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });

    // Otomatis Tutup Menu jika user asal klik di luar area navbar
    document.addEventListener("click", function (e) {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove("active");
      }
    });
  }

  // --- LOGIKA HOVER SCROLL NAVBAR ---
  window.addEventListener("scroll", function () {
    const nav = document.getElementById("navbar");
    if (nav) {
      if (window.scrollY > 50) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    }

    // --- REVEAL ON SCROLL ANIMATION ---
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    reveals.forEach((element) => {
      const revealTop = element.getBoundingClientRect().top;
      if (revealTop < windowHeight - revealPoint) {
        element.classList.add("active");
      }
    });
  });

  // Jalankan trigger scroll pertama kali untuk membaca posisi layar sekarang
  window.dispatchEvent(new Event("scroll"));

  // --- LOGIKA FILTER GALERI (TAB SYSTEM) ---
  const tabButtons = document.querySelectorAll(".tab-btn");
  const galeriGrids = document.querySelectorAll(".galeri-grid");

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // 1. Lepas kelas 'active' dari tombol yang sedang menyala
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      // 2. Tambah kelas 'active' ke tombol yang baru saja diklik
      this.classList.add("active");

      // 3. Sembunyikan semua grup grid foto galeri terlebih dahulu
      galeriGrids.forEach((grid) => grid.classList.remove("active"));

      // 4. Cari target id grid (galeri-tk atau galeri-pkbm) lalu munculkan
      const targetContentId = "galeri-" + this.getAttribute("data-target");
      const targetGrid = document.getElementById(targetContentId);
      if (targetGrid) {
        targetGrid.classList.add("active");
      }
    });
  });
});
