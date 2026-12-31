/* ==========================================================================
   LJ Diverse Risk Solutions — Shared Layout, Bilingual Engine, Modals & Forms
   Plain ES6 JavaScript — zero external dependencies.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "lj_lang";
  const PHONE_DISPLAY = "(201) 325-1786";
  const PHONE_HREF = "tel:+12013251786";
  const EMAIL_DISPLAY = "jmedina@ljdiverserisksolutions.com";
  const EMAIL_HREF = "mailto:jmedina@ljdiverserisksolutions.com";

  const NAV_ITEMS = [
    { id: "home", href: "index.html", key: "nav.home" },
    { id: "about", href: "about.html", key: "nav.about" },
    { id: "solutions", href: "insurance-solutions.html", key: "nav.solutions" },
    { id: "industries", href: "industries.html", key: "nav.industries" },
    { id: "resources", href: "client-resources.html", key: "nav.resources" },
    { id: "contact", href: "contact.html", key: "nav.contact" }
  ];

  const INDUSTRY_IMAGES = {
    contractors: "images/industry-contractors.jpg",
    trucking: "images/industry-trucking.jpg",
    restaurants: "images/industry-restaurants.jpg",
    retail: "images/industry-retail.jpg",
    "real-estate": "images/industry-real-estate.jpg",
    professional: "images/industry-professional.jpg"
  };

  let currentLang = readSavedLang();
  let activeModalContext = null; // { type: 'coverage'|'industry', id: string }
  let contactAutoTopic = null;

  /* ------------------------------------------------------------------------
     Translation Helpers
     ------------------------------------------------------------------------ */

  function readSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") return saved;
    } catch (_) {
      // localStorage may be unavailable in restricted contexts
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage write failure
    }
  }

  function t(path, lang = currentLang) {
    const dict = (window.LJ_TRANSLATIONS && window.LJ_TRANSLATIONS[lang]) || {};
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), dict);
  }

  function applyTranslations(lang) {
    currentLang = lang === "es" ? "es" : "en";
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    // Page title & meta description
    const body = document.body;
    if (body.dataset.metaTitle) {
      const translatedTitle = t(body.dataset.metaTitle);
      if (translatedTitle) document.title = translatedTitle;
    }
    if (body.dataset.metaDesc) {
      const translatedDesc = t(body.dataset.metaDesc);
      const metaDesc = document.querySelector('meta[name="description"]');
      if (translatedDesc && metaDesc) metaDesc.setAttribute("content", translatedDesc);
    }

    // Text content
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val !== null) el.textContent = val;
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val !== null) el.setAttribute("placeholder", val);
    });

    // Image alt attributes
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const val = t(el.dataset.i18nAlt);
      if (val !== null) el.setAttribute("alt", val);
    });

    // ARIA labels
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const val = t(el.dataset.i18nAria);
      if (val !== null) el.setAttribute("aria-label", val);
    });

    // Sync EN | ES toggle button states
    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      const isSelected = btn.dataset.langChoice === currentLang;
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    // If modal is open, re-render its content in the newly selected language
    if (activeModalContext) {
      populateDetailModal(activeModalContext.type, activeModalContext.id);
    }

    // Sync active Contact topic pill's dynamic helper note and textarea placeholder
    syncContactTopicCopy();
  }

  /* ------------------------------------------------------------------------
     Shared Header, Mobile Navigation Drawer, and Shared Footer
     ------------------------------------------------------------------------ */

  function brandMarkup() {
    return `
      <!-- Logo image: replace /images/logo.png anytime to update branding site-wide -->
      <img
        src="images/logo.png"
        alt="LJ Diverse Risk Solutions"
        class="brand__logo"
        width="38"
        height="37"
        onerror="this.closest('.brand').classList.add('brand--fallback')"
      >
      <span class="brand__wordmark" aria-hidden="true">
        <span data-i18n="common.brandLine1">Diverse Risk</span>
        <span data-i18n="common.brandLine2">Solutions</span>
      </span>
      <span class="brand__fallback" data-i18n="common.brandFull">LJ Diverse Risk Solutions</span>
    `;
  }

  function renderSharedHeaderAndFooter() {
    const activePage = document.body.dataset.page || "";
    const headerEl = document.getElementById("site-header");
    const footerEl = document.getElementById("site-footer");

    if (headerEl) {
      const navLinksHtml = NAV_ITEMS.map((item) => {
        const currentAttr = item.id === activePage ? ' aria-current="page"' : "";
        return `<li><a class="primary-nav__link" href="${item.href}" data-i18n="${item.key}"${currentAttr}></a></li>`;
      }).join("");

      headerEl.innerHTML = `
        <a class="skip-link visually-hidden" href="#main-content" data-i18n="common.skipToContent">Skip to main content</a>
        <div class="container header-inner">
          <a class="brand" href="index.html" aria-label="LJ Diverse Risk Solutions">
            ${brandMarkup()}
          </a>

          <nav class="primary-nav" aria-label="Primary">
            <ul class="primary-nav__list">
              ${navLinksHtml}
            </ul>
          </nav>

          <div class="header-actions">
            <div class="lang-toggle" role="group" data-i18n-aria="common.langToggleLabel" aria-label="Switch language">
              <button type="button" class="lang-toggle__btn" data-lang-choice="en" aria-pressed="true">EN</button>
              <span class="lang-toggle__divider" aria-hidden="true"></span>
              <button type="button" class="lang-toggle__btn" data-lang-choice="es" aria-pressed="false">ES</button>
            </div>

            <a class="btn btn--primary btn--header" href="get-a-quote.html" data-i18n="nav.quote">Get a Quote</a>

            <button
              type="button"
              id="drawer-open"
              class="menu-toggle"
              aria-expanded="false"
              aria-controls="nav-drawer"
              data-i18n-aria="common.openMenu"
              aria-label="Open navigation menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      `;
    }

    // Mobile Navigation Drawer (<dialog> per Modern Web Guidance)
    if (!document.getElementById("nav-drawer")) {
      const drawerLinksHtml = NAV_ITEMS.map((item) => {
        const currentAttr = item.id === activePage ? ' aria-current="page"' : "";
        return `<li><a class="Drawer-link" href="${item.href}" data-i18n="${item.key}"${currentAttr}></a></li>`;
      }).join("");

      const drawerEl = document.createElement("dialog");
      drawerEl.id = "nav-drawer";
      drawerEl.className = "Drawer";
      drawerEl.setAttribute("data-i18n-aria", "common.navDrawerLabel");
      drawerEl.setAttribute("aria-label", "Site navigation");
      drawerEl.innerHTML = `
        <div class="Drawer-scroller">
          <nav class="Drawer-sheet" aria-label="Mobile navigation">
            <div class="Drawer-head">
              <a class="brand" href="index.html" aria-label="LJ Diverse Risk Solutions">
                ${brandMarkup()}
              </a>
              <button
                type="button"
                id="drawer-close"
                class="Drawer-close"
                autofocus
                data-i18n-aria="common.closeMenu"
                aria-label="Close navigation menu"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
                </svg>
              </button>
            </div>

            <ul class="Drawer-links">
              ${drawerLinksHtml}
            </ul>

            <div class="Drawer-cta">
              <a class="btn btn--primary btn--full" href="get-a-quote.html" data-i18n="nav.quote">Get a Quote</a>
            </div>

            <div class="Drawer-foot">
              <a href="${PHONE_HREF}">${PHONE_DISPLAY}</a>
              <a href="${EMAIL_HREF}">${EMAIL_DISPLAY}</a>
              <span data-i18n="common.bilingualService">Bilingual service: English &amp; Español</span>
            </div>
          </nav>
        </div>
      `;
      document.body.appendChild(drawerEl);
    }

    if (footerEl) {
      const year = new Date().getFullYear();
      const quickLinksHtml = [
        ...NAV_ITEMS,
        { id: "quote", href: "get-a-quote.html", key: "nav.quote" }
      ]
        .map((item) => `<li><a href="${item.href}" data-i18n="${item.key}"></a></li>`)
        .join("");

      footerEl.innerHTML = `
        <div class="container">
          <div class="footer-main">
            <div class="footer-brand-block">
              <a class="brand" href="index.html" aria-label="LJ Diverse Risk Solutions">
                ${brandMarkup()}
              </a>
              <p class="footer-tagline" data-i18n="common.footerTagline">
                Independent, family-owned commercial insurance agency serving businesses across New Jersey.
              </p>
            </div>

            <div>
              <h2 class="footer-col-title" data-i18n="common.footerNavTitle">Quick links</h2>
              <ul class="footer-links">
                ${quickLinksHtml}
              </ul>
            </div>

            <div>
              <h2 class="footer-col-title" data-i18n="common.footerContactTitle">Direct contact</h2>
              <ul class="footer-contact-list">
                <li><a href="${PHONE_HREF}">${PHONE_DISPLAY}</a></li>
                <li><a href="${EMAIL_HREF}">${EMAIL_DISPLAY}</a></li>
                <li data-i18n="common.bilingualService">Bilingual service: English &amp; Español</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span data-i18n="common.locationLine">LJ Diverse Risk Solutions · New Jersey</span>
            <span>&copy; ${year} LJ Diverse Risk Solutions. <span data-i18n="common.footerRights">All rights reserved.</span></span>
          </div>
        </div>
      `;
    }

    // Wire language toggles (header & any bilingual badge triggers)
    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTranslations(btn.dataset.langChoice);
      });
    });

    const homeBilingualBadge = document.getElementById("bilingual-badge-toggle");
    if (homeBilingualBadge) {
      homeBilingualBadge.addEventListener("click", () => {
        applyTranslations(currentLang === "en" ? "es" : "en");
      });
    }

    initNavigationDrawer();
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer (Modern Web Guidance: <dialog> + scroll-snap)
     ------------------------------------------------------------------------ */

  function initNavigationDrawer() {
    const drawer = document.getElementById("nav-drawer");
    const openBtn = document.getElementById("drawer-open");
    if (!drawer || !openBtn) return;

    const scroller = drawer.querySelector(".Drawer-scroller");
    const sheet = drawer.querySelector(".Drawer-sheet");
    const closeBtn = drawer.querySelector("#drawer-close");

    async function openDrawer() {
      drawer.showModal();
      if (!CSS.supports("scroll-initial-target", "nearest")) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        );
      }
      scroller.scrollTo({ left: 0, behavior: "auto" });
    }

    function closeDrawer() {
      if (!drawer.open) return;
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
    }

    // Fallback for browsers without scroll-driven animations
    if (!CSS.supports("animation-timeline: scroll()")) {
      scroller.addEventListener("scroll", () => {
        if (!sheet.offsetWidth) return;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth));
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      });
    }

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          openBtn.setAttribute("aria-expanded", "false");
        }
        if (entry.intersectionRatio >= 0.99 && drawer.open) {
          openBtn.setAttribute("aria-expanded", "true");
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.99] }
    );
    observer.observe(sheet);

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    // Light-dismiss when tapping dimmed area outside sheet
    drawer.addEventListener("click", (event) => {
      if (!sheet.contains(event.target)) closeDrawer();
    });

    // Intercept Escape to slide drawer closed cleanly
    drawer.addEventListener("cancel", (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    });

    drawer.addEventListener("close", () => {
      openBtn.setAttribute("aria-expanded", "false");
    });
  }

  /* ------------------------------------------------------------------------
     Detail Modal (<dialog closedby="any"> + Safari Fallback)
     Used on Insurance Solutions & Industries pages
     ------------------------------------------------------------------------ */

  function populateDetailModal(type, id) {
    const dialog = document.getElementById("detail-modal");
    if (!dialog) return;

    const eyebrowEl = dialog.querySelector("#modal-eyebrow");
    const numEl = dialog.querySelector("#modal-num");
    const titleEl = dialog.querySelector("#modal-title");
    const bodyEl = dialog.querySelector("#modal-body");
    const bulletsEl = dialog.querySelector("#modal-bullets");
    const quoteLink = dialog.querySelector("#modal-quote-link");
    const quoteLabel = dialog.querySelector("#modal-quote-label");
    const mediaWrap = dialog.querySelector("#modal-media");
    const mediaImg = dialog.querySelector("#modal-media-img");

    if (type === "coverage") {
      const item = t(`solutions.items.${id}`);
      if (!item) return;
      if (eyebrowEl) eyebrowEl.textContent = t("common.modalCoverageEyebrow") || "COVERAGE OVERVIEW";
      if (numEl) numEl.textContent = item.num || "";
      titleEl.textContent = item.title;
      bodyEl.textContent = item.detail;
      if (bulletsEl) {
        bulletsEl.innerHTML = "";
        if (Array.isArray(item.bullets) && item.bullets.length) {
          item.bullets.forEach((point) => {
            const li = document.createElement("li");
            li.textContent = point;
            bulletsEl.appendChild(li);
          });
          bulletsEl.hidden = false;
        } else {
          bulletsEl.hidden = true;
        }
      }
      quoteLink.href = `get-a-quote.html?coverage=${encodeURIComponent(id)}`;
      const btnText = t("solutions.modalQuoteBtn") || t("common.getAQuote") || "Get a Quote";
      if (quoteLabel) quoteLabel.textContent = btnText;
      else quoteLink.textContent = btnText;
      if (mediaWrap) mediaWrap.hidden = true;
    } else if (type === "industry") {
      const item = t(`industries.items.${id}`);
      if (!item) return;
      if (eyebrowEl) eyebrowEl.textContent = t("common.modalIndustryEyebrow") || "INDUSTRY OVERVIEW";
      titleEl.textContent = item.title;
      bodyEl.textContent = item.detail;
      if (bulletsEl) bulletsEl.hidden = true;
      quoteLink.href = `get-a-quote.html?industry=${encodeURIComponent(id)}`;
      const btnText = t("common.getAQuoteTitleCase") || "Get a Quote";
      if (quoteLabel) quoteLabel.textContent = btnText;
      else quoteLink.textContent = btnText;
      if (mediaWrap && mediaImg && INDUSTRY_IMAGES[id]) {
        mediaImg.src = INDUSTRY_IMAGES[id];
        mediaImg.alt = item.alt || item.title;
        mediaWrap.hidden = false;
      }
    }
  }

  function initDetailModals() {
    const dialog = document.getElementById("detail-modal");
    if (!dialog) return;

    // Fallback for browsers without native closedby="any" (e.g., Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      });
    }

    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
      activeModalContext = null;
    });

    document.querySelectorAll("[data-modal-type][data-modal-id]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const type = trigger.dataset.modalType;
        const id = trigger.dataset.modalId;
        activeModalContext = { type, id };
        populateDetailModal(type, id);
        dialog.showModal();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Request Type Pills & URL Pre-fill Helpers
     ------------------------------------------------------------------------ */

  const VALID_CONTACT_TOPICS = new Set(["general", "coi", "policy-change", "claim"]);

  function syncContactTopicCopy() {
    const requestTypeInput = document.getElementById("contact-request-type");
    const noteEl = document.getElementById("contact-topic-note");
    const messageEl = document.getElementById("contact-message");
    if (!requestTypeInput) return;

    const topic = VALID_CONTACT_TOPICS.has(contactAutoTopic) ? contactAutoTopic : "general";
    const topicDict = t(`contact.topics.${topic}`);
    if (!topicDict) return;

    if (noteEl && topicDict.note) {
      noteEl.textContent = topicDict.note;
    }
    if (messageEl && topicDict.placeholder) {
      messageEl.setAttribute("placeholder", topicDict.placeholder);
    }
  }

  function setContactTopic(topic) {
    const resolved = VALID_CONTACT_TOPICS.has(topic) ? topic : "general";
    contactAutoTopic = resolved;

    const requestTypeInput = document.getElementById("contact-request-type");
    if (requestTypeInput) {
      requestTypeInput.value = resolved;
    }

    document.querySelectorAll("[data-topic-pill]").forEach((pill) => {
      const isActive = pill.dataset.topicPill === resolved;
      pill.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    syncContactTopicCopy();
  }

  function initUrlPrefills() {
    const params = new URLSearchParams(window.location.search);

    // Contact page: interactive request type pills + ?topic=coi | policy-change | claim
    const topicPills = document.querySelectorAll("[data-topic-pill]");
    if (topicPills.length) {
      const topicParam = params.get("topic");
      const initialTopic = VALID_CONTACT_TOPICS.has(topicParam) ? topicParam : "general";

      topicPills.forEach((pill) => {
        pill.addEventListener("click", () => {
          setContactTopic(pill.dataset.topicPill);
        });
      });

      setContactTopic(initialTopic);
    }

    // Get a Quote page: ?industry=<key> and/or ?coverage=<key>
    const industryParam = params.get("industry");
    const industrySelect = document.getElementById("quote-industry");
    if (industryParam && industrySelect) {
      const hasOption = Array.from(industrySelect.options).some((opt) => opt.value === industryParam);
      if (hasOption) industrySelect.value = industryParam;
    }

    const coverageParams = params
      .getAll("coverage")
      .flatMap((v) => v.split(","))
      .map((v) => v.trim())
      .filter(Boolean);

    if (coverageParams.length) {
      const coverageCheckboxes = document.querySelectorAll('input[name="coverage[]"]');
      if (coverageCheckboxes.length) {
        let matchedAny = false;
        coverageParams.forEach((rawVal) => {
          const val = rawVal === "multiple" ? "not-sure" : rawVal;
          const checkbox = document.querySelector(`input[name="coverage[]"][value="${CSS.escape(val)}"]`);
          if (checkbox) {
            checkbox.checked = true;
            matchedAny = true;
          }
        });
        if (matchedAny && window.innerWidth <= 920) {
          const quoteForm = document.getElementById("quote-form");
          if (quoteForm) {
            requestAnimationFrame(() => {
              quoteForm.scrollIntoView({ behavior: "smooth", block: "start" });
            });
          }
        }
      } else {
        const coverageSelect = document.getElementById("quote-coverage");
        if (coverageSelect) {
          const firstVal = coverageParams[0];
          const hasOption = Array.from(coverageSelect.options).some((opt) => opt.value === firstVal);
          if (hasOption) coverageSelect.value = firstVal;
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     Accessible Form Validation & Preview Confirmation
     Follows Modern Web Guidance: :user-invalid + synced aria-invalid + live region
     ------------------------------------------------------------------------ */

  function initForms() {
    const forms = document.querySelectorAll("form[data-preview-form]");
    if (!forms.length) return;

    // One polite live region for announcing field errors on blur/change
    const announcer = document.createElement("div");
    announcer.setAttribute("aria-live", "polite");
    announcer.className = "visually-hidden";
    document.body.appendChild(announcer);

    let announceTimer = null;
    const dirtyState = new WeakMap();
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");

    function linkError(el, shown) {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    }

    function updateFieldValidity(el, announce = false, forceFlag = false) {
      if (!el.matches("input, select, textarea")) return;
      const isValid = el.validity.valid;
      const state = dirtyState.get(el) || { interacted: false, blurred: false };
      const shouldShow =
        !isValid && (forceFlag || (supportsUserInvalid ? el.matches(":user-invalid") : state.interacted && state.blurred));

      el.classList.toggle("user-invalid-fallback", shouldShow);
      el.setAttribute("aria-invalid", shouldShow ? "true" : "false");
      linkError(el, shouldShow);

      if (shouldShow && announce && el.dataset.error) {
        const errorEl = document.getElementById(el.dataset.error);
        const label = el.labels && el.labels[0] ? `${el.labels[0].textContent.replace("*", "").trim()}: ` : "";
        if (errorEl) {
          clearTimeout(announceTimer);
          announcer.textContent = "";
          announceTimer = setTimeout(() => {
            announcer.textContent = label + errorEl.textContent.trim();
          }, 350);
        }
      }
    }

    forms.forEach((form) => {
      const controls = Array.from(form.querySelectorAll("input, select, textarea"));
      const confirmationBox = document.getElementById(form.dataset.confirmationId);

      // Initialize aria-invalid="false" on every control
      controls.forEach((el) => el.setAttribute("aria-invalid", "false"));

      form.addEventListener("input", (e) => {
        const el = e.target;
        if (!el.matches("input, select, textarea")) return;
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(el, st);
        if (st.blurred || el.classList.contains("user-invalid-fallback")) {
          updateFieldValidity(el, false, !el.validity.valid);
        }
      });

      form.addEventListener("change", (e) => {
        const el = e.target;
        if (!el.matches("input, select, textarea")) return;
        const st = dirtyState.get(el) || { interacted: true, blurred: true };
        st.interacted = true;
        st.blurred = true;
        dirtyState.set(el, st);
        updateFieldValidity(el, true, !el.validity.valid);
      });

      form.addEventListener(
        "blur",
        (e) => {
          const el = e.target;
          if (!el.matches("input, select, textarea")) return;
          const st = dirtyState.get(el) || { interacted: false, blurred: false };
          st.blurred = true;
          dirtyState.set(el, st);
          if (st.interacted) updateFieldValidity(el, true, !el.validity.valid);
        },
        true
      );

      form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Validate every control and focus the first invalid field if any fail
        let firstInvalid = null;
        controls.forEach((el) => {
          const isValid = el.validity.valid;
          if (!isValid && !firstInvalid) firstInvalid = el;
          dirtyState.set(el, { interacted: true, blurred: true });
          updateFieldValidity(el, false, !isValid);
        });

        if (firstInvalid) {
          if (confirmationBox) confirmationBox.hidden = true;
          firstInvalid.focus();
          return;
        }

        // Valid submission in preview mode: display clean on-screen confirmation
        if (confirmationBox) {
          confirmationBox.hidden = false;
          confirmationBox.focus();
          confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Exclusive <details name="..."> Fallback (older browsers)
     ------------------------------------------------------------------------ */

  function initExclusiveAccordions() {
    if (Object.hasOwn(HTMLDetailsElement.prototype, "name")) return;
    document.addEventListener(
      "toggle",
      (event) => {
        const details = event.target;
        if (!(details instanceof HTMLDetailsElement) || !details.open || !details.hasAttribute("name")) return;
        const name = CSS.escape(details.getAttribute("name"));
        for (const other of document.querySelectorAll(`details[name="${name}"]`)) {
          if (other !== details) other.open = false;
        }
      },
      { capture: true }
    );
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */

  function init() {
    renderSharedHeaderAndFooter();
    initDetailModals();
    initExclusiveAccordions();
    initUrlPrefills();
    applyTranslations(currentLang);
    initForms();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
