const homeContent = window.SITE_CONTENT;
const verificationLabel = (status) =>
  homeContent.verificationLabels[status] || homeContent.verificationLabels.placeholder;

document.querySelectorAll("[data-featured-book]").forEach((entry) => {
  const book = homeContent.books.find(({ id }) => id === entry.dataset.featuredBook);
  if (book) entry.querySelector(".featured-cover").append(window.BookCovers.create(book));
});

const homeTimeline = document.querySelector("#home-timeline-preview");
if (homeTimeline) {
  const selectedMoments = homeContent.biography.filter((entry) => entry.year).slice(0, 5);
  homeTimeline.innerHTML = selectedMoments
    .map(
      (entry) => `
        <article class="editorial-record home-timeline-item">
          <time datetime="${entry.year}">${entry.date}</time>
          <div>
            <p class="meta">${entry.categoryLabel}</p>
            <h3>${entry.title}</h3>
            <span class="verification-badge verification-${entry.verification}">${verificationLabel(entry.verification)}</span>
          </div>
        </article>
      `,
    )
    .join("");
}
