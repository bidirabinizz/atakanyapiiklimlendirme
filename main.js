const navbarMenu = document.getElementById("menu");
const burgerMenu = document.getElementById("burger");
const headerMenu = document.getElementById("header");
const bgOverlay = document.querySelector(".overlay");

// Menü aç/kapat
const toggleNavbarMenu = () => {
   navbarMenu.classList.toggle("is-active");
   burgerMenu.classList.toggle("is-active");
   bgOverlay.classList.toggle("is-active");
};

// Burger menüye tıklama
burgerMenu.addEventListener("click", toggleNavbarMenu);

// Overlay tıklanınca kapat
bgOverlay.addEventListener("click", toggleNavbarMenu);

document.querySelectorAll(".main-nav a").forEach((link) => {
   link.addEventListener("click", () => {
      navbarMenu.classList.remove("is-active");
      burgerMenu.classList.remove("is-active");
      bgOverlay.classList.remove("is-active");
   });
});

// Scroll olunca header arka plan değiştirme
window.addEventListener("scroll", () => {
   if (window.scrollY >= 75) {
      headerMenu.classList.add("on-scroll");
   } else {
      headerMenu.classList.remove("on-scroll");
   }
});

// Pencere boyutu değişince menüyü kapatma
window.addEventListener("resize", () => {
   if (window.innerWidth >= 768) {
      navbarMenu.classList.remove("is-active");
      burgerMenu.classList.remove("is-active");
      bgOverlay.classList.remove("is-active");
   }
});


const slider = document.querySelector('.slider');
let slides = document.querySelectorAll('.slide');

// Sonsuz döngü efekti için ilk slaytları kopyala
slides.forEach(slide => {
  const clone = slide.cloneNode(true);
  slider.appendChild(clone);
});

let scrollAmount = 0;
const speed = 0.4; // kayma hızı (px/frame)

function autoSlide() {
  scrollAmount += speed;
  if (scrollAmount >= slider.scrollWidth / 2) {
    scrollAmount = 0; // tekrar başa sar
  }
  slider.style.transform = `translateX(-${scrollAmount}px)`;
  requestAnimationFrame(autoSlide);
}

autoSlide();


const topBar = document.querySelector(".top-bar");
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
    const isMobile = window.innerWidth <= 768; // Mobil kontrolü

    if (window.scrollY > 75 || isMobile) {
        // Top bar gizle (veya mobilde hiç göstermeyebilirsin)
        if (!isMobile) {
            topBar.style.transform = "translateY(-100%)";
            topBar.style.opacity = "0";
        }

        // Header en üste gelsin
        header.classList.add("on-scroll");
        header.style.setProperty("top", "0", "important");

        // Body padding sadece header yüksekliği
        document.body.style.paddingTop = "70px";
    } else {
        // Top bar geri gelsin
        topBar.style.transform = "translateY(0)";
        topBar.style.opacity = "1";

        // Header topbar'ın altına insin
        header.classList.remove("on-scroll");
        header.style.setProperty("top", "36px", "important");

        // Body padding topbar + header
        document.body.style.paddingTop = "calc(36px + 70px)";
    }
});


