(() => {
  "use strict";

  if (window.__siteInteractionsInitialized) return;
  window.__siteInteractionsInitialized = true;

  const root = document.documentElement;
  const body = document.body;
  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector(".nav-links");
  const siteHeader = document.querySelector(".site-header");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileMenuQuery = window.matchMedia("(max-width: 1024px)");
  const motionDuration = (token) => Number.parseFloat(getComputedStyle(root).getPropertyValue(token));
  let scrollFrame = 0;
  let menuReturnFocus = null;
  let menuFocusFrame = 0;
  root.classList.add("motion-enhanced");

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  body.prepend(progress);

  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "გვერდის დასაწყისში დაბრუნება");
  backToTop.textContent = "ზემოთ ↑";
  body.append(backToTop);

  const setMenuState = (open, options = {}) => {
    if (!menuButton || !navLinks) return;
    const wasOpen = navLinks.classList.contains("open");
    cancelAnimationFrame(menuFocusFrame);
    navLinks.classList.toggle("open", open);
    navLinks.inert = !open && mobileMenuQuery.matches;
    navLinks.setAttribute("aria-hidden", String(!open && mobileMenuQuery.matches));
    menuButton.setAttribute("aria-expanded", String(open));
    body.classList.toggle("menu-open", open);

    if (open && !wasOpen) {
      menuReturnFocus = document.activeElement;
      if (options.focus !== false) {
        menuFocusFrame = requestAnimationFrame(() => navLinks.querySelector("a")?.focus({ preventScroll: true }));
      }
    } else if (!open && wasOpen && options.restoreFocus) {
      (menuReturnFocus instanceof HTMLElement ? menuReturnFocus : menuButton).focus();
    }
  };

  if (menuButton && navLinks) {
    menuButton.type = "button";
    navLinks.setAttribute("aria-hidden", String(mobileMenuQuery.matches));
    navLinks.inert = mobileMenuQuery.matches;

    menuButton.addEventListener("click", () => {
      setMenuState(!navLinks.classList.contains("open"));
    });

    document.addEventListener("keydown", (event) => {
      if (!navLinks.classList.contains("open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuState(false, { restoreFocus: true });
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [
        menuButton,
        ...navLinks.querySelectorAll("a[href]"),
      ].filter((element) => element && !element.hasAttribute("disabled"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    mobileMenuQuery.addEventListener?.("change", (event) => {
      setMenuState(false);
      if (!event.matches) navLinks.removeAttribute("aria-hidden");
    });
  }

  document.addEventListener("site:fragment-navigation", () => setMenuState(false));
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) setMenuState(false);
  });

  const currentPage = window.location.pathname.endsWith("/")
    ? "index.html"
    : window.location.pathname.split("/").filter(Boolean).pop() || "index.html";

  navLinks?.querySelectorAll("a").forEach((link) => {
    const linkPage =
      new URL(link.href, window.location.href).pathname.split("/").filter(Boolean).pop() ||
      "index.html";
    if (linkPage === currentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const footerGrid = document.querySelector(".footer-grid");
  if (footerGrid && !footerGrid.querySelector(".footer-navigation")) {
    const footerBrand = footerGrid.children[0];
    const footerNotice = footerGrid.children[1];
    footerBrand.classList.add("footer-brand");
    footerBrand.innerHTML = `
      <strong>ავთანდილ ყურაშვილი</strong>
      <span>ლიტერატურული არქივი · © <span data-current-year></span></span>
    `;
    footerNotice.classList.add("footer-notice");
    const footerNavigation = document.createElement("nav");
    footerNavigation.className = "footer-navigation";
    footerNavigation.setAttribute("aria-label", "ქვედა ნავიგაცია");
    navLinks?.querySelectorAll("a[href]").forEach((link) => {
      footerNavigation.append(link.cloneNode(true));
    });
    footerGrid.append(footerNavigation);
  }

  const syncScrollState = () => {
    scrollFrame = 0;
    siteHeader?.classList.toggle("is-scrolled", window.scrollY > 24);
    backToTop.classList.toggle("is-visible", window.scrollY > 560);
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  };

  const requestScrollSync = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(syncScrollState);
  };

  syncScrollState();
  window.addEventListener("scroll", requestScrollSync, { passive: true });
  window.addEventListener("resize", requestScrollSync, { passive: true });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
  });

  const revealCallbacks = new WeakMap();
  const revealObserver =
    "IntersectionObserver" in window && !reducedMotion.matches
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              revealCallbacks.get(entry.target)?.(entry.target);
              revealCallbacks.delete(entry.target);
              revealObserver.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
        )
      : null;

  const lineHosts = [
    ".works-list",
    ".home-timeline-preview",
    ".legacy-notes",
    ".media-preview-grid",
    ".interactive-catalogue",
    ".press-list",
    ".archive-documents",
    ".media-gallery",
    ".poem-list",
    ".contact-grid",
    ".grid-3",
  ];

  const ensureDividers = (scope) => {
    scope.querySelectorAll(lineHosts.join(",")).forEach((host) => {
      if (host.querySelector(":scope > .motion-line")) return;
      host.classList.add("motion-line-host");
      const line = document.createElement("span");
      line.className = "motion-line";
      line.setAttribute("aria-hidden", "true");
      host.prepend(line);
    });
  };

  const enhanceDetails = (scope) => {
    scope.querySelectorAll("details.record-details:not([data-motion-ready])").forEach((details) => {
      const summary = details.querySelector(":scope > summary");
      if (!summary) return;
      details.dataset.motionReady = "true";
      const expansion = document.createElement("div");
      const inner = document.createElement("div");
      expansion.className = "expansion-content";
      inner.className = "expansion-content-inner";
      while (summary.nextSibling) inner.append(summary.nextSibling);
      expansion.append(inner);
      details.append(expansion);
      summary.setAttribute("aria-expanded", String(details.open));
      expansion.inert = !details.open;
      if (details.open) expansion.classList.add("is-open");
      let closeTimer = 0;

      summary.addEventListener("click", (event) => {
        event.preventDefault();
        const opening = summary.getAttribute("aria-expanded") !== "true";
        summary.setAttribute("aria-expanded", String(opening));
        expansion.inert = !opening;
        if (opening) {
          window.clearTimeout(closeTimer);
          details.open = true;
          expansion.getBoundingClientRect();
          expansion.classList.add("is-open");
        } else {
          expansion.classList.remove("is-open");
          if (reducedMotion.matches) {
            details.open = false;
          } else {
            closeTimer = window.setTimeout(() => {
              details.open = false;
            }, motionDuration("--duration-medium"));
          }
        }
      });
    });
  };

  const enhanceRecords = (scope = document) => {
    ensureDividers(scope);
    enhanceDetails(scope);
  };

  const contentAnimations = new WeakMap();
  const fadeContent = (element, duration) => {
    if (!element) return;
    contentAnimations.get(element)?.cancel();
    if (reducedMotion.matches || !element.animate) return;
    const animation = element.animate([{ opacity: 0.72 }, { opacity: 1 }], {
      duration: motionDuration(duration),
      easing: getComputedStyle(root).getPropertyValue("--ease-premium").trim(),
    });
    animation.id = "site-content-motion";
    contentAnimations.set(element, animation);
  };

  const animateContent = (...elements) => {
    elements.forEach((element) => fadeContent(element, "--duration-medium"));
  };

  reducedMotion.addEventListener?.("change", () => {
    if (!reducedMotion.matches) return;
    document.getAnimations().filter((animation) => animation.id === "site-content-motion")
      .forEach((animation) => animation.cancel());
  });

  const transitionContent = (container, update) => {
    if (!container || typeof update !== "function") return;
    update();
    enhanceRecords(container);
    if (contentAnimations.get(container)?.playState !== "running") {
      fadeContent(container, "--duration-filter");
    }
  };

  const dialogTimers = new WeakMap();
  const openDialog = (dialog) => {
    if (!dialog) return;
    const timer = dialogTimers.get(dialog);
    if (timer) {
      window.clearTimeout(timer);
      dialogTimers.delete(dialog);
    }
    dialog.classList.remove("is-closing");
    if (!dialog.open) dialog.showModal();
    dialog.getBoundingClientRect();
    dialog.classList.add("is-open");
  };

  const closeDialog = (dialog) => {
    if (!dialog?.open || dialog.classList.contains("is-closing")) return;
    const finish = () => {
      if (dialog.open) dialog.close();
      dialog.classList.remove("is-open", "is-closing");
      dialogTimers.delete(dialog);
    };
    if (reducedMotion.matches) {
      finish();
      return;
    }
    dialog.classList.remove("is-open");
    dialog.classList.add("is-closing");
    const timer = window.setTimeout(finish, motionDuration("--duration-medium"));
    dialogTimers.set(dialog, timer);
  };

  const observeOnce = (elements, callback) => {
    [...elements].forEach((element) => {
      if (revealObserver) {
        revealCallbacks.set(element, callback);
        revealObserver.observe(element);
      } else {
        callback(element);
      }
    });
  };

  window.MotionSystem = {
    animateContent,
    closeDialog,
    openDialog,
    observeOnce,
    reducedMotion: reducedMotion.matches,
    transitionContent,
  };

  enhanceRecords();

  const readingModeButton = document.createElement("button");
  readingModeButton.className = "reading-mode-toggle";
  readingModeButton.type = "button";
  readingModeButton.setAttribute("aria-label", "კითხვის ფერის რეჟიმის შეცვლა");
  menuButton?.before(readingModeButton);

  if (siteHeader) {
    const syncHeaderBlockSize = () => {
      root.style.setProperty("--header-block-size", `${siteHeader.getBoundingClientRect().height}px`);
    };
    syncHeaderBlockSize();
    if ("ResizeObserver" in window) {
      new ResizeObserver(syncHeaderBlockSize).observe(siteHeader, { box: "border-box" });
    } else {
      window.addEventListener("resize", syncHeaderBlockSize);
    }
  }

  const applyReadingMode = (dark) => {
    root.dataset.readingMode = dark ? "dark" : "light";
    readingModeButton.setAttribute("aria-pressed", String(dark));
    readingModeButton.textContent = dark ? "დღის კითხვა" : "ღამის კითხვა";
  };

  applyReadingMode(root.dataset.readingMode === "dark");
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) applyReadingMode(root.dataset.readingMode === "dark");
  });
  let themeTimer = 0;

  readingModeButton.addEventListener("click", () => {
    const dark = root.dataset.readingMode !== "dark";
    root.classList.add("reading-mode-changing");
    applyReadingMode(dark);
    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => root.classList.remove("reading-mode-changing"),
      motionDuration("--duration-medium"));
    try {
      localStorage.setItem("reading-mode", dark ? "dark" : "light");
    } catch {
      // The preference still applies for the current page.
    }
  });

  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      document.querySelector("#form-status").textContent =
        "გმადლობთ. ეს სადემონსტრაციო ფორმაა და შეტყობინება არ იგზავნება. რეალური გაგზავნისთვის საჭიროა სერვისის დაკავშირება.";
      form.reset();
    });
  }
})();
