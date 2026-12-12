(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Open strokes suggest ridges, distant slopes and rock gullies without fills.
  const panorama = [
    "M0 130 Q28 127 52 117 L73 112 99 90 114 87 132 64 144 77 156 81 173 101 Q190 112 209 101 L225 89 236 84 247 62 259 54 276 17 282 21 291 38 300 43 314 62 323 58 338 37 347 46 356 50 372 73 385 79 401 98 Q423 110 446 112 L469 101 484 94 507 74 516 77 535 98 Q555 111 579 114 L603 125 Q623 128 640 133",
    "M359 53 Q380 54 394 46 L406 43 425 25 436 38 448 43 466 62 Q490 67 505 76 M527 87 Q549 78 565 85 L577 94 594 96 608 109 Q623 112 640 121 M13 144 Q56 141 88 132 L108 119 124 117 143 106 Q172 122 199 126 C225 130 246 119 269 119 Q293 120 318 131 M359 140 Q397 139 425 127 L450 118 474 117 Q502 130 529 132 L550 138 Q577 142 602 141",
    "M275 22 L268 45 259 58 256 73 Q246 86 236 93 M285 30 L285 47 296 59 299 73 316 91 M337 42 L332 61 322 71 Q316 82 314 91 M349 48 L350 64 364 75 372 94 M131 68 L126 85 115 96 112 104 M143 78 L148 91 161 104 M426 28 L421 48 407 61 M501 80 L493 94 489 105 M516 81 L520 96 534 106 M200 137 Q231 131 252 132",
  ];

  function addRidge(target, placement) {
    if (!target) return;
    // Decorative contours carry no archival information or accessible text.
    const ns = "http://www.w3.org/2000/svg";
    const line = document.createElementNS(ns, "svg");
    line.classList.add("editorial-ridge", `editorial-ridge--${placement}`);
    line.setAttribute("viewBox", placement === "works" ? "0 0 640 148" : "104 0 442 148");
    line.setAttribute("preserveAspectRatio", placement === "masthead" ? "xMidYMid meet" : "none");
    line.setAttribute("fill", "none");
    line.setAttribute("aria-hidden", "true");
    line.setAttribute("focusable", "false");
    for (const shape of panorama) {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", shape);
      path.setAttribute("pathLength", "1");
      line.append(path);
    }
    target.append(line);
  }

  const masthead = document.querySelector(".page-hero");
  addRidge(masthead, "masthead");
  addRidge(document.querySelector(".works-section"), "works");
  addRidge(document.querySelector(".timeline-preview-grid > header"), "timeline");

  const root = document.documentElement;
  const preference = "mountain-motion-paused";
  const hero = document.querySelector(".mountain-hero");
  let motionToggle = hero?.querySelector(".hero-motion-toggle");
  if (masthead && typeof window.IntersectionObserver === "function") {
    const english = root.lang === "en";
    motionToggle = document.createElement("button");
    motionToggle.type = "button";
    motionToggle.className = "editorial-ridge-toggle";
    motionToggle.title = english ? "Pause mountain-line motion" : "მთის ხაზების ანიმაციის შეჩერება";
    motionToggle.dataset.resumeTitle = english ? "Resume mountain-line motion" : "მთის ხაზების ანიმაციის გაგრძელება";
    motionToggle.setAttribute("aria-label", motionToggle.title);
    for (const icon of ["motion-pause", "motion-play"]) {
      const shape = document.createElement("span");
      shape.className = icon;
      shape.setAttribute("aria-hidden", "true");
      motionToggle.append(shape);
    }
    masthead.append(motionToggle);
  }

  if (motionToggle) {
    const pauseTitle = motionToggle.title;
    function setPaused(paused) {
      root.toggleAttribute("data-mountain-motion-paused", paused);
      hero?.classList.toggle("motion-paused", paused);
      motionToggle.setAttribute("aria-pressed", String(paused));
      motionToggle.title = paused ? motionToggle.dataset.resumeTitle : pauseTitle;
    }
    function readPaused() {
      try {
        return localStorage.getItem(preference) === "true";
      } catch {
        return root.hasAttribute("data-mountain-motion-paused");
      }
    }
    setPaused(readPaused());
    motionToggle.hidden = false;
    motionToggle.addEventListener("click", () => {
      const paused = !root.hasAttribute("data-mountain-motion-paused");
      setPaused(paused);
      try {
        localStorage.setItem(preference, String(paused));
      } catch {
        // The control remains usable on this page if storage is unavailable.
      }
    });
    window.addEventListener("pageshow", () => setPaused(readPaused()));
    window.addEventListener("storage", (event) => {
      if (event.key === preference || event.key === null) setPaused(readPaused());
    });
  }

  if (typeof window.IntersectionObserver === "function") {
    const ridgeThreshold = 0.12;
    const reveals = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.classList.contains("ridge-motion-ready")) {
          const visible = entry.intersectionRatio >= ridgeThreshold;
          entry.target.classList.toggle("ridge-visible", visible);
          if (visible) entry.target.classList.add("editorial-in-view");
          continue;
        }
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("editorial-in-view");
        reveals.unobserve(entry.target);
      }
    }, { threshold: ridgeThreshold });
    for (const ridge of document.querySelectorAll(".editorial-ridge")) {
      ridge.classList.add("ridge-motion-ready");
      reveals.observe(ridge);
    }

    if (reducedMotion.matches) return;

    for (const element of document.querySelectorAll(
      ".book-entry, .works-heading, .timeline-preview-grid > header, .page-hero > .container, " +
      ".editorial-reading, .biography-timeline-header, .home-timeline-item, .interactive-timeline-item",
    )) reveals.observe(element);

    // Timeline filters replace the visible biography entries.
    const timeline = document.querySelector("#biography-timeline");
    if (timeline) {
      new MutationObserver((records) => {
        for (const { addedNodes, removedNodes } of records) {
          for (const item of removedNodes) if (item instanceof Element) reveals.unobserve(item);
          for (const item of addedNodes) {
            if (item instanceof Element && item.matches(".interactive-timeline-item")) reveals.observe(item);
          }
        }
      }).observe(timeline, { childList: true });
    }
  }
})();
