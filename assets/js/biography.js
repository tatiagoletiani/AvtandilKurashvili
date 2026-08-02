const timelineRoot = document.querySelector("#biography-timeline");
const timelineFilters = [...document.querySelectorAll("[data-timeline-filter]")];
const biographyContent = window.SITE_CONTENT;
const timelineReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let timelineFilterTimer;

const timelineBadge = (status) =>
  `<span class="verification-badge verification-${status}">${biographyContent.verificationLabels[status]}</span>`;

const renderTimeline = (category = "all") => {
  if (!timelineRoot) return;
  const entries = biographyContent.biography.filter(
    (entry) => category === "all" || entry.category === category,
  );

  timelineRoot.innerHTML = entries
    .map(
      (entry, index) => `
        <article class="interactive-timeline-item reveal visible">
          <time datetime="${entry.year || ""}">${entry.date}</time>
          <div>
            <p class="meta">${entry.categoryLabel}</p>
            <h2>
              <button
                class="timeline-toggle"
                type="button"
                aria-expanded="false"
                aria-controls="timeline-detail-${index}"
              >
                <span>${entry.title}</span>
                <span class="timeline-indicator" aria-hidden="true">+</span>
              </button>
            </h2>
            <div id="timeline-detail-${index}" class="timeline-detail" aria-hidden="true">
              <div class="timeline-detail-inner">
                <p>${entry.description}</p>
                <div class="record-source">
                  ${timelineBadge(entry.verification)}
                  <span>წყარო: ${entry.source}</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  timelineRoot.querySelectorAll(".timeline-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.querySelector(`#${button.getAttribute("aria-controls")}`);
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.lastElementChild.textContent = expanded ? "+" : "−";
      panel.classList.toggle("is-open", !expanded);
      panel.setAttribute("aria-hidden", String(expanded));
    });
  });
};

const activateFilter = (button) => {
  timelineFilters.forEach((filter) => {
    const active = filter === button;
    filter.classList.toggle("active", active);
    filter.setAttribute("aria-pressed", String(active));
  });
  if (timelineReducedMotion.matches) {
    renderTimeline(button.dataset.timelineFilter);
    return;
  }
  window.clearTimeout(timelineFilterTimer);
  timelineRoot.classList.add("is-filtering");
  timelineFilterTimer = window.setTimeout(() => {
    renderTimeline(button.dataset.timelineFilter);
    requestAnimationFrame(() => timelineRoot.classList.remove("is-filtering"));
  }, 140);
};

timelineFilters.forEach((button, index) => {
  button.addEventListener("click", () => activateFilter(button));
  button.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + timelineFilters.length) % timelineFilters.length;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % timelineFilters.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = timelineFilters.length - 1;
    timelineFilters[nextIndex].focus();
    activateFilter(timelineFilters[nextIndex]);
  });
});

timelineFilters.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
});
renderTimeline();
