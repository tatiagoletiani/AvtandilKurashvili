(() => {
  "use strict";

  const links = [...document.querySelectorAll(".language-switch a")];
  const preference = "archive-language";
  const current = document.documentElement.lang;
  const save = (language) => {
    try {
      localStorage.setItem(preference, language);
    } catch {
      // Language-specific links work when storage is disabled.
    }
  };

  if (current === "en") save(current);
  const selects = [...document.querySelectorAll("#book-genre, #book-decade, #book-type, #archive-category, #poetry-category")];
  const groups = ["timeline", "media", "press"];
  const params = new URLSearchParams(location.search);
  const rememberClick = (event) => {
    const link = event.currentTarget;
    if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) save(link.hreflang);
  };

  const updateLinks = () => {
    const state = new URLSearchParams();
    for (const select of selects) {
      if (select.value !== "all") state.set(select.id, select.value);
    }
    for (const group of groups) {
      const field = `data-${group}-filter`;
      const button = document.querySelector(`[${field}][aria-pressed="true"]`);
      const value = button?.getAttribute(field);
      if (value && value !== "all") state.set(group, value);
    }
    for (const link of links) {
      if (link.hreflang === current) continue;
      const destination = new URL(link.href);
      destination.search = state.toString();
      if (location.hash && document.getElementById(location.hash.slice(1))) destination.hash = location.hash;
      else destination.hash = "";
      link.href = destination.href;
    }
  };

  for (const link of links) link.addEventListener("click", rememberClick);
  document.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("[data-timeline-filter], [data-media-filter], [data-press-filter]")) updateLinks();
  });
  document.addEventListener("change", updateLinks);
  document.addEventListener("literary:context", updateLinks);
  window.addEventListener("hashchange", updateLinks);
  document.addEventListener("reset", () => requestAnimationFrame(updateLinks));
  for (const select of selects) {
    const requested = params.get(select.id);
    const legacyGenres = { "პოეზია": "poetry-collections", "პროზა": "novels" };
    const value = select.id === "book-genre" && Object.hasOwn(legacyGenres, requested)
      ? legacyGenres[requested] : requested;
    if (value && [...select.options].some((option) => option.value === value)) {
      select.value = value;
      select.dispatchEvent(new Event("change"));
    }
  }
  for (const group of groups) {
    const attribute = `data-${group}-filter`;
    const value = params.get(group);
    if (value) [...document.querySelectorAll(`[${attribute}]:not([hidden])`)]
      .find((button) => button.getAttribute(attribute) === value)?.click();
  }
  updateLinks();
})();

(() => {
  const email = document.querySelector(".page-contact #email");
  const feedback = document.querySelector("#email-feedback");
  if (!email || !feedback) return;
  const validate = () => {
    const invalid = email.validity.typeMismatch;
    const message = invalid ? window.SiteLocale.t("ელფოსტის მისამართი არასწორია.") : "";
    email.setCustomValidity(message);
    if (invalid) email.setAttribute("aria-invalid", "true");
    else email.removeAttribute("aria-invalid");
    feedback.textContent = message;
  };
  email.addEventListener("blur", validate);
  email.addEventListener("input", () => {
    if (email.hasAttribute("aria-invalid")) validate();
  });
})();
