const { isPublicRecord, escapeHtml, pdfUrl, sourceUrl, verificationBadge } = window.ContentSecurity;
const catalogueRoot = document.querySelector("#catalogue");
const searchInput = document.querySelector("#book-search");
const genreSelect = document.querySelector("#book-genre");
const decadeSelect = document.querySelector("#book-decade");
const typeSelect = document.querySelector("#book-type");
const controls = document.querySelector("#catalogue-controls");
const status = document.querySelector("#catalogue-status");
const emptyState = document.querySelector("#catalogue-empty");
const coverDialog = document.querySelector("#cover-dialog");
const coverDialogArt = document.querySelector("#cover-dialog-art");
const coverDialogTitle = document.querySelector("#cover-dialog-title");
const catalogueContent = window.SITE_CONTENT;
const catalogueBooks = catalogueContent.books.filter(isPublicRecord);
const { create: createBookCover, documentedYear } = window.BookCovers;
const documentedDecade = (book) => {
  const year = documentedYear(book);
  return year ? String(Math.floor(year / 10) * 10) : "unknown";
};

const decades = [...new Set(catalogueBooks.map(documentedDecade))].sort();
decades.forEach((decade) => {
  decadeSelect.add(new Option(decade === "unknown" ? "წელი დასაზუსტებელია" : `${decade}-იანი წლები`, decade));
});

const addCatalogueOptions = (select, field) => {
  const existing = new Set([...select.options].map((option) => option.value));
  const values = new Set(catalogueBooks.map((book) => book[field]).filter(Boolean));
  values.forEach((value) => {
    if (!existing.has(value)) select.add(new Option(value, value));
  });
};

addCatalogueOptions(genreSelect, "genre");
addCatalogueOptions(typeSelect, "type");

const openCoverPreview = (book, trigger) => {
  coverDialogArt.replaceChildren(createBookCover(book, { eager: true }));
  coverDialogTitle.textContent = book.title;
  if (window.MotionSystem) window.MotionSystem.openDialog(coverDialog, trigger);
  else coverDialog.showModal();
};

const renderBookYear = (book) => {
  const year = documentedYear(book);
  if (!year) return "გამოცემის წელი დასაზუსტებელია";
  return book.documentedEdition?.label ? `${book.documentedEdition.label} · ${year}` : `გამოცემის წელი: ${year}`;
};

const renderCatalogue = () => {
  if (!catalogueRoot) return;
  const query = searchInput.value.trim().toLocaleLowerCase("ka");
  const genre = genreSelect.value;
  const decade = decadeSelect.value;
  const type = typeSelect.value;
  const books = catalogueBooks.filter((book) => {
    const matchesSearch = !query || book.title.toLocaleLowerCase("ka").includes(query);
    const matchesGenre = genre === "all" || book.genre === genre;
    const matchesDecade = decade === "all" || documentedDecade(book) === decade;
    const matchesType = type === "all" || book.type === type;
    return matchesSearch && matchesGenre && matchesDecade && matchesType;
  });

  status.textContent = `ნაპოვნია ${books.length} წიგნი`;
  emptyState.hidden = books.length > 0;
  catalogueRoot.innerHTML = books
    .map((book) => {
      const source = sourceUrl(book.sourceUrl);
      const pdf = pdfUrl(book.pdf) || sourceUrl(book.pdf);
      return `
        <article class="editorial-record catalogue-record reveal visible">
          <div class="catalogue-record-main">
            ${book.genre || book.type ? `<p class="meta">${[book.genre, book.type].filter(Boolean).map(escapeHtml).join(" · ")}</p>` : ""}
            <h2>${escapeHtml(book.title)}</h2>
            <div class="record-source book-record-status">
              ${verificationBadge(book.verification)}
              <span>${escapeHtml(renderBookYear(book))}</span>
            </div>
            ${book.description ? `<p>${escapeHtml(book.description)}</p>` : ""}
            <details class="record-details">
              <summary class="control-button">ბიბლიოგრაფიული ცნობები</summary>
              <dl>
                <div><dt>გამომცემლობა</dt><dd>${escapeHtml(book.documentedEdition?.publisher || book.publisher || "გამომცემლობა დასაზუსტებელია")}</dd></div>
                <div><dt>თარგმანები</dt><dd>${escapeHtml(book.translations || "ცნობები დასაზუსტებელია")}</dd></div>
                <div><dt>აღიარება</dt><dd>${escapeHtml(book.recognition || "ცნობები დასაზუსტებელია")}</dd></div>
                <div><dt>წყარო</dt><dd>${source
                  ? `<a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(book.source || "წყაროს ნახვა")} ↗</a>`
                  : escapeHtml(book.source || "წყარო დასაზუსტებელია")}</dd></div>
              </dl>
              <div class="record-actions">
                ${
                  pdf
                    ? `<a class="button" href="${escapeHtml(pdf)}" target="_blank" rel="noopener noreferrer">PDF-ის ნახვა ↗</a>`
                    : '<p class="notice">PDF ჯერ არ არის ხელმისაწვდომი.</p>'
                }
              </div>
            </details>
          </div>
        </article>
      `;
    })
    .join("");

  books.forEach((book, index) => {
    catalogueRoot.children[index].prepend(createBookCover(book, { onPreview: openCoverPreview }));
  });
};

const scheduleCatalogueRender = () => {
  if (window.MotionSystem) window.MotionSystem.transitionContent(catalogueRoot, renderCatalogue);
  else renderCatalogue();
};

[searchInput, genreSelect, decadeSelect, typeSelect].forEach((control) => {
  control?.addEventListener(control === searchInput ? "input" : "change", scheduleCatalogueRender);
});

controls?.addEventListener("submit", (event) => event.preventDefault());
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
