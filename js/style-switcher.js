/* ==========================================================================
   Theme Color & Light/Dark Mode Switcher (Sidebar + Mobile Header Sync)
   ========================================================================== */

(function () {
  const THEME_STORAGE_KEY = "portfolio-theme";
  const SKIN_STORAGE_KEY = "portfolio-skin";

  const alternateStyles = document.querySelectorAll(".alternate-style");
  const colorButtons = document.querySelectorAll(".color-btn");
  const themeToggleButtons = document.querySelectorAll(".js-theme-toggle");
  const themeLabels = document.querySelectorAll(".js-theme-label");
  const paletteToggleBtn = document.querySelector(".js-palette-toggle");
  const colorPopover = document.getElementById("mobile-color-popover");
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

  function syncThemeUI() {
    const isDark = document.body.classList.contains("dark");

    themeToggleButtons.forEach((btn) => {
      const icon = btn.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-sun", "fa-moon");
        icon.classList.add(isDark ? "fa-sun" : "fa-moon");
      }
      btn.setAttribute(
        "aria-label",
        isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
      );
      btn.setAttribute("title", isDark ? "Chế độ sáng" : "Chế độ tối");
    });

    themeLabels.forEach((label) => {
      label.textContent = isDark ? "Sáng" : "Tối";
    });
  }

  function setPopoverState(open) {
    if (!colorPopover || !paletteToggleBtn) return;
    colorPopover.classList.toggle("open", open);
    paletteToggleBtn.setAttribute("aria-expanded", String(open));
  }

  // Expose globally for compatibility
  window.setActiveStyle = setActiveStyle;

  colorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const skin = btn.dataset.skin;
      if (skin) {
        setActiveStyle(skin);
        setPopoverState(false);
      }
    });
  });

  themeToggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      syncThemeUI();
      try {
        localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  });

  if (paletteToggleBtn && colorPopover) {
    paletteToggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const dropdownMenu = document.querySelector(".dropdown_menu");
      const toggleBtn = document.querySelector(".toggle-btn");
      if (dropdownMenu && dropdownMenu.classList.contains("open")) {
        dropdownMenu.classList.remove("open");
        if (toggleBtn) {
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.setAttribute("aria-label", "Mở menu điều hướng");
          const icon = toggleBtn.querySelector("i");
          if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
          }
        }
      }
      setPopoverState(!colorPopover.classList.contains("open"));
    });

    document.addEventListener("click", (event) => {
      if (
        colorPopover.classList.contains("open") &&
        !colorPopover.contains(event.target) &&
        !paletteToggleBtn.contains(event.target)
      ) {
        setPopoverState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && colorPopover.classList.contains("open")) {
        setPopoverState(false);
        paletteToggleBtn.focus();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (colorPopover.classList.contains("open")) {
          setPopoverState(false);
        }
      },
      { passive: true }
    );
  }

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

  syncThemeUI();
})();
