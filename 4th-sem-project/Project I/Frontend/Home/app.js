document.addEventListener("DOMContentLoaded", () => {
  const shopNow = document.getElementById("shop");
  if (shopNow) {
    shopNow.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("product");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  const slides = [
    {
      image: "../../Images/hero.jpg",
      headline:
        'Fresh Vegetables, <span class="leaf-accent">Direct from Farmers</span> to Your Doorstep',
      subtitle:
        "Enjoy healthy, organic vegetables at fair prices while supporting local farmers.",
    },
    {
      image: "../../Images/hero3.jpg",
      headline:
        'Morning Harvests from <span class="leaf-accent">Nepali Hill Farms</span>',
      subtitle:
        "Zero middlemen, transparent farmer pricing, and pesticide-free seasonal produce.",
    },
    {
      image: "../../Images/hero4.jpg",
      headline:
        'Fair Harvest Value for <span class="leaf-accent">Local Growers</span>',
      subtitle:
        "Every order supports verified farming families across Nepal.",
    },
  ];

  let currentSlide = 0;
  const slideImg = document.getElementById("hero-slide-img");
  const headlineEl = document.getElementById("hero-headline");
  const subtitleEl = document.getElementById("hero-subtitle");
  const dots = document.querySelectorAll(".hero-dot");
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");

  function updateSlide(idx) {
    currentSlide = (idx + slides.length) % slides.length;
    if (slideImg) slideImg.src = slides[currentSlide].image;
    if (headlineEl) headlineEl.innerHTML = slides[currentSlide].headline;
    if (subtitleEl) subtitleEl.textContent = slides[currentSlide].subtitle;

    dots.forEach((dot, i) => {
      const isActive = i === currentSlide;
      dot.setAttribute("aria-selected", isActive ? "true" : "false");
      dot.classList.toggle("active", isActive);
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => updateSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => updateSlide(currentSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => updateSlide(Number(dot.dataset.slide)));
  });

  setInterval(() => updateSlide(currentSlide + 1), 5000);
});
