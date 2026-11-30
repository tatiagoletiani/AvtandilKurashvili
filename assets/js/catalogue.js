const catalogueRoot = document.querySelector("#catalogue");
const searchInput = document.querySelector("#book-search");
const genreSelect = document.querySelector("#book-genre");
const decadeSelect = document.querySelector("#book-decade");
const typeSelect = document.querySelector("#book-type");
const controls = document.querySelector("#catalogue-controls");
const status = document.querySelector("#catalogue-status");
const emptyState = document.querySelector("#catalogue-empty");
const coverDialog = document.querySelector("#cover-dialog");
const coverDialogImage = document.querySelector("#cover-dialog-image");
const coverDialogTitle = document.querySelector("#cover-dialog-title");
const catalogueContent = window.SITE_CONTENT;

const bookBadge = (verification) =>
  `<span class="verification-badge verification-${verification}">${catalogueContent.verificationLabels[verification]}</span>`;

const renderCatalogue = () => {
  if (!catalogueRoot) return;
  const query = searchInput.value.trim().toLocaleLowerCase("ka");
  const genre = genreSelect.value;
  const decade = decadeSelect.value;
  const type = typeSelect.value;
  const books = catalogueContent.books.filter((book) => {
    const matchesSearch = !query || book.title.toLocaleLowerCase("ka").includes(query);
    const matchesGenre = genre === "all" || book.genre === genre;
    const matchesDecade = decade === "all" || book.decade === decade;
    const matchesType = type === "all" || book.type === type;
    return matchesSearch && matchesGenre && matchesDecade && matchesType;
  });

  status.textContent = `ნაპოვნია ${books.length} ჩანაწერი`;
  emptyState.hidden = books.length > 0;
  catalogueRoot.innerHTML = books
    .map(
      (book) => `
        <article class="editorial-record catalogue-record reveal visible">
          <button class="cover-preview" type="button" data-cover-title="${book.title}" data-cover-src="${book.cover}" aria-label="${book.title} — ყდის გადიდება">
            <img src="${book.cover}" alt="${book.title} — წიგნის ყდის დროებითი ნიმუში" width="360" height="540" loading="lazy">
          </button>
          <div class="catalogue-record-main">
            <div class="catalogue-record-head">
              <div>
                <p class="meta">${book.year} · ${book.genre} · ${book.type}</p>
                <h2>${book.title}</h2>
              </div>
              ${bookBadge(book.verification)}
            </div>
            <p>${book.description}</p>
            <details class="record-details">
              <summary>სრული ბიბლიოგრაფიული აღწერა</summary>
              <dl>
                <div><dt>გამომცემლობა</dt><dd>${book.publisher}</dd></div>
                <div><dt>თარგმანები</dt><dd>${book.translations}</dd></div>
                <div><dt>აღიარება</dt><dd>${book.recognition}</dd></div>
                <div><dt>წყარო</dt><dd>${book.source}</dd></div>
              </dl>
              <div class="record-actions">
                ${
                  book.pdf
                    ? `<a class="button" href="${book.pdf}" target="_blank" rel="noopener noreferrer">PDF-ის ნახვა</a>`
                    : `<span class="button is-disabled" aria-disabled="true">PDF მიუწვდომელია</span>`
                }
              </div>
            </details>
          </div>
        </article>
      `,
    )
    .join("");

  catalogueRoot.querySelectorAll(".cover-preview").forEach((button) => {
    button.addEventListener("click", () => {
      coverDialogImage.src = button.dataset.coverSrc;
      coverDialogImage.alt = `${button.dataset.coverTitle} — წიგნის ყდა`;
      coverDialogTitle.textContent = button.dataset.coverTitle;
      if (window.MotionSystem) window.MotionSystem.openDialog(coverDialog);
      else coverDialog.showModal();
    });
  });
};

const scheduleCatalogueRender = () => {
  if (window.MotionSystem) window.MotionSystem.transitionContent(catalogueRoot, renderCatalogue);
  else renderCatalogue();
};

[searchInput, genreSelect, decadeSelect, typeSelect].forEach((control) => {
  control?.addEventListener(control === searchInput ? "input" : "change", scheduleCatalogueRender);
});

controls?.addEventListener("reset", () => requestAnimationFrame(scheduleCatalogueRender));
coverDialog?.querySelector(".dialog-close")?.addEventListener("click", () => {
  if (window.MotionSystem) window.MotionSystem.closeDialog(coverDialog);
  else coverDialog.close();
});
coverDialog?.addEventListener("click", (event) => {
  if (event.target !== coverDialog) return;
  if (window.MotionSystem) window.MotionSystem.closeDialog(coverDialog);
  else coverDialog.close();
});
coverDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  if (window.MotionSystem) window.MotionSystem.closeDialog(coverDialog);
  else coverDialog.close();
});

renderCatalogue();
