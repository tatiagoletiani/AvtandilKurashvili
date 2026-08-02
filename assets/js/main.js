const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const siteHeader = document.querySelector(".site-header");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setMenuState = (open) => {
  if (!menuButton || !navLinks) return;
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
};

if (menuButton && navLinks) {
  menuButton.type = "button";
  menuButton.addEventListener("click", () => {
    setMenuState(!navLinks.classList.contains("open"));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setMenuState(false);
      menuButton.focus();
    }
  });

  const mobileMenuQuery = window.matchMedia("(max-width: 900px)");
  mobileMenuQuery.addEventListener?.("change", (event) => {
    if (!event.matches) setMenuState(false);
  });
}

const currentPage = window.location.pathname.endsWith("/")
  ? "index.html"
  : window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
navLinks?.querySelectorAll("a").forEach((link) => {
  const linkPage = new URL(link.href, window.location.href).pathname.split("/").filter(Boolean).pop() || "index.html";
  if (linkPage === currentPage) link.setAttribute("aria-current", "page");
  else link.removeAttribute("aria-current");
});

const shouldTransitionLink = (link, event) => {
  if (
    prefersReducedMotion.matches ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    link.target ||
    link.hasAttribute("download") ||
    link.dataset.noTransition !== undefined
  ) {
    return false;
  }

  const destination = new URL(link.href, window.location.href);
  if (!["http:", "https:"].includes(destination.protocol) || destination.origin !== window.location.origin) {
    return false;
  }

  const current = new URL(window.location.href);
  const sameDocument =
    destination.pathname === current.pathname &&
    destination.search === current.search;
  if (sameDocument && destination.hash) return false;
  if (destination.href === current.href) return false;
  return true;
};

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || !shouldTransitionLink(link, event)) return;
  event.preventDefault();
  setMenuState(false);
  document.body.classList.add("page-exit");
  window.setTimeout(() => window.location.assign(link.href), 280);
});

const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
document.body.prepend(progress);

const backToTop = document.createElement("button");
backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "გვერდის დასაწყისში დაბრუნება");
backToTop.textContent = "ზემოთ ↑";
document.body.append(backToTop);

const readingModeButton = document.createElement("button");
readingModeButton.className = "reading-mode-toggle";
readingModeButton.type = "button";
readingModeButton.setAttribute("aria-label", "კითხვის ფერის რეჟიმის შეცვლა");
menuButton?.before(readingModeButton);

const applyReadingMode = (dark) => {
  document.documentElement.dataset.readingMode = dark ? "dark" : "light";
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
  const dark = document.documentElement.dataset.readingMode !== "dark";
  applyReadingMode(dark);
  try {
    localStorage.setItem("reading-mode", dark ? "dark" : "light");
  } catch {
    // The preference still applies for the current page when storage is unavailable.
  }
});

const syncScrollState = () => {
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 24);
  backToTop.classList.toggle("is-visible", window.scrollY > 560);
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
  progress.style.transform = `scaleX(${ratio})`;
};

syncScrollState();
window.addEventListener("scroll", syncScrollState, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
});

document
  .querySelectorAll(
    ".grid-3, .book-catalogue, .archive-explorer, .statistics-grid, .media-gallery, .poem-list, #documents",
  )
  .forEach((group) => {
    [...group.children].forEach((element, index) => {
      element.classList.add("reveal");
      element.dataset.revealDelay = String(Math.min(index * 60, 180));
    });
  });

const revealElements = document.querySelectorAll(".reveal, [data-reveal]");
revealElements.forEach((element) => {
  const delay = Number(element.dataset.revealDelay || 0);
  element.style.setProperty("--reveal-delay", `${delay}ms`);
});
if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

const enterPage = () => {
  document.body.classList.remove("page-exit");
  requestAnimationFrame(() => {
    document.body.classList.add("page-enter-active", "is-ready");
    window.setTimeout(() => {
      document.body.classList.remove("page-enter", "page-enter-active");
    }, 360);
  });
};

enterPage();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) enterPage();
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
