document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");
  const goTopBtn = document.querySelector(".go-top");

  const noticeTrack = document.getElementById("noticeTrack");
  const noticePrev = document.getElementById("noticePrev");
  const noticeNext = document.getElementById("noticeNext");

  const yearEl = document.getElementById("year");

  // Footer year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Header scroll
  function updateHeaderOnScroll() {
    if (!header) return;

    if (window.innerWidth > 900) {
      if (window.scrollY > 10) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    } else {
      header.classList.add("scrolled");
    }
  }

  // Mobile menu open/close
  function openMobileMenu() {
    if (!header || !hamburger || !mobileNav) return;

    header.classList.add("menu-open");
    mobileNav.classList.add("is-open");
    hamburger.setAttribute("aria-expanded", "true");
    hamburger.setAttribute("aria-label", "모바일 메뉴 닫기");
    document.body.style.overflow = "hidden";
  }

  function closeAllAccordion() {
    const groups = document.querySelectorAll(".mobile-menu-group");

    groups.forEach((group) => {
      group.classList.remove("is-open");
      const button = group.querySelector(".mobile-menu-title");
      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    });
  }

  function closeMobileMenu() {
    if (!header || !hamburger || !mobileNav) return;

    header.classList.remove("menu-open");
    mobileNav.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "모바일 메뉴 열기");
    document.body.style.overflow = "";

    closeAllAccordion();
  }

  function toggleMobileMenu() {
    if (!mobileNav) return;

    if (mobileNav.classList.contains("is-open")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  // Mobile hamburger
  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleMobileMenu();
    });

    document.addEventListener("click", (e) => {
      if (window.innerWidth > 900) return;
      if (!header.contains(e.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) {
        closeMobileMenu();
      } else if (header) {
        header.classList.add("scrolled");
      }
    });
  }

  // Accordion menu
  const mobileMenuButtons = document.querySelectorAll(".mobile-menu-title");

  mobileMenuButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const parentGroup = button.closest(".mobile-menu-group");
      const isOpen = parentGroup.classList.contains("is-open");

      document.querySelectorAll(".mobile-menu-group").forEach((group) => {
        group.classList.remove("is-open");
        const groupButton = group.querySelector(".mobile-menu-title");
        if (groupButton) {
          groupButton.setAttribute("aria-expanded", "false");
        }
      });

      if (!isOpen) {
        parentGroup.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Submenu click -> close mobile menu
  if (mobileNav) {
    mobileNav.querySelectorAll(".mobile-submenu a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });
  }

  // Notice slider
  function noticeStep() {
    if (!noticeTrack) return 320;

    const card = noticeTrack.querySelector(".n-card");
    const gap = 14;

    return card ? card.getBoundingClientRect().width + gap : 320;
  }

  if (noticePrev && noticeTrack) {
    noticePrev.addEventListener("click", () => {
      noticeTrack.scrollLeft -= noticeStep();
    });
  }

  if (noticeNext && noticeTrack) {
    noticeNext.addEventListener("click", () => {
      noticeTrack.scrollLeft += noticeStep();
    });
  }

  // Hero Swiper
  if (typeof Swiper !== "undefined") {
    const heroEl = document.querySelector(".hero-swiper");

    if (heroEl) {
      new Swiper(".hero-swiper", {
        loop: true,
        speed: 700,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".hero-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        },
      });
    }
  }

  // Go top
  function updateGoTopButton() {
    if (!goTopBtn) return;

    if (window.scrollY > 300) {
      goTopBtn.classList.add("show");
    } else {
      goTopBtn.classList.remove("show");
    }
  }

  if (goTopBtn) {
    goTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // Common scroll
  function onScroll() {
    updateHeaderOnScroll();
    updateGoTopButton();
  }

  window.addEventListener("scroll", onScroll);

  // Init
  updateHeaderOnScroll();
  updateGoTopButton();
});

