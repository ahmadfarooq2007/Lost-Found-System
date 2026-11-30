document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteMenu = document.querySelector(".site-menu");

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteMenu.classList.toggle("is-open", !isOpen);
  });

  siteMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      siteMenu.classList.remove("is-open");
    });
  });

  if (typeof Flickity !== "undefined") {
    const hero = new Flickity(".hero-carousel", {
      cellAlign: "left",
      contain: true,
      wrapAround: true,
      autoPlay: 5500,
      pauseAutoPlayOnHover: true,
      prevNextButtons: false,
      pageDots: true,
      draggable: true
    });
    const aboutGallery = new Flickity(".about-carousel", {
      cellAlign: "left",
      contain: true,
      wrapAround: true,
      autoPlay: 4500,
      pauseAutoPlayOnHover: true,
      prevNextButtons: false,
      pageDots: true
    });
    const testimonials = new Flickity(".testimonial-carousel", {
      cellAlign: "left",
      contain: true,
      wrapAround: true,
      autoPlay: 6000,
      pauseAutoPlayOnHover: true,
      prevNextButtons: false,
      pageDots: false
    });

    document.querySelector(".gallery-prev").addEventListener("click", () => aboutGallery.previous());
    document.querySelector(".gallery-next").addEventListener("click", () => aboutGallery.next());
    document.querySelector(".testimonial-prev").addEventListener("click", () => testimonials.previous());
    document.querySelector(".testimonial-next").addEventListener("click", () => testimonials.next());
    hero.on("change", () => {
      if (window.AOS) AOS.refresh();
    });
  }

  if (window.AOS) {
    AOS.init({ duration: 750, once: true, offset: 75 });
  }

  const numberObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const number = entry.target;
      const target = Number(number.dataset.count);
      const start = performance.now();
      const duration = 1200;

      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        number.textContent = Math.floor(target * (1 - Math.pow(1 - progress, 3))).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      };

      requestAnimationFrame(update);
      observer.unobserve(number);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll(".stat-number").forEach((number) => numberObserver.observe(number));

  const reviewForm = document.querySelector(".review-form");
  const reviewInput = document.querySelector("#review-text");
  const reviewList = document.querySelector(".review-list");

  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = reviewInput.value.trim();
    if (!message) {
      reviewInput.focus();
      return;
    }

    const emptyMessage = reviewList.querySelector(".empty-reviews");
    if (emptyMessage) emptyMessage.remove();

    const review = document.createElement("article");
    review.className = "review-entry";
    const author = document.createElement("strong");
    author.textContent = "Community member";
    const text = document.createElement("span");
    text.textContent = message;
    review.append(author, text);
    reviewList.prepend(review);
    reviewInput.value = "";
    reviewInput.focus();
  });
});
