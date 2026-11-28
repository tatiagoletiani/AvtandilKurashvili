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
  const FILTER_OUT_DURATION = 160;
  const FILTER_TOTAL_DURATION = 420;
  const DIALOG_DURATION = 420;
  let scrollFrame = 0;
  let menuReturnFocus = null;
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
    navLinks.classList.toggle("open", open);
    navLinks.setAttribute("aria-hidden", String(!open && mobileMenuQuery.matches));
    menuButton.setAttribute("aria-expanded", String(open));
    body.classList.toggle("menu-open", open);

    if (open && !wasOpen) {
      menuReturnFocus = document.activeElement;
      if (options.focus !== false) {
        window.setTimeout(
          () => navLinks.querySelector("a")?.focus(),
          reducedMotion.matches ? 0 : 240,
        );
      }
    } else if (!open && wasOpen && options.restoreFocus) {
      (menuReturnFocus instanceof HTMLElement ? menuReturnFocus : menuButton).focus();
    }
  };

  if (menuButton && navLinks) {
    menuButton.type = "button";
    [...navLinks.querySelectorAll("a")].forEach((link, index) => {
      link.style.setProperty("--nav-index", String(index));
    });
    navLinks.setAttribute("aria-hidden", String(mobileMenuQuery.matches));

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
      if (!event.matches) {
        setMenuState(false);
        navLinks.removeAttribute("aria-hidden");
      } else {
        navLinks.setAttribute("aria-hidden", String(!navLinks.classList.contains("open")));
      }
    });
  }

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
    const pagePrefix = currentPage === "index.html" ? "pages/" : "";
    const homePath = currentPage === "index.html" ? "index.html" : "../index.html";
    const footerNavigation = document.createElement("nav");
    footerNavigation.className = "footer-navigation";
    footerNavigation.setAttribute("aria-label", "ქვედა ნავიგაცია");
    footerNavigation.innerHTML = `
      <a href="${homePath}">მთავარი</a>
      <a href="${pagePrefix}biography.html">ბიოგრაფია</a>
      <a href="${pagePrefix}books.html">წიგნები</a>
      <a href="${pagePrefix}poems.html">ლექსები</a>
      <a href="${pagePrefix}awards.html">ჯილდოები</a>
      <a href="${pagePrefix}archive.html">არქივი</a>
      <a href="${pagePrefix}media.html">მედია</a>
      <a href="${pagePrefix}contact.html">კონტაქტი</a>
    `;
    footerGrid.append(footerNavigation);
  }

  const navIndicator = document.createElement("span");
  navIndicator.className = "nav-indicator";
  navIndicator.setAttribute("aria-hidden", "true");
  navLinks?.append(navIndicator);
  const activeNavLink = navLinks?.querySelector('a[aria-current="page"]');

  const positionIndicator = (link, immediate = false) => {
    if (!navLinks || !link || mobileMenuQuery.matches) return;
    const navRect = navLinks.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    navIndicator.classList.toggle("is-immediate", immediate);
    navIndicator.style.setProperty("--indicator-x", `${linkRect.left - navRect.left}px`);
    navIndicator.style.setProperty("--indicator-width", `${linkRect.width}px`);
    navIndicator.classList.add("is-visible");
    if (immediate) requestAnimationFrame(() => navIndicator.classList.remove("is-immediate"));
  };

  if (navLinks && activeNavLink) {
    requestAnimationFrame(() => positionIndicator(activeNavLink, true));
    navLinks.addEventListener("pointerover", (event) => {
      const link = event.target.closest("a");
      if (link) positionIndicator(link);
    });
    navLinks.addEventListener("focusin", (event) => {
      const link = event.target.closest("a");
      if (link) positionIndicator(link);
    });
    navLinks.addEventListener("pointerleave", () => positionIndicator(activeNavLink));
    navLinks.addEventListener("focusout", (event) => {
      if (!navLinks.contains(event.relatedTarget)) positionIndicator(activeNavLink);
    });
    window.addEventListener("resize", () => {
      requestAnimationFrame(() => positionIndicator(activeNavLink, true));
    }, { passive: true });
  }

  const filterIndicators = [];
  document.querySelectorAll(".filter-group").forEach((group) => {
    const indicator = document.createElement("span");
    indicator.className = "filter-indicator";
    indicator.setAttribute("aria-hidden", "true");
    group.append(indicator);
    const update = (candidate, immediate = false) => {
      const button =
        candidate ||
        group.querySelector('button[aria-pressed="true"], button.active');
      if (!button) return;
      const groupRect = group.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      indicator.classList.toggle("is-immediate", immediate);
      indicator.style.setProperty("--filter-x", `${buttonRect.left - groupRect.left}px`);
      indicator.style.setProperty("--filter-y", `${buttonRect.bottom - groupRect.top - 2}px`);
      indicator.style.setProperty("--filter-width", `${buttonRect.width}px`);
      indicator.classList.add("is-visible");
      if (immediate) requestAnimationFrame(() => indicator.classList.remove("is-immediate"));
    };
    requestAnimationFrame(() => update(null, true));
    group.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button) requestAnimationFrame(() => update(button));
    });
    group.addEventListener("focusin", (event) => {
      const button = event.target.closest("button");
      if (button) update(button);
    });
    group.addEventListener("pointerleave", () => update());
    filterIndicators.push(() => update(null, true));
  });

  if (filterIndicators.length) {
    window.addEventListener("resize", () => {
      requestAnimationFrame(() => filterIndicators.forEach((update) => update()));
    }, { passive: true });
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
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });

  const revealCallbacks = new WeakMap();
  const revealObserver =
    "IntersectionObserver" in window && !reducedMotion.matches
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const callback = revealCallbacks.get(entry.target);
              if (callback) {
                callback(entry.target);
                revealCallbacks.delete(entry.target);
              } else {
                entry.target.classList.add("visible");
              }
              revealObserver.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
        )
      : null;

  const stageChildren = (scope) => {
    scope
      .querySelectorAll(
        ".works-heading, .media-preview-heading, .timeline-toolbar, .contact-grid",
      )
      .forEach((group) => {
        [...group.children].slice(0, 4).forEach((element, index) => {
          element.dataset.reveal = "";
          if (!element.dataset.revealDelay) {
            element.dataset.revealDelay = String(index * 80);
          }
        });
      });

    scope
      .querySelectorAll(
        ".grid-3, .book-catalogue, .archive-explorer, .statistics-grid, .media-gallery, .poem-list, #documents",
      )
      .forEach((group) => {
        [...group.children].forEach((element, index) => {
          element.classList.add("reveal");
          if (!element.dataset.revealDelay) {
            element.dataset.revealDelay = String(Math.min(index * 80, 240));
          }
        });
      });

    scope
      .querySelectorAll(".section-rail, .interactive-timeline-item, .catalogue-record, .press-record")
      .forEach((element, index) => {
        element.classList.add("reveal");
        if (!element.dataset.revealDelay) {
          element.dataset.revealDelay = String(Math.min((index % 4) * 80, 240));
        }
      });
  };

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

  const addLineReveals = (scope) => {
    scope.querySelectorAll(".section-rail").forEach((host) => {
      host.classList.add("line-reveal");
      if (revealObserver) {
        host.classList.remove("line-visible");
        revealObserver.observe(host);
      } else {
        host.classList.add("line-visible");
      }
    });
    scope.querySelectorAll(lineHosts.join(",")).forEach((host) => {
      if (host.querySelector(":scope > .motion-line")) return;
      host.classList.add("motion-line-host");
      const line = document.createElement("span");
      line.className = "motion-line";
      line.setAttribute("aria-hidden", "true");
      host.prepend(line);
      if (revealObserver) revealObserver.observe(line);
      else line.classList.add("visible");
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
      if (details.open) expansion.classList.add("is-open");
      let closeTimer = 0;

      summary.addEventListener("click", (event) => {
        event.preventDefault();
        const opening = summary.getAttribute("aria-expanded") !== "true";
        summary.setAttribute("aria-expanded", String(opening));
        if (opening) {
          window.clearTimeout(closeTimer);
          details.open = true;
          requestAnimationFrame(() => expansion.classList.add("is-open"));
        } else {
          expansion.classList.remove("is-open");
          closeTimer = window.setTimeout(() => {
            details.open = false;
          }, reducedMotion.matches ? 0 : DIALOG_DURATION);
        }
      });
    });
  };

  const revealWithin = (scope = document) => {
    stageChildren(scope);
    addLineReveals(scope);
    enhanceDetails(scope);
    scope.querySelectorAll(".reveal, [data-reveal]").forEach((element) => {
      const delay = Number(element.dataset.revealDelay || 0);
      element.style.setProperty("--reveal-delay", `${Math.min(delay, 240)}ms`);
      if (revealObserver) {
        element.classList.remove("visible");
        revealObserver.observe(element);
      } else {
        element.classList.add("visible");
      }
    });
  };

  const filterTimers = new WeakMap();
  const transitionContent = (container, update) => {
    if (!container || typeof update !== "function") return;
    const previous = filterTimers.get(container);
    if (previous) {
      window.clearTimeout(previous.updateTimer);
      window.clearTimeout(previous.finishTimer);
    }
    if (reducedMotion.matches) {
      update();
      revealWithin(container);
      return;
    }

    container.classList.remove("is-filter-entering");
    container.classList.add("is-filtering");
    const updateTimer = window.setTimeout(() => {
      update();
      revealWithin(container);
      container.classList.remove("is-filtering");
      container.classList.add("is-filter-entering");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => container.classList.remove("is-filter-entering"));
      });
    }, FILTER_OUT_DURATION);
    const finishTimer = window.setTimeout(() => {
      container.classList.remove("is-filtering", "is-filter-entering");
      filterTimers.delete(container);
    }, FILTER_TOTAL_DURATION);
    filterTimers.set(container, { updateTimer, finishTimer });
  };

  const dialogTimers = new WeakMap();
  const openDialog = (dialog) => {
    if (!dialog) return;
    const timer = dialogTimers.get(dialog);
    if (timer) window.clearTimeout(timer);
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
    const timer = window.setTimeout(finish, DIALOG_DURATION);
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
    closeDialog,
    enhanceWithin: revealWithin,
    openDialog,
    observeOnce,
    reducedMotion: reducedMotion.matches,
    revealWithin,
    transitionContent,
  };

  revealWithin(document);

  const readingModeButton = document.createElement("button");
  readingModeButton.className = "reading-mode-toggle";
  readingModeButton.type = "button";
  readingModeButton.setAttribute("aria-label", "კითხვის ფერის რეჟიმის შეცვლა");
  menuButton?.before(readingModeButton);

  const applyReadingMode = (dark) => {
    root.dataset.readingMode = dark ? "dark" : "light";
    readingModeButton.setAttribute("aria-pressed", String(dark));
    readingModeButton.textContent = dark ? "დღის კითხვა" : "ღამის კითხვა";
  };

  let savedReadingMode = "light";
  try {
    savedReadingMode = localStorage.getItem("reading-mode") || "light";
  } catch {
    savedReadingMode = "light";
  }
  applyReadingMode(savedReadingMode === "dark");

  readingModeButton.addEventListener("click", () => {
    const dark = root.dataset.readingMode !== "dark";
    applyReadingMode(dark);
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
