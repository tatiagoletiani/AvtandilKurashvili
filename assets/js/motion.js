(() => {
  "use strict";

  const root = document.documentElement;

  const restoreReadingMode = () => {
    try {
      root.dataset.readingMode = localStorage.getItem("reading-mode") === "dark" ? "dark" : "light";
    } catch {
      root.dataset.readingMode ||= "light";
    }
  };

  root.classList.add("js-enabled");

  // Keep the saved background on the first paint and on history restoration.
  restoreReadingMode();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) restoreReadingMode();
  });

  // Let the browser follow fragments and close the mobile menu in the same document.
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element && event.target.closest('a[href*="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute("download") ||
        (link.target && link.target.toLowerCase() !== "_self")) return;

    const current = new URL(location.href);
    const target = new URL(link.href);
    if (target.origin === current.origin && target.pathname === current.pathname &&
        target.search === current.search) document.dispatchEvent(new Event("site:fragment-navigation"));
  });
})();
