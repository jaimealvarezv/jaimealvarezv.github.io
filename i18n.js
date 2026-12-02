(function () {
  const btnEs = document.getElementById("btn-es");
  const btnEn = document.getElementById("btn-en");
  const btnPt = document.getElementById("btn-pt");
  const themeBtn = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");

  function applyLanguage(lang, saveChoice) {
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

    if (saveChoice) {
      try {
        localStorage.setItem("portfolio_lang", lang);
      } catch (e) {}
    }
  }

  function detectBrowserLanguage() {
    const list = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "es"];

    for (let i = 0; i < list.length; i++) {
      const code = String(list[i] || "").toLowerCase().slice(0, 2);
      if (code === "pt" || code === "en" || code === "es") {
        return code;
      }
    }
    return "en";
  }

  function initLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "es" || urlLang === "pt") {
      applyLanguage(urlLang, false);
      return;
    }
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved === "en" || saved === "es" || saved === "pt") {
        applyLanguage(saved, false);
        return;
      }
    } catch (e) {}
    applyLanguage(detectBrowserLanguage(), false);
  }

  function initTheme() {
    let savedTheme = "auto";
    try {
      savedTheme = localStorage.getItem("portfolio_theme") || "auto";
    } catch (e) {}
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  if (btnEs) btnEs.addEventListener("click", function () { applyLanguage("es", true); });
  if (btnEn) btnEn.addEventListener("click", function () { applyLanguage("en", true); });
  if (btnPt) btnPt.addEventListener("click", function () { applyLanguage("pt", true); });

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

  // Optional screenshot lightbox
  document.addEventListener("click", function (e) {
    const thumb = e.target.closest("[data-lightbox-img]");
    if (!thumb) return;
    let dlg = document.getElementById("shot-lightbox");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "shot-lightbox";
      dlg.className = "lightbox";
      dlg.innerHTML =
        '<div class="lightbox-head">' +
          '<span class="lightbox-title" id="lb-title"></span>' +
          '<button type="button" class="icon-btn" id="lb-close" aria-label="Close">✕</button>' +
        '</div>' +
        '<img class="lightbox-img" id="lb-img" alt="" />';
      document.body.appendChild(dlg);
      dlg.querySelector("#lb-close").addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
    }
    const imgSrc = thumb.getAttribute("data-lightbox-img");
    const caption = thumb.getAttribute("data-lightbox-title") || "";
    dlg.querySelector("#lb-title").textContent = caption;
    const lbImg = dlg.querySelector("#lb-img");
    lbImg.src = imgSrc;
    lbImg.alt = caption;
    if (typeof dlg.showModal === "function") {
      dlg.showModal();
    } else {
      window.open(imgSrc, "_blank");
    }
  });

  initTheme();
  initLanguage();
})();
