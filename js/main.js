"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // ============================================================
  // Set current year in footer
  // ============================================================
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ============================================================
  // Navigation: Scroll-triggered background
  // ============================================================
  var navbar = document.getElementById("navbar");

  function updateNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateNavScroll, { passive: true });
  updateNavScroll();

  // ============================================================
  // Navigation: Active link on scroll (Intersection Observer)
  // ============================================================
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      link.classList.toggle("active", href === "#" + id);
    });
  }

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.getAttribute("id"));
        }
      });
    },
    {
      rootMargin: "-40% 0px -55% 0px",
      threshold: 0,
    },
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  // ============================================================
  // Navigation: Hamburger toggle + overlay close
  // ============================================================
  var hamburger = document.getElementById("hamburger");
  var navMenu = document.getElementById("nav-links");
  var overlay = null;

  function openMenu() {
    navMenu.classList.add("open");
    hamburger.classList.add("open");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";

    // create overlay
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.style.cssText =
        "position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:998;";
      overlay.addEventListener("click", closeMenu);
      document.body.appendChild(overlay);
    }
    overlay.style.display = "block";
  }

  function closeMenu() {
    navMenu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (overlay) {
      overlay.style.display = "none";
    }
  }

  hamburger.addEventListener("click", function () {
    if (navMenu.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navMenu.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Close on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu();
    }
  });

  // ============================================================
  // Hero: Auto-cycling slideshow
  // ============================================================
  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".dot");
  var currentSlide = 0;
  var slideshowInterval;

  function goToSlide(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");
    dots[currentSlide].setAttribute("aria-selected", "false");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
    dots[currentSlide].setAttribute("aria-selected", "true");
  }

  function startSlideshow() {
    slideshowInterval = setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 4800);
  }

  function resetSlideshow() {
    clearInterval(slideshowInterval);
    startSlideshow();
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      goToSlide(parseInt(this.dataset.index, 10));
      resetSlideshow();
    });
  });

  startSlideshow();

  // ============================================================
  // Services: Tab switching
  // ============================================================
  var tabBtns = document.querySelectorAll(".tab-btn");
  var tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = "tab-" + this.dataset.tab;

      tabBtns.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanels.forEach(function (p) {
        p.classList.remove("active");
      });

      this.classList.add("active");
      this.setAttribute("aria-selected", "true");

      var panel = document.getElementById(targetId);
      if (panel) {
        panel.classList.add("active");
      }
    });
  });

  // ============================================================
  // Contact form: Validation + success
  // ============================================================
  var contactForm = document.getElementById("contact-form");
  var formSuccess = document.getElementById("form-success");

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function showError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) {
      input.classList.add("error");
    }
    if (error) {
      error.textContent = message;
    }
  }

  function clearError(inputId, errorId) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) {
      input.classList.remove("error");
    }
    if (error) {
      error.textContent = "";
    }
  }

  if (contactForm) {
    // Live validation: clear errors on input
    ["name", "email", "subject", "message"].forEach(function (fieldId) {
      var input = document.getElementById(fieldId);
      if (input) {
        input.addEventListener("input", function () {
          clearError(fieldId, fieldId + "-error");
        });
      }
    });

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var subject = document.getElementById("subject").value.trim();
      var message = document.getElementById("message").value.trim();

      // Clear all previous errors
      ["name", "email", "subject", "message"].forEach(function (f) {
        clearError(f, f + "-error");
      });

      var valid = true;

      if (!name) {
        showError("name", "name-error", "Please enter your full name.");
        valid = false;
      }

      if (!email) {
        showError("email", "email-error", "Please enter your email address.");
        valid = false;
      } else if (!isValidEmail(email)) {
        showError(
          "email",
          "email-error",
          "Please enter a valid email address.",
        );
        valid = false;
      }

      if (!subject) {
        showError("subject", "subject-error", "Please enter a subject.");
        valid = false;
      }

      if (!message) {
        showError("message", "message-error", "Please enter your message.");
        valid = false;
      }

      if (valid) {
        contactForm.reset();
        formSuccess.style.display = "flex";
        formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });

        setTimeout(function () {
          formSuccess.style.display = "none";
        }, 9000);
      }
    });
  }
});
