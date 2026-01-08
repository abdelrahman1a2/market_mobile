// Navbar section start

// Fiarst Navbar start

document.querySelectorAll(".lang-option").forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();

    let langText = this.getAttribute("data-lang");
    let flagSrc = this.getAttribute("data-flag");

    document.querySelector("#currentLang").textContent = langText;
    document.querySelector("#dropdownLang img").src = flagSrc;
  });
});

document.querySelectorAll(".currency-option").forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();

    let currencyText = this.getAttribute("data-currency");
    document.querySelector("#currentCurrency").textContent = currencyText;
  });
});

// Fiarst Navbar end

// Second Navbar start

document.querySelectorAll(".category-option").forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    let categoryText = this.getAttribute("data-category");
    document.querySelector("#currentCategory").textContent = categoryText;
  });
});

// Second Navbar end

// Third Navnar start

// Third Navnar end
// Navbar section end

// carousel start

$(".owl-carousel-prod").owlCarousel({
  items: 8,
  margin: 30,
  dots: true,
  nav: true,
  navText: [
    '<i class="fa fa-chevron-left"></i>',
    '<i class="fa fa-chevron-right"></i>',
  ],
  loop: true,
  autoplay: true,
  autoplayTimeout: 4000,
  responsive: {
    0: {
      items: 2,
    },
    600: {
      items: 4,
    },
    1000: {
      items: 6,
    },
    1400: {
      items: 8,
    },
  },
});

// carousel end
const listItems = document.querySelectorAll(".feature-product-head ul li");

listItems.forEach((item) => {
  item.addEventListener("click", () => {
    listItems.forEach((li) => li.classList.remove("active"));
    item.classList.add("active");
  });
});

// Desktop active state
document.querySelectorAll(".product-menu li").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".product-menu li")
      .forEach((li) => li.classList.remove("active"));
    item.classList.add("active");
  });
});

// Mobile dropdown active + label update
document.querySelectorAll(".dropdown-menu .dropdown-item").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelectorAll(".dropdown-menu .dropdown-item")
      .forEach((a) => a.classList.remove("active"));
    link.classList.add("active");

    // Update button text
    document.getElementById("selected-item").textContent = link.textContent;
  });
});

// Feature cards

$(".owl-carousel-cards").owlCarousel({
  loop: false,
  margin: 20,
  nav: false,
  dots: false,
  items: 3,
  responsive: {
    0: { items: 1 },
    576: { items: 2 },
    768: { items: 3 },
  },
  autoplay: true,
  autoplayTimeout: 3000,
});

// popular product
$(".owl-carousel-cards-feature").owlCarousel({
  loop: true,
  margin: 20,
  nav: false,
  dots: false,
  items: 5,
  responsive: {
    0: { items: 1 },
    576: { items: 2 },
    768: { items: 3 },
    992: { items: 4 },
    1200: { items: 5 },
  },
  autoplay: true,
  autoplayTimeout: 3000,
});

// Company Logo
$(".company-logo-owl-carousel").owlCarousel({
  loop: true,
  margin: 30,
  autoplay: true,
  autoplayTimeout: 2000,
  autoplayHoverPause: true,
  dots: false,
  nav: false,
  responsive: {
    0: {
      items: 2,
    },
    576: {
      items: 3,
    },
    768: {
      items: 4,
    },
    992: {
      items: 5,
    },
    1200: {
      items: 6,
    },
  },
});
