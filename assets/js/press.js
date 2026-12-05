const { t, count, record } = window.SiteLocale;
const { isPublicRecord, escapeHtml, sourceUrl, verificationBadge } = window.ContentSecurity;
const pressRoot = document.querySelector("#press-list");
const pressStatus = document.querySelector("#press-status");
const pressFilters = [...document.querySelectorAll("[data-press-filter]")];
const pressContent = window.SITE_CONTENT;
const publicPress = pressContent.press.filter(isPublicRecord).map(record);

const renderPress = (category = "all") => {
  const entries = publicPress.filter((entry) => category === "all" || entry.category === category);
  pressStatus.textContent = count(entries.length, "ნაპოვნია {count} ჩანაწერი", "record", "records");
  if (!entries.length) {
    pressRoot.innerHTML =
      `<div class="empty-state"><h2>${t("ჩანაწერი ვერ მოიძებნა")}</h2><p>${t("აირჩიეთ სხვა კატეგორია.")}</p></div>`;
    return;
  }
  pressRoot.innerHTML = entries
    .map((entry, index) => {
      const source = sourceUrl(entry.sourceUrl);
      const citation = sourceUrl(entry.citationUrl);
      const link = source || citation;
      const linkLabel = source ? t("წყაროს ნახვა") : t("ბიბლიოგრაფიული ჩანაწერი");
      const isLead = category === "all" && index === 0 && entry.category === "article" && entry.verification === "verified" && Boolean(source);
      return `
        <article class="editorial-record press-record reveal visible${isLead ? " press-record-lead" : ""}">
          <p class="editorial-index press-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</p>
          <div class="press-record-body">
            <div class="meta press-record-meta">
              <span>${escapeHtml(entry.categoryLabel)}</span>
              ${entry.dateKind !== "listing" ? `<span>${escapeHtml(entry.date || t("თარიღი დასაზუსტებელია"))}</span>` : ""}
              ${entry.publication ? `<span class="press-publication">${escapeHtml(entry.publication)}</span>` : ""}
            </div>
            <h2>${escapeHtml(entry.title)}</h2>
            ${entry.description ? `<p class="press-description">${escapeHtml(entry.description)}</p>` : ""}
            <div class="record-source">
              ${verificationBadge(entry.verification)}
              <span>${t("წყარო:")} ${escapeHtml(entry.source || t("დასაზუსტებელია"))}</span>
            </div>
            ${entry.rightsNote ? `<p class="notice">${escapeHtml(entry.rightsNote)}</p>` : ""}
          </div>
          <div class="record-action">
            ${
              link
                ? `<a class="press-source-link" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer"><span>${linkLabel}</span> <span aria-hidden="true">↗</span> <span class="sr-only">— ${escapeHtml(entry.title)}</span></a>`
                : entry.sourceNote ? `<span class="notice">${escapeHtml(entry.sourceNote)}</span>` : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
};

const schedulePressRender = (category) => {
  const update = () => renderPress(category);
  if (window.MotionSystem) window.MotionSystem.transitionContent(pressRoot, update);
  else update();
};

pressFilters.forEach((button) => {
  const category = button.dataset.pressFilter;
  button.hidden = category !== "all" && !publicPress.some((entry) => entry.category === category);
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => {
    pressFilters.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    schedulePressRender(button.dataset.pressFilter);
  });
});

renderPress();
