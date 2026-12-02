(function () {
  const btnEs = document.getElementById("btn-es");
  const btnEn = document.getElementById("btn-en");
  const btnPt = document.getElementById("btn-pt");
  const themeBtn = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");

  function applyLanguage(lang) {
    const dict = (window.PAGE_TRANSLATIONS && window.PAGE_TRANSLATIONS[lang]) ||
                 (window.PAGE_TRANSLATIONS && window.PAGE_TRANSLATIONS.es);
    if (!dict) return;

    document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
    if (dict.page_title) {
      document.title = dict.page_title;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    if (btnEs) btnEs.setAttribute("aria-pressed", lang === "es" ? "true" : "false");
    if (btnEn) btnEn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    if (btnPt) btnPt.setAttribute("aria-pressed", lang === "pt" ? "true" : "false");

    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch (e) {}
  }

  function initLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "es" || urlLang === "pt") {
      applyLanguage(urlLang);
      return;
    }
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved === "en" || saved === "es" || saved === "pt") {
        applyLanguage(saved);
        return;
      }
    } catch (e) {}
    applyLanguage("es");
  }

  function initTheme() {
    let savedTheme = "auto";
    try {
      savedTheme = localStorage.getItem("portfolio_theme") || "auto";
    } catch (e) {}
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  if (btnEs) btnEs.addEventListener("click", function () { applyLanguage("es"); });
  if (btnEn) btnEn.addEventListener("click", function () { applyLanguage("en"); });
  if (btnPt) btnPt.addEventListener("click", function () { applyLanguage("pt"); });

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme") || "auto";
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const next = (current === "dark" || (current === "auto" && prefersDark)) ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio_theme", next);
      } catch (e) {}
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initTheme();
  initLanguage();
})();
