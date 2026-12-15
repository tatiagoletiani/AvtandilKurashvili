const { language, t, count, lower, fieldLabel } = window.SiteLocale;
const { escapeHtml, pdfUrl, sourceUrl, verificationNote } = window.ContentSecurity;
const catalogueRoot = document.querySelector("#catalogue");
const searchInput = document.querySelector("#book-search");
const genreSelect = document.querySelector("#book-genre");
const decadeSelect = document.querySelector("#book-decade");
const typeSelect = document.querySelector("#book-type");
const controls = document.querySelector("#catalogue-controls");
const status = document.querySelector("#catalogue-status");
const emptyState = document.querySelector("#catalogue-empty");
const coverDialog = document.querySelector("#cover-dialog");
const coverDialogClose = coverDialog.querySelector(".dialog-close");
const coverDialogArt = document.querySelector("#cover-dialog-art");
const coverDialogTitle = document.querySelector("#cover-dialog-title");
const coverDialogCategory = document.querySelector("#cover-dialog-category");
const coverDialogDetails = document.querySelector("#cover-dialog-details");
const { local, works: catalogueBooks, categories, volumeLabel, bookId, volumeId, poetryId, link,
  targetId, revealTarget, renderVolumes } = window.Literary;
const booksByRecordId = new Map(catalogueBooks.map((book) => [bookId(book.id), book]));
renderVolumes(document.querySelector("#collected-volumes"));
const { create: createBookCover, documentedYear } = window.BookCovers;
const hasBibliographicDetail = (value) => typeof value === "string" && Boolean(value.trim()) &&
  value !== t("ცნობები დასაზუსტებელია");
const catalogueDecade = (book) => {
  const year = book.ownerYear ?? documentedYear(book);
  return year ? String(Math.floor(year / 10) * 10) : "unknown";
};

const decades = [...new Set(catalogueBooks.map(catalogueDecade))].sort();
decades.forEach((decade) => {
  decadeSelect.add(new Option(decade === "unknown" ? local("უცნობი წელი", "Year unconfirmed") : language === "en" ? `${decade}s` : `${decade}-იანი წლები`, decade));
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

Object.entries(categories).forEach(([value, label]) => genreSelect.add(new Option(label, value)));
addCatalogueOptions(typeSelect, "type");

const renderBookYear = (book) => {
  if (book.ownerYear) return `${book.ownerYear} · ${local("ავტორის ცნობით", "As supplied by the author")}`;
  if (book.publicationYearDisputed) return t("გამოცემის წელი დაუდგენელია");
  const year = documentedYear(book);
  if (!year) return t("გამოცემის წელი დასაზუსტებელია");
  return book.documentedEdition?.label ? `${book.documentedEdition.label} · ${year}` : `${t("გამოცემის წელი:")} ${year}`;
};

const detail = (label, markup) => `<div><dt>${escapeHtml(label)}</dt><dd>${markup}</dd></div>`;
const textDetail = (label, value) => detail(label, escapeHtml(value));

const openBookDetails = (book, trigger) => {
  const author = t("ავთანდილ ყურაშვილი");
  const source = sourceUrl(book.sourceUrl);
  const pdf = pdfUrl(book.pdf) || sourceUrl(book.pdf);
  const references = (book.references || []).map((reference) => {
    const url = sourceUrl(reference.url);
    return url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(reference[language])} ↗</a>` : "";
  }).filter(Boolean);
  const editorialStatus = verificationNote(book.verification) || t(window.SITE_CONTENT.verificationLabels[book.verification]);
  const volume = book.id === "khuttomeuli"
    ? (genreSelect.value === "literary-writings"
      ? link("#volume-v", volumeLabel("v"))
      : link("#collected-works", local("ტომების ნახვა", "Explore the volumes")))
    : book.volume ? link(`#${volumeId(book.volume)}`, volumeLabel(book.volume)) : "";
  const poetry = ["poetry-collections", "childrens-literature"].includes(book.genre)
    ? link(`poems.html#${poetryId(book.id)}`, local("პოეზიის სარჩევი", "Poetry index")) : "";

  coverDialogArt.replaceChildren(createBookCover(book, { eager: true, showConceptLabel: true }));
  coverDialogTitle.textContent = book.title;
  coverDialogCategory.textContent = categories[book.genre] || (book.type ? fieldLabel(book, "type") : "");
  coverDialogCategory.hidden = !coverDialogCategory.textContent;
  coverDialogDetails.innerHTML = `
    <p class="book-detail-byline">${escapeHtml(book.coverAuthor || author)}${book.coverAuthor
      ? ` · ${local("ქართული თარგმანი —", "Georgian translation by")} ${escapeHtml(author)}` : ""}</p>
    ${book.description ? `<p class="book-detail-description">${escapeHtml(book.description)}</p>` : ""}
    <h3>${t("ბიბლიოგრაფიული ცნობები")}</h3>
    <dl class="book-bibliography">
      ${detail(local("გამოცემის თარიღი", "Publication date"), escapeHtml(renderBookYear(book)) +
        (book.editionNote ? `<p>${escapeHtml(book.editionNote[language])}</p>` : ""))}
      ${textDetail(t("გამომცემლობა"), book.documentedEdition?.publisher || book.publisher || t("გამომცემლობა დასაზუსტებელია"))}
      ${book.type ? textDetail(local("გამოცემის ტიპი", "Publication type"), fieldLabel(book, "type")) : ""}
      ${volume ? detail(local("ტომი", "Volume"), volume) : ""}
      ${language === "en" && book.originalTitle && book.originalTitle !== book.title
        ? detail("Original Georgian title", `<span lang="ka">${escapeHtml(book.originalTitle)}</span>`) : ""}
      ${hasBibliographicDetail(book.translations) ? textDetail(t("თარგმანები"), book.translations) : ""}
      ${hasBibliographicDetail(book.recognition) ? textDetail(t("აღიარება"), book.recognition) : ""}
      ${detail(t("წყარო"), source
        ? `<a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(book.source || t("წყაროს ნახვა"))} ↗</a>`
        : escapeHtml(book.source || t("წყარო დასაზუსტებელია")))}
      ${references.map((reference) => detail(local("დამატებითი წყარო", "Additional source"), reference)).join("")}
      ${detail(local("ცნობების სტატუსი", "Editorial status"), escapeHtml(editorialStatus) +
        (book.ownerSupplied ? ` <p>${local("ცნობები მოწოდებულია ავტორისგან.", "Information supplied by the author.")}</p>` : "") +
        `<p>${local("წიგნებისა და სტატიების სათაურების ინგლისური თარგმანები პირობითია.",
          "English renderings of Georgian book and article titles are provisional.")}</p>
        <p>${local("ზოგიერთი წყაროს შესახებ ცნობები და გამოქვეყნების უფლებები ჯერ დასადასტურებელია.",
          "Some source details and publication rights remain unconfirmed.")}</p>`)}
    </dl>
    ${poetry || pdf ? `<div class="record-actions actions">${poetry}
      ${pdf ? `<a class="button" href="${escapeHtml(pdf)}" target="_blank" rel="noopener noreferrer">${t("PDF-ის ნახვა ↗")}</a>` : ""}
    </div>` : ""}
  `;
  if (window.MotionSystem) window.MotionSystem.openDialog(coverDialog, trigger);
  else coverDialog.showModal();
  coverDialog.scrollTop = 0;
  coverDialogClose.focus({ preventScroll: true });
};

const renderCatalogue = () => {
  if (!catalogueRoot) return;
  const query = lower(searchInput.value.trim());
  const genre = genreSelect.value;
  const decade = decadeSelect.value;
  const type = typeSelect.value;
  const books = catalogueBooks.filter((book) => {
    const matchesSearch = !query || [book.title, book.originalTitle, book.en?.title, ...(book.aliases || [])].some((title) => lower(title).includes(query));
    const matchesGenre = genre === "all" || book.genre === genre ||
      (genre === "literary-writings" && book.id === "khuttomeuli");
    const matchesDecade = decade === "all" || catalogueDecade(book) === decade;
    const matchesType = type === "all" || book.type === type;
    return matchesSearch && matchesGenre && matchesDecade && matchesType;
  });

  status.textContent = count(books.length, "ნაპოვნია {count} წიგნი", "book", "books");
  emptyState.hidden = books.length > 0;
  catalogueRoot.innerHTML = books
    .map((book) => `
      <article class="editorial-record catalogue-record" id="${escapeHtml(bookId(book.id))}" tabindex="-1">
        <div class="catalogue-record-main">
          <h2><button class="book-detail-trigger" type="button" aria-haspopup="dialog">${escapeHtml(book.title)}</button></h2>
        </div>
      </article>
    `)
    .join("");

  books.forEach((book, index) => {
    catalogueRoot.children[index].prepend(createBookCover(book));
  });
};

catalogueRoot.addEventListener("click", (event) => {
  const trigger = event.target instanceof Element && event.target.closest(".book-detail-trigger");
  if (!trigger) return;
  const book = booksByRecordId.get(trigger.closest(".catalogue-record").id);
  if (book) openBookDetails(book, trigger);
});

const scheduleCatalogueRender = () => {
  if (window.MotionSystem) window.MotionSystem.transitionContent(catalogueRoot, renderCatalogue);
  else renderCatalogue();
};

[searchInput, genreSelect, decadeSelect, typeSelect].forEach((control) => {
  control?.addEventListener(control === searchInput ? "input" : "change", scheduleCatalogueRender);
});

controls?.addEventListener("submit", (event) => event.preventDefault());
controls?.addEventListener("reset", () => requestAnimationFrame(scheduleCatalogueRender));
const closeBookDetails = () => {
  if (window.MotionSystem) window.MotionSystem.closeDialog(coverDialog);
  else coverDialog.close();
};

coverDialogClose.addEventListener("click", closeBookDetails);
coverDialog.addEventListener("click", (event) => {
  if (event.target === coverDialog) {
    closeBookDetails();
    return;
  }
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const anchor = event.target instanceof Element && event.target.closest('a[href^="#"]');
  if (anchor) closeBookDetails();
});
coverDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeBookDetails();
});

const followCatalogueTarget = () => {
  const id = targetId();
  const book = booksByRecordId.get(id);
  if (!book) {
    if (coverDialog.open) closeBookDetails();
    revealTarget();
    return;
  }
  if (!document.getElementById(id)) {
    searchInput.value = "";
    genreSelect.value = decadeSelect.value = typeSelect.value = "all";
    scheduleCatalogueRender();
  }
  revealTarget();
  openBookDetails(book, document.getElementById(id)?.querySelector(".book-detail-trigger"));
};

window.addEventListener("hashchange", followCatalogueTarget);
document.addEventListener("DOMContentLoaded", followCatalogueTarget, { once: true });
window.addEventListener("pageshow", () => {
  if (coverDialog.open && !coverDialog.contains(document.activeElement)) {
    coverDialogClose.focus({ preventScroll: true });
  }
});
renderCatalogue();
