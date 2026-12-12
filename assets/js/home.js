const { record, t } = window.SiteLocale;
const { isPublicRecord, escapeHtml, editorialDetails } = window.ContentSecurity;
const homeContent = window.SITE_CONTENT;

const hero = document.querySelector(".mountain-hero");
if (hero) {
  hero.classList.add("hero-motion-ready");

  if (typeof window.IntersectionObserver === "function") {
    new IntersectionObserver(([entry]) => {
      hero.toggleAttribute("data-hero-offscreen", !entry.isIntersecting);
    }).observe(hero);
  }
}

const featuredEntries = [...document.querySelectorAll("[data-featured-book]")];
featuredEntries.forEach((entry) => {
  const book = homeContent.books.find(({ id }) => id === entry.dataset.featuredBook);
  if (isPublicRecord(book)) entry.querySelector(".featured-cover").append(window.BookCovers.create(record(book)));
  else entry.hidden = true;
});

const featuredMotionToggle = document.querySelector(".featured-motion-toggle");
if (featuredMotionToggle && typeof window.IntersectionObserver === "function") {
  const section = featuredMotionToggle.closest(".works-section");
  const pauseTitle = featuredMotionToggle.title;
  featuredMotionToggle.addEventListener("click", () => {
    const paused = section.classList.toggle("motion-paused");
    featuredMotionToggle.setAttribute("aria-pressed", String(paused));
    featuredMotionToggle.title = paused ? featuredMotionToggle.dataset.resumeTitle : pauseTitle;
  });
  featuredMotionToggle.hidden = false;

  const featuredObserver = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      const visible = intersectionRatio >= .15;
      target.toggleAttribute("data-featured-in-view", visible);
      if (visible) target.setAttribute("data-featured-seen", "");
    }
  }, { threshold: .15 });
  for (const entry of featuredEntries) {
    if (!entry.hidden) featuredObserver.observe(entry);
  }
}

const homeTimeline = document.querySelector("#home-timeline-preview");
if (homeTimeline) {
  const selectedMoments = homeContent.biography.filter((entry) =>
    entry.year && isPublicRecord(entry),
  ).slice(0, 5).map(record);
  const firstStatus = selectedMoments[0]?.verification;
  const sharedStatus = firstStatus && selectedMoments.every((entry) => entry.verification === firstStatus);
  const verificationNote = document.querySelector("#timeline-preview-verification");
  if (sharedStatus) {
    const status = verificationNote.querySelector("[data-label]");
    status.textContent = `${status.dataset.label} — ${t(homeContent.verificationLabels[firstStatus])}`;
    verificationNote.hidden = false;
  }

  homeTimeline.innerHTML = selectedMoments
    .map(
      (entry) => `
        <article class="editorial-record home-timeline-item">
          <time datetime="${escapeHtml(entry.year)}">${escapeHtml(entry.date || entry.year)}</time>
          <div>
            <p class="meta">${escapeHtml(entry.categoryLabel)}</p>
            <h3>${escapeHtml(entry.title)}</h3>
            ${sharedStatus ? "" : editorialDetails(entry)}
          </div>
        </article>
      `,
    )
    .join("");
}
