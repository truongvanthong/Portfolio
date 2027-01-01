/* ==========================================================================
   Portfolio Main Script
   - Typing animation (with graceful fallback)
   - Interactive Online CV Preview Modal (lazy-loaded PDF iframe)
   - Cursor spotlight glow & smooth 3D card micro-tilt
   - Staggered scroll reveal, animated metric counters & skill bars
   - One-click contact copy with toast feedback
   - Accessible mobile navigation, scroll spy, scroll progress & Web3Forms
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCoarsePointer =
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  /* ---------------- Typing Animation ---------------- */
  const typingEl = document.querySelector(".typing");

  if (typingEl && typeof window.Typed === "function" && !prefersReducedMotion) {
    typingEl.textContent = "";
    new window.Typed(".typing", {
      strings: [
        "Kỹ sư Dữ liệu (Data Engineer)",
        "Kỹ sư Khoa học Dữ liệu (Data Scientist)",
        "Python &amp; AI / RAG Engineer",
      ],
      typeSpeed: 62,
      backSpeed: 36,
      backDelay: 1700,
      startDelay: 320,
      loop: true,
      smartBackspace: true,
    });
  }

  /* ---------------- Online CV Preview Modal ---------------- */
  const cvModal = document.getElementById("cvPreviewModal");
  const cvModalFrame = document.getElementById("cvModalFrame");
  const cvModalLoader = document.getElementById("cvModalLoader");
  const openCvTriggers = document.querySelectorAll(".js-open-cv-modal");
  const closeCvTriggers = document.querySelectorAll("[data-close-cv-modal]");
  let lastFocusedBeforeModal = null;
  let cvFrameLoaded = false;

  function openCvModal(triggerEl) {
    if (!cvModal) return;
    lastFocusedBeforeModal = triggerEl || document.activeElement;

    if (cvModalFrame && !cvFrameLoaded && cvModalFrame.dataset.src) {
      if (cvModalLoader) cvModalLoader.classList.remove("hidden");
      cvModalFrame.src = cvModalFrame.dataset.src;
      cvFrameLoaded = true;
      // Fallback hide loader in case PDF plugin doesn't fire load reliably
      window.setTimeout(() => {
        if (cvModalLoader) cvModalLoader.classList.add("hidden");
      }, 2200);
    }

    cvModal.classList.add("open");
    cvModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeBtn = cvModal.querySelector(".cv-close-btn");
    if (closeBtn) {
      window.setTimeout(() => closeBtn.focus(), 60);
    }
  }

  function closeCvModal() {
    if (!cvModal || !cvModal.classList.contains("open")) return;
    cvModal.classList.remove("open");
    cvModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  if (cvModalFrame) {
    cvModalFrame.addEventListener("load", () => {
      if (cvModalLoader) cvModalLoader.classList.add("hidden");
    });
  }

  openCvTriggers.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      openCvModal(btn);
    });
  });

  closeCvTriggers.forEach((el) => {
    el.addEventListener("click", closeCvModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cvModal && cvModal.classList.contains("open")) {
      closeCvModal();
    }
  });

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

  /* ---------------- Animated Metric Counters ---------------- */
  function animateCounter(el) {
    if (!el || el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion || Number.isNaN(target)) {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      el.textContent = `${current.toFixed(decimals)}${suffix}`;
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    }

    window.requestAnimationFrame(step);
  }

  // Trigger Hero counters shortly after hero entrance
  const homeSection = document.getElementById("home");
  if (homeSection) {
    window.setTimeout(() => {
      homeSection.querySelectorAll(".js-counter").forEach(animateCounter);
    }, 520);
  }

  /* ---------------- Staggered Scroll Reveal & Skill Bars ---------------- */
  document.querySelectorAll(".reveal-stagger").forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      child.style.setProperty("--stagger", String(index));
    });
  });

  const revealElements = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-in[data-width]");

  function activateSectionEffects(container) {
    container.querySelectorAll(".progress-in[data-width]").forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
    container.querySelectorAll(".js-counter").forEach(animateCounter);

    container.querySelectorAll(".reveal-stagger").forEach((group) => {
      const totalDelay = Math.min(group.children.length * 75 + 620, 1200);
      window.setTimeout(() => {
        group.classList.add("stagger-done");
      }, totalDelay);
    });
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            activateSectionEffects(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => {
      el.classList.add("is-visible");
      activateSectionEffects(el);
    });
    progressBars.forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
  }

  /* ---------------- Interactive Cursor Spotlight & 3D Micro-Tilt ---------------- */
  if (!prefersReducedMotion && !isCoarsePointer) {
    document.querySelectorAll(".js-spotlight").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (event) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
        },
        { passive: true }
      );
    });

    document.querySelectorAll(".js-tilt").forEach((el) => {
      const maxTilt = parseFloat(el.dataset.tiltMax || "3.5");
      let rafId = null;

      el.addEventListener(
        "pointermove",
        (event) => {
          if (rafId) window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(() => {
            const rect = el.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width - 0.5;
            const py = (event.clientY - rect.top) / rect.height - 0.5;
            const rotY = px * maxTilt * 2;
            const rotX = -py * maxTilt * 2;
            el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
          });
        },
        { passive: true }
      );

      el.addEventListener("pointerleave", () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        el.style.transform = "";
      });
    });
  }

  /* ---------------- One-Click Copy to Clipboard + Toast ---------------- */
  const copyToast = document.getElementById("copyToast");
  const copyToastText = document.getElementById("copyToastText");
  let toastTimer = null;

  function showCopyToast(message) {
    if (!copyToast || !copyToastText) return;
    copyToastText.textContent = message;
    copyToast.classList.add("show");
    copyToast.setAttribute("aria-hidden", "false");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      copyToast.classList.remove("show");
      copyToast.setAttribute("aria-hidden", "true");
    }, 2400);
  }

  document.querySelectorAll(".js-copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      const label = btn.dataset.copyLabel || "thông tin";
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        const icon = btn.querySelector("i");
        btn.classList.add("copied");
        if (icon) {
          icon.classList.remove("fa-copy");
          icon.classList.add("fa-check");
        }
        showCopyToast(`Đã sao chép ${label}: ${text}`);
        window.setTimeout(() => {
          btn.classList.remove("copied");
          if (icon) {
            icon.classList.remove("fa-check");
            icon.classList.add("fa-copy");
          }
        }, 1800);
      } catch (err) {
        showCopyToast(`Không thể tự sao chép — giá trị: ${text}`);
      }
    });
  });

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
