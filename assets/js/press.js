const pressRoot = document.querySelector("#press-list");
const pressStatus = document.querySelector("#press-status");
const pressFilters = [...document.querySelectorAll("[data-press-filter]")];
const pressContent = window.SITE_CONTENT;
const publicPress = pressContent.press.filter((entry) => entry.public !== false && entry.verification !== "placeholder");

const renderPress = (category = "all") => {
  const entries = publicPress.filter((entry) => category === "all" || entry.category === category);
  pressStatus.textContent = `ნაპოვნია ${entries.length} ჩანაწერი`;
  if (!entries.length) {
    pressRoot.innerHTML =
      '<div class="empty-state"><h2>ჩანაწერი ვერ მოიძებნა</h2><p>აირჩიეთ სხვა კატეგორია.</p></div>';
    return;
  }
  pressRoot.innerHTML = entries
    .map(
      (entry, index) => `
        <article class="editorial-record press-record reveal visible">
          <p class="editorial-index press-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</p>
          <div>
            <div class="meta press-record-meta">
              <span>${entry.categoryLabel}</span>
              ${entry.dateKind !== "listing" ? `<span>${entry.date}</span>` : ""}
              <span>${entry.publication}</span>
            </div>
            <h2>${entry.title}</h2>
            <p>${entry.description}</p>
            <div class="record-source">
              <span class="verification-badge verification-${entry.verification}">${pressContent.verificationLabels[entry.verification]}</span>
              <span>წყარო: ${entry.source}</span>
            </div>
            ${entry.rightsNote ? `<p class="notice">${entry.rightsNote}</p>` : ""}
          </div>
          <div>
            ${
              entry.sourceUrl
                ? `<a class="text-action control-button control-source" href="${entry.sourceUrl}" target="_blank" rel="noopener noreferrer">წყაროს ნახვა ↗</a>`
                : entry.citationUrl
                  ? `<a class="text-action control-button control-source" href="${entry.citationUrl}" target="_blank" rel="noopener noreferrer">ბიბლიოგრაფიული ჩანაწერი ↗</a>`
                  : entry.sourceNote ? `<span class="notice">${entry.sourceNote}</span>` : ""
            }
          </div>
        </article>
      `,
    )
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
