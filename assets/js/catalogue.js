const { language, t, count, record, lower, fieldLabel, titleNote } = window.SiteLocale;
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
const catalogueBooks = catalogueContent.books.filter(isPublicRecord).map(record);
const { create: createBookCover, documentedYear } = window.BookCovers;
const hasBibliographicDetail = (value) => typeof value === "string" && Boolean(value.trim()) &&
  value !== t("ცნობები დასაზუსტებელია");
const documentedDecade = (book) => {
  const year = documentedYear(book);
  return year ? String(Math.floor(year / 10) * 10) : "unknown";
};

const decades = [...new Set(catalogueBooks.map(documentedDecade))].sort();
decades.forEach((decade) => {
  decadeSelect.add(new Option(decade === "unknown" ? t("წელი დასაზუსტებელია") : language === "en" ? `${decade}s` : `${decade}-იანი წლები`, decade));
});

const addCatalogueOptions = (select, field) => {
  const existing = new Set([...select.options].map((option) => option.value));
  for (const book of catalogueBooks) {
    const value = book[field];
    if (!value || existing.has(value)) continue;
    select.add(new Option(fieldLabel(book, field), value));
    existing.add(value);
  }
};

addCatalogueOptions(genreSelect, "genre");
addCatalogueOptions(typeSelect, "type");

const openCoverPreview = (book, trigger) => {
  coverDialogArt.replaceChildren(createBookCover(book, { eager: true }));
  coverDialogTitle.textContent = [book.title, titleNote(book)].filter(Boolean).join(" · ");
  if (window.MotionSystem) window.MotionSystem.openDialog(coverDialog, trigger);
  else coverDialog.showModal();
};

const renderBookYear = (book) => {
  if (book.publicationYearDisputed) return t("გამოცემის წელი დაუდგენელია");
  const year = documentedYear(book);
  if (!year) return t("გამოცემის წელი დასაზუსტებელია");
  return book.documentedEdition?.label ? `${book.documentedEdition.label} · ${year}` : `${t("გამოცემის წელი:")} ${year}`;
};

const renderCatalogue = () => {
  if (!catalogueRoot) return;
  const query = lower(searchInput.value.trim());
  const genre = genreSelect.value;
  const decade = decadeSelect.value;
  const type = typeSelect.value;
  const books = catalogueBooks.filter((book) => {
    const matchesSearch = !query || [book.title, book.originalTitle].some((title) => lower(title).includes(query));
    const matchesGenre = genre === "all" || book.genre === genre;
    const matchesDecade = decade === "all" || documentedDecade(book) === decade;
    const matchesType = type === "all" || book.type === type;
    return matchesSearch && matchesGenre && matchesDecade && matchesType;
  });

  status.textContent = count(books.length, "ნაპოვნია {count} წიგნი", "book", "books");
  emptyState.hidden = books.length > 0;
  catalogueRoot.innerHTML = books
    .map((book) => {
      const source = sourceUrl(book.sourceUrl);
      const pdf = pdfUrl(book.pdf) || sourceUrl(book.pdf);
      const details = `
            <details class="record-details">
              <summary class="control-button">${t("ბიბლიოგრაფიული ცნობები")}</summary>
              <dl>
                ${language === "en" && book.originalTitle && book.originalTitle !== book.title
                  ? `<div><dt>Original Georgian title</dt><dd lang="ka">${escapeHtml(book.originalTitle)}</dd></div>` : ""}
                <div><dt>${t("გამომცემლობა")}</dt><dd>${escapeHtml(book.documentedEdition?.publisher || book.publisher || t("გამომცემლობა დასაზუსტებელია"))}</dd></div>
                ${hasBibliographicDetail(book.translations) ? `<div><dt>${t("თარგმანები")}</dt><dd>${escapeHtml(book.translations)}</dd></div>` : ""}
                ${hasBibliographicDetail(book.recognition) ? `<div><dt>${t("აღიარება")}</dt><dd>${escapeHtml(book.recognition)}</dd></div>` : ""}
                <div><dt>${t("წყარო")}</dt><dd>${source
                  ? `<a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(book.source || t("წყაროს ნახვა"))} ↗</a>`
                  : escapeHtml(book.source || t("წყარო დასაზუსტებელია"))}</dd></div>
              </dl>
              <div class="record-actions">
                ${
                  pdf
                    ? `<a class="button" href="${escapeHtml(pdf)}" target="_blank" rel="noopener noreferrer">${t("PDF-ის ნახვა ↗")}</a>`
                    : `<p class="notice">${t("PDF ჯერ არ არის ხელმისაწვდომი.")}</p>`
                }
              </div>
            </details>
      `;
      return `
        <article class="editorial-record catalogue-record reveal visible">
          <div class="catalogue-record-main">
            ${book.genre || book.type ? `<p class="meta">${["genre", "type"].filter((field) => book[field]).map((field) => escapeHtml(fieldLabel(book, field))).join(" · ")}</p>` : ""}
            <h2>${escapeHtml(book.title)}</h2>
            ${titleNote(book) ? `<p class="meta catalogue-title-note">${titleNote(book)}</p>` : ""}
            <div class="record-source book-record-status">
              ${verificationBadge(book.verification)}
              <span class="book-publication-year">${escapeHtml(renderBookYear(book))}</span>
            </div>
            ${book.description ? `<p>${escapeHtml(book.description)}</p>` : ""}
            ${language === "ka" ? details : ""}
          </div>
          ${language === "en" ? details : ""}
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
