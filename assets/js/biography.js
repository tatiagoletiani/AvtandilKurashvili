const { t, count, record } = window.SiteLocale;
const { isPublicRecord, escapeHtml, sourceUrl, verificationBadge } = window.ContentSecurity;
const timelineRoot = document.querySelector("#biography-timeline");
const timelineStatus = document.querySelector("#timeline-status");
const timelineFilters = [...document.querySelectorAll("[data-timeline-filter]")];
const biographyContent = window.SITE_CONTENT;
const publicTimeline = biographyContent.biography.filter(isPublicRecord).map(record);

const renderTimeline = (category = "all") => {
  if (!timelineRoot) return;
  const entries = publicTimeline.filter(
    (entry) => category === "all" || entry.category === category,
  );
  timelineStatus.textContent = count(entries.length, "ნაპოვნია {count} ქრონოლოგიური ჩანაწერი.", "timeline entry", "timeline entries");

  timelineRoot.innerHTML = entries
    .map((entry, index) => {
      const description = entry.description?.trim();
      const hasDetails = Boolean(description) || entry.verification === "needs-review";
      const url = sourceUrl(entry.sourceUrl);
      const detailId = `timeline-detail-${index}`;
      const sourceId = `timeline-source-${index}`;
      return `
        <article class="editorial-record interactive-timeline-item reveal visible">
          ${entry.year
            ? `<time datetime="${escapeHtml(entry.year)}">${escapeHtml(entry.date || entry.year)}</time>`
            : `<span class="editorial-index timeline-date-unknown">${escapeHtml(entry.date || t("წელი დასაზუსტებელია"))}</span>`}
          <div>
            <p class="meta">${escapeHtml(entry.categoryLabel)}</p>
            <h3>${hasDetails ? `
              <button
                class="timeline-toggle"
                type="button"
                aria-expanded="false"
                aria-controls="${detailId}"
              >
                <span>${escapeHtml(entry.title)}</span>
                <span class="timeline-indicator control-indicator" aria-hidden="true">+</span>
              </button>
            ` : escapeHtml(entry.title)}</h3>
            ${hasDetails ? `
              <div id="${detailId}" class="timeline-detail" inert>
                <div class="timeline-detail-inner">
                  ${description ? `<p>${escapeHtml(description)}</p>` : ""}
                  <p class="meta">${verificationBadge(entry.verification)}</p>
                </div>
              </div>
            ` : ""}
            <div class="record-source timeline-record-meta">
              ${hasDetails ? "" : verificationBadge(entry.verification)}
              <div class="source-reference">
                <span id="${sourceId}">${t("წყარო:")} ${escapeHtml(entry.source || t("წყარო დასაზუსტებელია"))}</span>
                ${url
                  ? `<a class="control-button control-source-compact" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-describedby="${sourceId}">${t("წყაროს ნახვა ↗")} <span class="sr-only">— ${escapeHtml(entry.title)}</span></a>`
                  : ""}
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

};

timelineRoot?.addEventListener("click", (event) => {
  const button = event.target instanceof Element && event.target.closest(".timeline-toggle");
  if (!button) return;
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  button.lastElementChild.textContent = expanded ? "+" : "−";
  panel.classList.toggle("is-open", !expanded);
  panel.inert = expanded;
});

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
