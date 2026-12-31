/* ==========================================================================
   Theme Color & Light/Dark Mode Switcher (with localStorage persistence)
   ========================================================================== */

(function () {
  const THEME_STORAGE_KEY = "portfolio-theme";
  const SKIN_STORAGE_KEY = "portfolio-skin";

  const switcher = document.querySelector(".style-switcher");
  const switcherToggler = document.querySelector(".style-switcher-toggler");
  const dayNightBtn = document.querySelector(".day-night");
  const dayNightIcon = dayNightBtn ? dayNightBtn.querySelector("i") : null;
  const alternateStyles = document.querySelectorAll(".alternate-style");
  const colorButtons = document.querySelectorAll(".style-switcher .color-btn");
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const SKIN_HEX = {
    color: "#4f46e5",
    "color-1": "#e11d48",
    "color-2": "#059669",
    "color-3": "#0284c7",
    "color-4": "#7c3aed",
    "color-5": "#ea580c",
  };

  function setActiveStyle(color) {
    if (!color) return;

    alternateStyles.forEach((style) => {
      if (style.getAttribute("title") === color) {
        style.removeAttribute("disabled");
      } else {
        style.setAttribute("disabled", "true");
      }
    });

    colorButtons.forEach((btn) => {
      const isMatch = btn.dataset.skin === color;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (metaThemeColor && SKIN_HEX[color]) {
      metaThemeColor.setAttribute("content", SKIN_HEX[color]);
    }

    try {
      localStorage.setItem(SKIN_STORAGE_KEY, color);
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function syncThemeIcon() {
    if (!dayNightIcon) return;
    const isDark = document.body.classList.contains("dark");
    dayNightIcon.classList.remove("fa-sun", "fa-moon");
    dayNightIcon.classList.add(isDark ? "fa-sun" : "fa-moon");
    if (dayNightBtn) {
      dayNightBtn.setAttribute(
        "aria-label",
        isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
      );
      dayNightBtn.setAttribute(
        "title",
        isDark ? "Chế độ sáng" : "Chế độ tối"
      );
    }
  }

  function closeSwitcher() {
    if (!switcher) return;
    switcher.classList.remove("open");
    if (switcherToggler) {
      switcherToggler.setAttribute("aria-expanded", "false");
    }
  }

  // Expose globally for backward compatibility
  window.setActiveStyle = setActiveStyle;

  if (switcher && switcherToggler) {
    switcherToggler.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = switcher.classList.toggle("open");
      switcherToggler.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (switcher.classList.contains("open") && !switcher.contains(event.target)) {
        closeSwitcher();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && switcher.classList.contains("open")) {
        closeSwitcher();
        switcherToggler.focus();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (switcher.classList.contains("open")) {
          closeSwitcher();
        }
      },
      { passive: true }
    );
  }

  colorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const skin = btn.dataset.skin;
      if (skin) {
        setActiveStyle(skin);
      }
    });
  });

  if (dayNightBtn) {
    dayNightBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      syncThemeIcon();
      try {
        localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  }

  // Initialize saved skin & sync theme icon on load
  try {
    const savedSkin = localStorage.getItem(SKIN_STORAGE_KEY);
    if (savedSkin && SKIN_HEX[savedSkin]) {
      setActiveStyle(savedSkin);
    } else {
      setActiveStyle("color");
    }
  } catch (e) {
    setActiveStyle("color");
  }

  syncThemeIcon();
})();
