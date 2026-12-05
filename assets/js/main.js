(() => {
  "use strict";

  if (window.__siteInteractionsInitialized) return;
  window.__siteInteractionsInitialized = true;

  const { t } = window.SiteLocale;
  const root = document.documentElement;
  const body = document.body;
  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector(".nav-links");
  const siteHeader = document.querySelector(".site-header");
  const readingModeButton = document.querySelector(".reading-mode-toggle");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileMenuQuery = window.matchMedia("(max-width: 1024px)");
  let scrollFrame = 0;
  let scrollRatio = 0;
  let menuDestination = null;
  root.classList.add("motion-enhanced");

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  body.prepend(progress);

  const backToTop = document.createElement("button");
  backToTop.className = "button back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", t("ზემოთ დაბრუნება"));
  backToTop.textContent = "↑";
  body.append(backToTop);

  const setMenuState = (open, options = {}) => {
    if (!menuButton || !navLinks) return;
    const wasOpen = navLinks.classList.contains("open");
    const closeImmediately = !open && options.immediate === true;
    navLinks.classList.toggle("close-immediately", closeImmediately);
    menuButton.classList.toggle("close-immediately", closeImmediately);
    navLinks.classList.toggle("open", open);
    if (!open) navLinks.classList.remove("menu-departing");
    navLinks.inert = !open && mobileMenuQuery.matches;
    navLinks.setAttribute("aria-hidden", String(!open && mobileMenuQuery.matches));
    menuButton.setAttribute("aria-expanded", String(open));
    body.classList.toggle("menu-open", open);
    document.querySelectorAll("main, .site-footer, .skip-link, .back-to-top").forEach((element) => {
      element.inert = open;
    });

    if (open && !wasOpen) {
      navLinks.scrollTop = 0;
      if (options.focus !== false) {
        navLinks.querySelector("a")?.focus({ preventScroll: true });
      }
    } else if (!open && wasOpen && options.restoreFocus) {
      menuButton.focus({ preventScroll: true });
    }
  };

  if (menuButton && navLinks) {
    menuButton.type = "button";
    navLinks.setAttribute("aria-hidden", String(mobileMenuQuery.matches));
    navLinks.inert = mobileMenuQuery.matches;

    menuButton.addEventListener("click", () => {
      if (menuDestination) return;
      setMenuState(!navLinks.classList.contains("open"));
    });

    siteHeader.addEventListener("click", (event) => {
      const link = event.target instanceof Element &&
        event.target.closest(".nav-links a[href], .language-switch a[href]");
      if (!link || !mobileMenuQuery.matches || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute("download") ||
          (link.target && link.target.toLowerCase() !== "_self") || link.origin !== location.origin) return;

      if (menuDestination) {
        event.preventDefault();
        return;
      }
      if (!navLinks.classList.contains("open")) return;
      if (link.getAttribute("aria-current") === "page") {
        event.preventDefault();
        setMenuState(false, { restoreFocus: true });
        return;
      }

      // Give feedback immediately and let the link start normal browser navigation.
      menuDestination = link;
      link.classList.add("menu-destination");
    });

    document.addEventListener("keydown", (event) => {
      if (!navLinks.classList.contains("open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        if (!menuDestination) setMenuState(false, { restoreFocus: true });
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [
        siteHeader?.querySelector(".brand"),
        ...siteHeader.querySelectorAll(".language-switch a"),
        readingModeButton,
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
  const clearMenuDestination = () => {
    menuDestination?.classList.remove("menu-destination");
    menuDestination = null;
  };
  window.navigation?.addEventListener("navigateerror", () => {
    clearMenuDestination();
  });
  window.addEventListener("pageswap", (event) => {
    if (!mobileMenuQuery.matches) return;
    if (menuDestination && navLinks.classList.contains("open") &&
        event.activation?.entry?.url === menuDestination.href) {
      // Capture the menu as the outgoing surface while retaining the scroll lock.
      if (event.viewTransition) {
        navLinks.classList.add("menu-departing");
        // Match the incoming control in the header snapshots so its labels do not overlap.
        menuButton.classList.add("close-immediately");
        menuButton.setAttribute("aria-expanded", "false");
      }
      return;
    }
    setMenuState(false, { immediate: true });
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      clearMenuDestination();
      if (mobileMenuQuery.matches) setMenuState(false, { immediate: true });
    }
  });

  const pageName = (pathname) => pathname.split("/").pop() || "index.html";
  const currentPage = pageName(window.location.pathname);

  navLinks?.querySelectorAll("a").forEach((link) => {
    const linkPage = pageName(new URL(link.href).pathname);
    if (linkPage === currentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const syncScrollState = () => {
    scrollFrame = 0;
    const scrollY = window.scrollY;
    const scrollable = scrollY > 0 ? root.scrollHeight - window.innerHeight : 0;
    const ratio = scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0;
    const showBackToTop = scrollY > 560;
    backToTop.classList.toggle("is-visible", showBackToTop);
    const tabIndex = showBackToTop ? 0 : -1;
    if (backToTop.tabIndex !== tabIndex) backToTop.tabIndex = tabIndex;
    if (ratio !== scrollRatio) {
      progress.style.transform = `scaleX(${ratio})`;
      scrollRatio = ratio;
    }
  };

  const requestScrollSync = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(syncScrollState);
  };

  syncScrollState();
  window.addEventListener("scroll", requestScrollSync, { passive: true });
  window.addEventListener("resize", requestScrollSync, { passive: true });
  backToTop.addEventListener("click", () => {
    document.querySelector("main")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
  });

  document.addEventListener("focusin", ({ target }) => {
    backToTop.style.removeProperty("--back-to-top-clearance");
    if (!(target instanceof HTMLElement) || !target.matches(":focus-visible:not(main)") ||
        !target.closest("main, .site-footer")) return;
    requestAnimationFrame(() => {
      if (document.activeElement !== target) return;
      const bounds = target.getBoundingClientRect();
      const headerBottom = siteHeader?.getBoundingClientRect().bottom ?? 0;
      if (bounds.top < headerBottom + 8) {
        window.scrollBy({ top: bounds.top - headerBottom - 8, behavior: "instant" });
      } else if (backToTop.classList.contains("is-visible")) {
        const floating = backToTop.getBoundingClientRect();
        if (bounds.bottom > floating.top - 8 && bounds.top < floating.bottom &&
            bounds.right > floating.left - 8 && bounds.left < floating.right) {
          const clearance = bounds.bottom - floating.top + 8;
          if (root.scrollHeight - window.innerHeight - window.scrollY >= clearance) {
            window.scrollBy({ top: clearance, behavior: "instant" });
          } else {
            backToTop.style.setProperty("--back-to-top-clearance", `${floating.bottom - bounds.top + 8}px`);
          }
        }
      }
    });
  });

  const closingTransitions = new WeakMap();
  const finishAfterTransition = (element, property, finish) => {
    const transition = !reducedMotion.matches &&
      element.getAnimations?.().find((animation) => animation.transitionProperty === property);
    if (!transition) {
      finish();
      return;
    }

    closingTransitions.set(element, transition);
    const settle = () => {
      if (closingTransitions.get(element) !== transition) return;
      closingTransitions.delete(element);
      finish();
    };
    transition.finished.then(settle, settle);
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
      summary.addEventListener("click", (event) => {
        event.preventDefault();
        const opening = summary.getAttribute("aria-expanded") !== "true";
        summary.setAttribute("aria-expanded", String(opening));
        expansion.inert = !opening;
        if (opening) {
          closingTransitions.delete(expansion);
          if (!details.open) {
            details.open = true;
            if (!reducedMotion.matches) expansion.getBoundingClientRect();
          }
          expansion.classList.add("is-open");
        } else {
          expansion.classList.remove("is-open");
          finishAfterTransition(expansion, "grid-template-rows", () => {
            details.open = false;
          });
        }
      });
    });
  };

  const contentAnimations = new WeakMap();
  const supportsPageTransitionState = CSS.supports("selector(:active-view-transition)");
  const pageTransitionActive = () => supportsPageTransitionState && root.matches(":active-view-transition");
  const fadeContent = (element) => {
    if (!element) return;
    contentAnimations.get(element)?.cancel();
    if (reducedMotion.matches || !element.animate || pageTransitionActive()) return;
    const styles = getComputedStyle(root);
    const animation = element.animate([{ opacity: 0.9 }, { opacity: 1 }], {
      duration: Number.parseFloat(styles.getPropertyValue("--duration-control")),
      easing: styles.getPropertyValue("--ease-premium").trim(),
    });
    animation.id = "site-content-motion";
    contentAnimations.set(element, animation);
  };

  const animateContent = (...elements) => {
    elements.forEach(fadeContent);
  };

  reducedMotion.addEventListener?.("change", () => {
    if (!reducedMotion.matches) return;
    document.getAnimations().filter((animation) => animation.id === "site-content-motion")
      .forEach((animation) => animation.cancel());
  });

  const updateContent = (container, update) => {
    if (!container || typeof update !== "function") return;
    update();
    enhanceDetails(container);
  };

  const dialogTriggers = new WeakMap();
  const openDialog = (dialog, trigger = document.activeElement) => {
    if (!dialog) return;
    closingTransitions.delete(dialog);
    dialog.classList.remove("is-closing");
    if (!dialog.open) {
      dialogTriggers.set(dialog, trigger);
      dialog.showModal();
      if (!reducedMotion.matches) dialog.getBoundingClientRect();
    }
    dialog.classList.add("is-open");
  };

  document.addEventListener("close", ({ target }) => {
    if (target.open) return;
    const trigger = dialogTriggers.get(target);
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    dialogTriggers.delete(target);
  }, true);

  const closeDialog = (dialog) => {
    if (!dialog?.open || dialog.classList.contains("is-closing")) return;
    dialog.classList.remove("is-open");
    dialog.classList.add("is-closing");
    finishAfterTransition(dialog, "opacity", () => {
      if (dialog.open) dialog.close();
      dialog.classList.remove("is-open", "is-closing");
    });
  };

  window.MotionSystem = {
    animateContent,
    closeDialog,
    openDialog,
    pageTransitionActive,
    transitionContent: updateContent,
  };

  // Deferred page scripts populate the initial rows before this event.
  document.addEventListener("DOMContentLoaded", () => {
    enhanceDetails(document);
    document.querySelectorAll("[data-pending-records]").forEach((element) => {
      element.removeAttribute("data-pending-records");
    });
  }, { once: true });

  if (siteHeader) {
    let headerBlockSize;
    const syncHeaderBlockSize = (height = siteHeader.getBoundingClientRect().height) => {
      if (height === headerBlockSize) return;
      headerBlockSize = height;
      root.style.setProperty("--header-block-size", `${height}px`);
    };
    syncHeaderBlockSize();
    if ("ResizeObserver" in window) {
      new ResizeObserver(([entry]) => {
        syncHeaderBlockSize(entry.borderBoxSize?.[0]?.blockSize);
      }).observe(siteHeader, { box: "border-box" });
    } else {
      window.addEventListener("resize", () => syncHeaderBlockSize());
    }
  }

  const applyReadingMode = (dark) => {
    root.dataset.readingMode = dark ? "dark" : "light";
    readingModeButton.setAttribute("aria-label", t(dark ? "რეჟიმი — დღის კითხვა" : "რეჟიმი — ღამის კითხვა"));
  };

  applyReadingMode(root.dataset.readingMode === "dark");
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) applyReadingMode(root.dataset.readingMode === "dark");
  });
  let themeFrame = 0;

  readingModeButton.addEventListener("click", () => {
    const dark = root.dataset.readingMode !== "dark";
    root.classList.add("reading-mode-changing");
    applyReadingMode(dark);
    cancelAnimationFrame(themeFrame);
    themeFrame = requestAnimationFrame(() => {
      themeFrame = requestAnimationFrame(() => root.classList.remove("reading-mode-changing"));
    });
    try {
      localStorage.setItem("reading-mode", dark ? "dark" : "light");
    } catch {
      // The preference still applies for the current page.
    }
  });

  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
