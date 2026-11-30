(() => {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const sitePath = new URL("../../", document.currentScript.src).pathname;
  const navigationKey = "editorial-page-motion";
  let previousPage;
  let departure;

  const restoreReadingMode = () => {
    try {
      root.dataset.readingMode = localStorage.getItem("reading-mode") === "dark" ? "dark" : "light";
    } catch {
      root.dataset.readingMode ||= "light";
    }
  };
  restoreReadingMode();

  const isSitePage = (url) =>
    url.origin === location.origin && ["http:", "https:", "file:"].includes(url.protocol) &&
    url.pathname.startsWith(sitePath) && /(?:\/|\.html?)$/i.test(url.pathname);
  const pagePath = (url) => url.pathname.replace(/\/index\.html$/i, "/");
  const samePage = (a, b) => pagePath(a) === pagePath(b) && a.search === b.search;

  const readArrival = () => {
    const current = new URL(location.href);
    const activation = window.navigation?.activation;
    let from = activation?.from?.url;
    let incoming = activation?.navigationType === "traverse" ||
      performance.getEntriesByType("navigation")[0]?.type === "back_forward";
    try {
      const intent = JSON.parse(sessionStorage.getItem(navigationKey));
      sessionStorage.removeItem(navigationKey);
      if (intent?.href === current.href && Date.now() < intent.expires) {
        from = intent.from;
        incoming = true;
      }
    } catch {
      from ||= document.referrer;
    }
    if (from) {
      const source = new URL(from);
      if (isSitePage(source) && !samePage(source, current)) {
        if (pagePath(source) !== pagePath(current)) previousPage = pagePath(source);
        incoming = true;
      }
    }
    return incoming;
  };

  // Set the entrance state before the destination's first paint.
  if (readArrival() && !reducedMotion.matches) root.classList.add("page-arrival-pending");

  const animateNavigation = () => {
    if (!root.classList.contains("page-is-entering") || !previousPage) return;
    document.querySelectorAll(".nav-links a[href]").forEach((link) => {
      const path = pagePath(new URL(link.href));
      if (path === previousPage) link.classList.add("nav-was-current");
      else if (link.getAttribute("aria-current") === "page") link.classList.add("nav-became-current");
    });
  };

  document.addEventListener("readystatechange", () => {
    if (document.readyState === "interactive" &&
        root.classList.replace("page-arrival-pending", "page-is-entering")) animateNavigation();
  });

  document.addEventListener("animationend", (event) => {
    if (event.animationName === "page-motion-in") root.classList.remove("page-is-entering");
    if (event.animationName === "nav-page-color") {
      event.target.classList.remove("nav-was-current", "nav-became-current");
    }
  });

  const clearDeparture = () => {
    const pending = departure;
    departure = null;
    pending?.animation.cancel();
  };

  const navigate = (pending) => {
    if (departure !== pending || pending.committed) return;
    pending.committed = true;
    try {
      sessionStorage.setItem(navigationKey, JSON.stringify({
        href: pending.destination.href,
        from: location.href,
        expires: Date.now() + 60000,
      }));
    } catch {
      // The browser can still report the previous document on arrival.
    }
    try {
      location.assign(pending.destination.href);
    } catch {
      clearDeparture();
    }
  };

  window.addEventListener("pagehide", () => {
    if (departure && !departure.committed) clearDeparture();
    root.classList.remove("page-is-entering");
    document.querySelectorAll(".nav-was-current, .nav-became-current").forEach((link) => {
      link.classList.remove("nav-was-current", "nav-became-current");
    });
    previousPage = undefined;
  });

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    clearDeparture();
    restoreReadingMode();
    readArrival();
    if (!reducedMotion.matches) root.classList.add("page-is-entering");
    animateNavigation();
  });

  window.navigation?.addEventListener("navigateerror", clearDeparture);

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element && event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute("download") ||
        (link.target && link.target.toLowerCase() !== "_self")) return;

    let destination;
    try {
      destination = new URL(link.href);
    } catch {
      return;
    }
    if (!isSitePage(destination)) return;
    if (samePage(destination, new URL(location.href))) {
      if (link.getAttribute("href").includes("#")) {
        document.dispatchEvent(new Event("site:fragment-navigation"));
      }
      return;
    }
    const main = document.querySelector("main");
    if (reducedMotion.matches || !main?.animate) return;
    event.preventDefault();
    if (departure) return;

    root.classList.remove("page-is-entering");
    const animation = main.animate([
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-5px)" },
    ], { duration: 220, easing: "ease-in", fill: "forwards" });
    const pending = { animation, destination };
    departure = pending;
    animation.finished.then(() => navigate(pending), () => {});
  });

  reducedMotion.addEventListener?.("change", () => {
    if (!reducedMotion.matches) return;
    root.classList.remove("page-arrival-pending", "page-is-entering");
    if (departure) {
      departure.animation.cancel();
      navigate(departure);
    }
  });
})();
