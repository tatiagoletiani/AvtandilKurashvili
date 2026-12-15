const { record } = window.SiteLocale;
const { isPublicRecord, escapeHtml } = window.ContentSecurity;
const homeContent = window.SITE_CONTENT;

const featuredEntries = [...document.querySelectorAll("[data-featured-book]")];
featuredEntries.forEach((entry) => {
  const book = homeContent.books.find(({ id }) => id === entry.dataset.featuredBook);
  if (isPublicRecord(book)) entry.querySelector(".featured-cover").append(window.BookCovers.create(record(book)));
  else entry.hidden = true;
});

const homeTimeline = document.querySelector("#home-timeline-preview");
if (homeTimeline) {
  const selectedMoments = homeContent.biography.filter((entry) =>
    entry.year && isPublicRecord(entry),
  ).slice(0, 5).map(record);
  homeTimeline.innerHTML = selectedMoments
    .map(
      (entry) => `
        <article class="editorial-record home-timeline-item">
          <time datetime="${escapeHtml(entry.year)}">${escapeHtml(entry.date || entry.year)}</time>
          <div>
            <p class="meta">${escapeHtml(entry.categoryLabel)}</p>
            <h3>${escapeHtml(entry.title)}</h3>
          </div>
        </article>
      `,
    )
    .join("");
}
