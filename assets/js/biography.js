const timelineRoot = document.querySelector("#biography-timeline");
const timelineFilters = [...document.querySelectorAll("[data-timeline-filter]")];
const biographyContent = window.SITE_CONTENT;
const publicTimeline = biographyContent.biography.filter((entry) => entry.verification !== "placeholder");

const timelineBadge = (status) =>
  `<span class="verification-badge verification-${status}">${biographyContent.verificationLabels[status]}</span>`;

const renderTimeline = (category = "all") => {
  if (!timelineRoot) return;
  const entries = publicTimeline.filter(
    (entry) => category === "all" || entry.category === category,
  );

  timelineRoot.innerHTML = entries
    .map(
      (entry, index) => `
        <article class="editorial-record interactive-timeline-item reveal visible">
          ${entry.year
            ? `<time datetime="${entry.year}">${entry.date}</time>`
            : `<span class="editorial-index timeline-date-unknown">${entry.date}</span>`}
          <div>
            <p class="meta">${entry.categoryLabel}</p>
            <h3>
              <button
                class="timeline-toggle"
                type="button"
                aria-expanded="false"
                aria-controls="timeline-detail-${index}"
              >
                <span>${entry.title}</span>
                <span class="timeline-indicator control-indicator" aria-hidden="true">+</span>
              </button>
            </h3>
            <div class="record-source">
              ${timelineBadge(entry.verification)}
              ${entry.sourceUrl
                ? `<a class="button secondary control-source" href="${entry.sourceUrl}" target="_blank" rel="noopener noreferrer">წყარო: ${entry.source} ↗</a>`
                : `<span>წყარო: ${entry.source}</span>`}
            </div>
            <div id="timeline-detail-${index}" class="timeline-detail" aria-hidden="true">
              <div class="timeline-detail-inner"><p>${entry.description}</p></div>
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
  const update = () => renderTimeline(button.dataset.timelineFilter);
  if (window.MotionSystem) window.MotionSystem.transitionContent(timelineRoot, update);
  else update();
};

const visibleFilters = timelineFilters.filter((button) => {
  const category = button.dataset.timelineFilter;
  button.hidden = category !== "all" && !publicTimeline.some((entry) => entry.category === category);
  return !button.hidden;
});

visibleFilters.forEach((button, index) => {
  button.addEventListener("click", () => activateFilter(button));
  button.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + visibleFilters.length) % visibleFilters.length;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % visibleFilters.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = visibleFilters.length - 1;
    visibleFilters[nextIndex].focus();
    activateFilter(visibleFilters[nextIndex]);
  });
});

timelineFilters.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
});
renderTimeline();
