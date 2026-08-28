document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mainNav').classList.remove('open');
  });
});

// Hero auto-scroll carousel
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer = null;
  const INTERVAL = 6000; // 6 seconds

  function showSlide(index) {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    current = index;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(nextSlide, INTERVAL);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const go = parseInt(dot.getAttribute('data-go'), 10);
      showSlide(go);
      startAuto();
    });
  });

  // Pause on hover
  const carousel = document.querySelector('.hero-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
  }

  startAuto();
})();

document.addEventListener("DOMContentLoaded", function () {

  // Get current page
  let currentPage = window.location.pathname.split("/").pop();

  // If URL is empty, treat it as index.html
  if (currentPage === "") {
    currentPage = "index.html";
  }

  // Main navigation links
  const navLinks = document.querySelectorAll(".main-nav-link");

  navLinks.forEach(function (link) {

    const page = link.getAttribute("data-page");

    if (page === currentPage) {

      // Active text
      link.style.color = "#de0909";
      link.style.fontWeight = "600";

      // Active underline
      const activeLine = document.createElement("span");

      activeLine.style.position = "absolute";
      activeLine.style.left = "22px";
      activeLine.style.right = "22px";
      activeLine.style.bottom = "-1px";
      activeLine.style.height = "3px";
      activeLine.style.background = "#de0909";
      activeLine.style.borderRadius = "3px 3px 0 0";

      link.appendChild(activeLine);
    }
  });


  // Check if current page is a module page
  if (
    currentPage === "/modules/branch/index.html" ||
    currentPage === "/modules/hq/index.html"
  ) {

    const modulesLink = document.querySelector(".modules-link");

    modulesLink.style.color = "#de0909";
    modulesLink.style.fontWeight = "600";

    // Active underline for Modules
    const activeLine = document.createElement("span");

    activeLine.style.position = "absolute";
    activeLine.style.left = "22px";
    activeLine.style.right = "22px";
    activeLine.style.bottom = "-1px";
    activeLine.style.height = "3px";
    activeLine.style.background = "#de0909";
    activeLine.style.borderRadius = "3px 3px 0 0";

    modulesLink.appendChild(activeLine);
  }

});
 