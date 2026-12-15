// js/layout.js — Navbar Global Responsif (Hamburger Drawer), Footer, Tema, & Toast

const EkoTheme = (() => {
  const THEME_KEY = "ekopolis_theme_v1";

  function get() {
    return localStorage.getItem(THEME_KEY) || "dark";
  }

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    window.dispatchEvent(new CustomEvent("ekopolis:themeChanged", { detail: { theme } }));
  }

  function toggle() {
    const next = get() === "dark" ? "light" : "dark";
    apply(next);
    return next;
  }

  return { get, apply, toggle };
})();

// Helper Toast Global
window.EkoToast = (message) => {
  let toast = document.getElementById("eko-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "eko-toast";
    toast.className = "eko-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window._ekoToastTimer);
  window._ekoToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
};

// Helper Custom Modal Global (Pengganti confirm() & alert() bawaan browser)
window.EkoModal = (() => {
  function open({
    title = "Konfirmasi",
    message = "",
    confirmText = "Ya, Lanjutkan",
    cancelText = "Batal",
    variant = "info", // "info" | "warning" | "danger"
    showCancel = true
  }) {
    return new Promise((resolve) => {
      const existing = document.getElementById("eko-modal-backdrop");
      if (existing) existing.remove();

      const icons = {
        danger: "⚠️",
        warning: "🔄",
        info: "ℹ️"
      };

      const backdrop = document.createElement("div");
      backdrop.id = "eko-modal-backdrop";
      backdrop.className = "eko-modal-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");

      const confirmBtnClass = variant === "danger" ? "btn-danger-solid" : "btn-primary";

      backdrop.innerHTML = `
        <div class="glass-panel eko-modal eko-modal--${variant}">
          <div class="eko-modal-header">
            <div class="eko-modal-icon" aria-hidden="true">${icons[variant] || icons.info}</div>
            <h3 class="eko-modal-title"></h3>
          </div>
          <p class="eko-modal-msg"></p>
          <div class="eko-modal-actions">
            ${showCancel ? `<button type="button" class="btn btn-ghost" data-modal-action="cancel"></button>` : ""}
            <button type="button" class="btn ${confirmBtnClass}" data-modal-action="confirm"></button>
          </div>
        </div>
      `;

      // Isi teks via textContent agar aman dari injeksi HTML
      backdrop.querySelector(".eko-modal-title").textContent = title;
      backdrop.querySelector(".eko-modal-msg").textContent = message;

      const btnConfirm = backdrop.querySelector('[data-modal-action="confirm"]');
      const btnCancel = backdrop.querySelector('[data-modal-action="cancel"]');
      btnConfirm.textContent = confirmText;
      if (btnCancel) btnCancel.textContent = cancelText;

      document.body.appendChild(backdrop);

      requestAnimationFrame(() => backdrop.classList.add("open"));
      btnConfirm.focus();

      function close(result) {
        document.removeEventListener("keydown", onKeyDown);
        backdrop.classList.remove("open");
        setTimeout(() => backdrop.remove(), 200);
        resolve(result);
      }

      function onKeyDown(e) {
        if (e.key === "Escape") close(false);
      }

      btnConfirm.addEventListener("click", () => close(true));
      if (btnCancel) btnCancel.addEventListener("click", () => close(false));
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) close(false);
      });
      document.addEventListener("keydown", onKeyDown);
    });
  }

  return {
    confirm(options) {
      return open({ showCancel: true, ...options });
    },
    alert(options) {
      return open({ showCancel: false, confirmText: "Mengerti", ...options });
    }
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  const navContainer = document.getElementById("app-navbar");
  const currentPage = document.body.dataset.page || "dashboard";

  const NAV_ITEMS = [
  { id: "home", label: "Beranda", href: "index.html" },
  { id: "dashboard", label: "Dashboard", href: "dashboard.html" },
  { id: "compass", label: "1. Kompas", href: "compass.html" },
  { id: "heatmap", label: "2. Peta", href: "heatmap.html" },
  { id: "calculator", label: "3. Fiskal", href: "calculator.html" },
  { id: "apbn", label: "4. APBN", href: "apbn.html" },
  { id: "crisis", label: "5. Krisis", href: "crisis.html" }
  ];

  function renderThemeButtonContent(theme) {
    return theme === "dark"
      ? `☀️ <span class="theme-label">Terang</span>`
      : `🌙 <span class="theme-label">Gelap</span>`;
  }

  function getCompletedMap() {
    if (typeof EkoState !== "undefined" && EkoState.get) {
      return EkoState.get().completed || {};
    }
    return {};
  }

  function buildNavLinks() {
    const completed = getCompletedMap();
    return NAV_ITEMS.map((item) => {
      const isDone = Boolean(completed[item.id]);
      const dotHtml = isDone ? `<span class="nav-dot" title="Modul selesai"></span>` : "";
      return `
        <a href="${item.href}" class="nav-btn ${item.id === currentPage ? "active" : ""}">
          <span>${item.label}</span>
          ${dotHtml}
        </a>
      `;
    }).join("");
  }

  // 1. Render Navbar Global + Drawer Mobile
  if (navContainer) {
    const currentTheme = EkoTheme.get();

    navContainer.innerHTML = `
      <div class="topbar-bar">
        <a href="index.html" class="brand">
          <div class="brand-logo">EP</div>
          <div>
            <h1 class="brand-title">EkoPolis</h1>
            <p class="brand-sub">Laboratorium Ekonomi & Kebijakan</p>
          </div>
        </a>

        <div class="topbar-actions">
          <button id="btn-theme-toggle" class="theme-toggle" type="button" aria-label="Ganti Tema">
            ${renderThemeButtonContent(currentTheme)}
          </button>
          <button id="btn-menu-toggle" class="menu-toggle" type="button" aria-label="Buka Menu Navigasi" aria-expanded="false">
            ☰
          </button>
        </div>
      </div>

      <nav id="global-nav-menu" class="nav-menu" aria-label="Navigasi Modul">
        ${buildNavLinks()}
      </nav>
    `;

    const toggleBtn = document.getElementById("btn-theme-toggle");
    const menuBtn = document.getElementById("btn-menu-toggle");
    const navMenuEl = document.getElementById("global-nav-menu");

    function closeMenu() {
      navContainer.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    }

    toggleBtn.addEventListener("click", () => {
      const nextTheme = EkoTheme.toggle();
      toggleBtn.innerHTML = renderThemeButtonContent(nextTheme);
    });

    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navContainer.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "✕" : "☰";
    });

    document.addEventListener("click", (e) => {
      if (!navContainer.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    // Perbarui titik hijau di menu saat progres modul berubah
    window.addEventListener("ekopolis:stateChanged", () => {
      navMenuEl.innerHTML = buildNavLinks();
    });
  }

  // 2. Render Footer Otomatis ke Semua Halaman
  const appShell = document.querySelector(".app-shell");
  if (appShell && !document.getElementById("app-footer")) {
    const footer = document.createElement("footer");
    footer.id = "app-footer";
    footer.className = "glass-panel app-footer";
    footer.innerHTML = `
      <div>
        <strong>EkoPolis</strong> — Laboratorium Interaktif Ekonomi & Kebijakan Publik
        <p class="muted-text small-note">
          Seluruh parameter pajak, APBN, dan skenario krisis bersifat simulasi edukatif berbasis sisi klien (localStorage).
        </p>
      </div>
      <div class="footer-links">
        <a href="index.html">Beranda</a>
        <a href="dashboard.html">Dashboard</a>
        <a href="compass.html">Kompas</a>
        <a href="heatmap.html">Peta</a>
        <a href="calculator.html">Fiskal</a>
        <a href="apbn.html">APBN</a>
        <a href="crisis.html">Krisis</a>
      </div>
    `;
    appShell.appendChild(footer);
  }
});