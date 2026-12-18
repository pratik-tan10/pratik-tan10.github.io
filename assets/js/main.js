/**
 * Template Name: MyResume
 * Updated: Mar 10 2023 with Bootstrap v5.2.3
 * Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */
(function () {
  "use strict";

  const select = (el, all = false) => {
    el = el.trim();
    return all ? [...document.querySelectorAll(el)] : document.querySelector(el);
  };

  const on = (type, el, listener, all = false) => {
    const selectEl = select(el, all);
    if (!selectEl) return;
    if (all) {
      selectEl.forEach((e) => e.addEventListener(type, listener));
    } else {
      selectEl.addEventListener(type, listener);
    }
  };

  const onscroll = (el, listener) => {
    el.addEventListener("scroll", listener, { passive: true });
  };

  /**
   * Navbar links active state on scroll
   */
  const navbarlinks = select("#navbar .scrollto", true);
  const navbarlinksActive = () => {
    const position = window.scrollY + 200;
    navbarlinks.forEach((navbarlink) => {
      if (!navbarlink.hash) return;
      const section = select(navbarlink.hash);
      if (!section) return;
      if (position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight) {
        navbarlink.classList.add("active");
      } else {
        navbarlink.classList.remove("active");
      }
    });
  };
  window.addEventListener("load", navbarlinksActive);
  onscroll(document, navbarlinksActive);

  /**
   * Smooth scroll to element
   */
  const scrollto = (el) => {
    const target = select(el);
    if (!target) return;
    window.scrollTo({
      top: target.offsetTop,
      behavior: "smooth",
    });
  };

  /**
   * Back to top button
   */
  const backtotop = select(".back-to-top");
  if (backtotop) {
    const toggleBacktotop = () => {
      backtotop.classList.toggle("active", window.scrollY > 100);
    };
    window.addEventListener("load", toggleBacktotop);
    onscroll(document, toggleBacktotop);
  }

  /**
   * Mobile nav toggle
   */
  on("click", ".mobile-nav-toggle", function () {
    select("body").classList.toggle("mobile-nav-active");
    this.classList.toggle("bi-list");
    this.classList.toggle("bi-x");
  });

  /**
   * Scroll with offset on .scrollto links
   */
  on(
    "click",
    ".scrollto",
    function (e) {
      if (this.hash && select(this.hash)) {
        e.preventDefault();
        const body = select("body");
        if (body.classList.contains("mobile-nav-active")) {
          body.classList.remove("mobile-nav-active");
          const navbarToggle = select(".mobile-nav-toggle");
          navbarToggle.classList.toggle("bi-list");
          navbarToggle.classList.toggle("bi-x");
        }
        scrollto(this.hash);
      }
    },
    true
  );

  /**
   * Scroll to hash on page load
   */
  window.addEventListener("load", () => {
    if (window.location.hash && select(window.location.hash)) {
      scrollto(window.location.hash);
    }
  });

  /**
   * Remove preloader immediately so it never blocks first paint
   */
  const preloader = select("#preloader");
  if (preloader) {
    preloader.remove();
  }

  /**
   * Hero typed effect
   */
  const typed = select(".typed");
  if (typed && typeof Typed !== "undefined") {
    const typedStrings = typed.getAttribute("data-typed-items").split(",");
    new Typed(".typed", {
      strings: typedStrings,
      loop: true,
      typeSpeed: 90,
      backSpeed: 45,
      backDelay: 1800,
    });
  }

  /**
   * Portfolio isotope and filter (relayouts as lazy images load)
   */
  let isotopeInitialized = false;
  const initPortfolioIsotope = () => {
    if (isotopeInitialized || typeof Isotope === "undefined") return;
    const portfolioContainer = select(".portfolio-container");
    if (!portfolioContainer) return;
    isotopeInitialized = true;

    const portfolioIsotope = new Isotope(portfolioContainer, {
      itemSelector: ".portfolio-item",
    });

    select(".portfolio-container img", true).forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", () => portfolioIsotope.layout(), { once: true });
      }
    });

    const portfolioFilters = select("#portfolio-flters li", true);
    on(
      "click",
      "#portfolio-flters li",
      function (e) {
        e.preventDefault();
        portfolioFilters.forEach((el) => el.classList.remove("filter-active"));
        this.classList.add("filter-active");
        portfolioIsotope.arrange({ filter: this.getAttribute("data-filter") });
        portfolioIsotope.once("arrangeComplete", () => {
          if (typeof AOS !== "undefined") AOS.refresh();
        });
      },
      true
    );
  };

  if (document.readyState !== "loading") {
    initPortfolioIsotope();
  } else {
    document.addEventListener("DOMContentLoaded", initPortfolioIsotope);
  }
  window.addEventListener("load", initPortfolioIsotope);

  /**
   * Portfolio lightboxes
   */
  if (typeof GLightbox !== "undefined") {
    GLightbox({ selector: ".portfolio-lightbox" });
    GLightbox({
      selector: ".portfolio-details-lightbox",
      width: "90%",
      height: "90vh",
    });
  }

  /**
   * Portfolio details slider (used on detail pages)
   */
  if (typeof Swiper !== "undefined" && select(".portfolio-details-slider")) {
    new Swiper(".portfolio-details-slider", {
      speed: 400,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: ".swiper-pagination", type: "bullets", clickable: true },
    });
  }

  /**
   * Animation on scroll (runs immediately instead of waiting for window.load)
   */
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 700,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }
})();
