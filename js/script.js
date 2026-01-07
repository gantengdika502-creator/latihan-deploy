// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// Ketika hamburger menu diklik
document.querySelector("#hamburger-menu").onclick = () => {
  // Diperbaiki: onclick, bukan oncilck
  navbarNav.classList.toggle("active");
};

// Klik di luar sidebar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu"); // Diperbaiki: tambah #

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
  });
function toggleMenu() {
    document.querySelector(".hamburger").classList.toggle("active");
    document.getElementById("mobileMenu").classList.toggle("show");
}
