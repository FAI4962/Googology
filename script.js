
/* ==================================
   RUANG DISKUSI
   Script Utama Website
================================== */

// Tahun otomatis pada footer
document.addEventListener("DOMContentLoaded", () => {
  const footerText = document.querySelector("footer p");

  if (footerText) {
    footerText.textContent =
      `© ${new Date().getFullYear()} RUANG DISKUSI. Hak cipta dilindungi.`;
  }

  console.log("RUANG DISKUSI berhasil dimuat.");

  // Navigasi halaman
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      console.log("Menu dibuka:", link.textContent);
    });
  });

  // Tombol jelajahi artikel
  const exploreButton = document.querySelector(".main-button");

  if (exploreButton) {
    exploreButton.addEventListener("click", () => {
      console.log("Pengunjung membuka artikel.");
    });
  }
});
