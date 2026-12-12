(() => {
  "use strict";

  if (window.__siteInteractionsInitialized) return;
  window.__siteInteractionsInitialized = true;

  const { t } = window.SiteLocale;
  const root = document.documentElement;
  const body = document.body;
  const siteHeader = document.querySelector(".site-header");
  const mountainHero = document.querySelector(".mountain-hero");
  const navLinks = siteHeader.querySelector("#primary-nav");
  const menuButton = siteHeader.querySelector(".menu-button");
  const readingModeButton = siteHeader.querySelector(".reading-mode-toggle");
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

  const backToTop = document.querySelector(".back-to-top");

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
    document.querySelectorAll("main, .site-footer, .skip-link").forEach((element) => {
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
    navLinks.setAttribute("aria-hidden", String(mobileMenuQuery.matches));
    navLinks.inert = mobileMenuQuery.matches;

    menuButton.addEventListener("click", () => {
      if (menuDestination) return;
      setMenuState(!navLinks.classList.contains("open"));
    });

    siteHeader.addEventListener("click", (event) => {
      const link = event.target instanceof Element &&
        event.target.closest(".nav-links a[href], .language-switch a[href], .brand[href]");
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
      const focusable = [...siteHeader.querySelectorAll("a[href], button:not([disabled])")].filter(
        (element) => element.getClientRects().length && !element.closest("[inert]"),
      );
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

  const dropdowns = [...navLinks.querySelectorAll(".nav-disclosure")].map((button) => ({
    button,
    group: button.closest(".nav-group"),
    panel: document.getElementById(button.getAttribute("aria-controls")),
  }));
  let openDropdown = null;
  const setDropdown = (next) => {
    openDropdown = next;
    for (const dropdown of dropdowns) {
      dropdown.button.setAttribute("aria-expanded", String(dropdown === next));
      dropdown.panel.inert = !mobileMenuQuery.matches && dropdown !== next;
    }
  };
  setDropdown(null);

  for (const dropdown of dropdowns) {
    dropdown.button.addEventListener("click", () => {
      setDropdown(openDropdown === dropdown ? null : dropdown);
    });
    dropdown.button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      setDropdown(dropdown);
      const { key } = event;
      requestAnimationFrame(() => {
        if (openDropdown !== dropdown) return;
        const links = dropdown.panel.querySelectorAll("a");
        links[key === "ArrowDown" ? 0 : links.length - 1].focus();
      });
    });
  }
  const dismissOutsideDropdown = (event) => {
    if (openDropdown && !openDropdown.group.contains(event.target)) setDropdown(null);
  };
  document.addEventListener("click", dismissOutsideDropdown);
  document.addEventListener("focusin", dismissOutsideDropdown);
  document.addEventListener("keydown", (event) => {
    if (!openDropdown || event.key !== "Escape") return;
    event.preventDefault();
    const { button } = openDropdown;
    setDropdown(null);
    button.focus({ preventScroll: true });
  });
  mobileMenuQuery.addEventListener("change", () => setDropdown(null));
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) setDropdown(null);
  });

  const syncScrollState = () => {
    scrollFrame = 0;
    if (mountainHero) {
      const headerEdge = siteHeader.getBoundingClientRect().bottom;
      siteHeader.toggleAttribute("data-past-hero", mountainHero.getBoundingClientRect().bottom <= headerEdge);
    }
    const scrollY = window.scrollY;
    const scrollable = scrollY > 0 ? root.scrollHeight - window.innerHeight : 0;
    const ratio = scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0;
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
  if (mountainHero) window.addEventListener("pageshow", requestScrollSync);
  backToTop?.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.querySelector("main")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
  });

  document.addEventListener("focusin", ({ target }) => {
    if (!(target instanceof HTMLElement) || !target.matches(":focus-visible:not(main)") ||
        !target.closest("main, .site-footer")) return;
    requestAnimationFrame(() => {
      if (document.activeElement !== target) return;
      const bounds = target.getBoundingClientRect();
      const headerBottom = siteHeader?.getBoundingClientRect().bottom ?? 0;
      if (bounds.top < headerBottom + 8) {
        window.scrollBy({ top: bounds.top - headerBottom - 8, behavior: "instant" });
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
    const label = t(dark ? "რეჟიმი — დღის კითხვა" : "რეჟიმი — ღამის კითხვა");
    readingModeButton.setAttribute("aria-label", label);
    readingModeButton.title = label;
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
