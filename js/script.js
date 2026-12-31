/* ==========================================================================
   Portfolio Main Script
   - Typing animation (with graceful fallback)
   - Mobile navigation menu (accessible)
   - Scroll spy active nav highlighting
   - Scroll progress bar & Back-to-top button
   - Scroll reveal & animated proficiency bars
   - AJAX Web3Forms submission with inline status feedback
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------------- Typing Animation ---------------- */
  const typingEl = document.querySelector(".typing");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typingEl && typeof window.Typed === "function" && !prefersReducedMotion) {
    typingEl.textContent = "";
    new window.Typed(".typing", {
      strings: [
        "Data Engineer / Kỹ sư dữ liệu",
        "Data Scientist / Nhà khoa học dữ liệu",
        "Python &amp; RAG / LLM Developer",
      ],
      typeSpeed: 65,
      backSpeed: 38,
      backDelay: 1600,
      startDelay: 300,
      loop: true,
      smartBackspace: true,
    });
  }

  /* ---------------- Mobile Menu ---------------- */
  const toggleBtn = document.querySelector(".toggle-btn");
  const toggleBtnIcon = toggleBtn ? toggleBtn.querySelector("i") : null;
  const dropdownMenu = document.querySelector(".dropdown_menu");

  function setMobileMenuState(open) {
    if (!dropdownMenu || !toggleBtn) return;
    dropdownMenu.classList.toggle("open", open);
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.setAttribute(
      "aria-label",
      open ? "Đóng menu điều hướng" : "Mở menu điều hướng"
    );
    if (toggleBtnIcon) {
      toggleBtnIcon.classList.remove("fa-bars", "fa-xmark");
      toggleBtnIcon.classList.add(open ? "fa-xmark" : "fa-bars");
    }
  }

  if (toggleBtn && dropdownMenu) {
    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const colorPopover = document.getElementById("mobile-color-popover");
      const paletteBtn = document.querySelector(".js-palette-toggle");
      if (colorPopover && colorPopover.classList.contains("open")) {
        colorPopover.classList.remove("open");
        if (paletteBtn) paletteBtn.setAttribute("aria-expanded", "false");
      }
      const isOpen = dropdownMenu.classList.contains("open");
      setMobileMenuState(!isOpen);
    });

    document.addEventListener("click", (event) => {
      if (
        dropdownMenu.classList.contains("open") &&
        !toggleBtn.contains(event.target) &&
        !dropdownMenu.contains(event.target)
      ) {
        setMobileMenuState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dropdownMenu.classList.contains("open")) {
        setMobileMenuState(false);
        toggleBtn.focus();
      }
    });
  }

  /* ---------------- Smooth Navigation & Close Mobile Drawer ---------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });

      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", targetId);
      }

      setMobileMenuState(false);
    });
  });

  /* ---------------- Scroll Spy Active Nav ---------------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ---------------- Scroll Reveal & Skill Bars ---------------- */
  const revealElements = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-in[data-width]");

  function fillProgressBars(container) {
    container.querySelectorAll(".progress-in[data-width]").forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            fillProgressBars(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    progressBars.forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
  }

  /* ---------------- Scroll Progress & Back-to-Top ---------------- */
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const backToTopBtn = document.getElementById("backToTopBtn");

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollTop > 420);
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ---------------- Contact Form AJAX Submission ---------------- */
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("contactSubmitBtn");
  const statusEl = document.getElementById("contactFormStatus");

  function showFormStatus(type, message) {
    if (!statusEl) return;
    statusEl.className = `form-status show ${type}`;
    statusEl.innerHTML =
      type === "success"
        ? `<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${message}</span>`
        : `<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>${message}</span>`;
  }

  if (contactForm && submitBtn) {
    const defaultBtnHtml = submitBtn.innerHTML;

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>Đang gửi...</span>';

      if (statusEl) {
        statusEl.className = "form-status";
        statusEl.textContent = "";
      }

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });
        const result = await response.json();

        if (response.ok && result.success) {
          showFormStatus("success", "Cảm ơn bạn! Tin nhắn đã được gửi thành công.");
          contactForm.reset();
        } else {
          showFormStatus(
            "error",
            result.message || "Không thể gửi tin nhắn lúc này. Vui lòng thử lại sau."
          );
        }
      } catch (error) {
        showFormStatus(
          "error",
          "Lỗi kết nối mạng. Bạn có thể gửi email trực tiếp tới truongvantthong@gmail.com."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultBtnHtml;
      }
    });
  }

  /* ---------------- Dynamic Copyright Year ---------------- */
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll(".js-copyright-year").forEach((el) => {
    el.textContent = currentYear;
  });
});
