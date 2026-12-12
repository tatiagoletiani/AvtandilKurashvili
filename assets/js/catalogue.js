const { language, t, count, lower, fieldLabel } = window.SiteLocale;
const { escapeHtml, pdfUrl, sourceUrl, verificationBadge } = window.ContentSecurity;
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
const { local, works: catalogueBooks, categories, volumeLabel, bookId, volumeId, poetryId, link,
  targetId, revealTarget, renderVolumes } = window.Literary;
renderVolumes(document.querySelector("#collected-volumes"));
const { create: createBookCover, documentedYear } = window.BookCovers;
const seenCovers = new Set();
const catalogueCoverObserver = typeof window.IntersectionObserver === "function"
  ? new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      seenCovers.add(target.dataset.bookId);
      target.setAttribute("data-cover-seen", "");
      observer.unobserve(target);
    }
  }, { threshold: .16 })
  : null;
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

const openCoverPreview = (book, trigger) => {
  coverDialogArt.replaceChildren(createBookCover(book, { eager: true }));
  coverDialogTitle.textContent = book.title;
  if (window.MotionSystem) window.MotionSystem.openDialog(coverDialog, trigger);
  else coverDialog.showModal();
};

const renderBookYear = (book) => {
  if (book.ownerYear) return `${book.ownerYear} · ${local("ავტორის ცნობით", "As supplied by the author")}`;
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
    const matchesSearch = !query || [book.title, book.originalTitle, book.en?.title, ...(book.aliases || [])].some((title) => lower(title).includes(query));
    const matchesGenre = genre === "all" || book.genre === genre ||
      (genre === "literary-writings" && book.id === "khuttomeuli");
    const matchesDecade = decade === "all" || catalogueDecade(book) === decade;
    const matchesType = type === "all" || book.type === type;
    return matchesSearch && matchesGenre && matchesDecade && matchesType;
  });

  status.textContent = count(books.length, "ნაპოვნია {count} წიგნი", "book", "books");
  emptyState.hidden = books.length > 0;
  catalogueCoverObserver?.disconnect();
  catalogueRoot.innerHTML = books
    .map((book) => {
      const source = sourceUrl(book.sourceUrl);
      const pdf = pdfUrl(book.pdf) || sourceUrl(book.pdf);
      const related = [
        book.id === "khuttomeuli" ? link(genre === "literary-writings" ? "#volume-v" : "#collected-works",
          genre === "literary-writings" ? volumeLabel("v") : local("ტომების ნახვა", "Explore the volumes")) : "",
        book.volume ? link(`#${volumeId(book.volume)}`, volumeLabel(book.volume)) : "",
        ["poetry-collections", "childrens-literature"].includes(book.genre)
          ? link(`poems.html#${poetryId(book.id)}`, local("პოეზიის სარჩევი", "Poetry index")) : "",
      ].filter(Boolean);
      const references = (book.references || []).map((reference) => {
        const url = sourceUrl(reference.url);
        return url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(reference[language])} ↗</a>` : "";
      }).filter(Boolean);
      const year = renderBookYear(book);
      const hasKnownYear = book.ownerYear || documentedYear(book);
      const details = `
            <details class="record-details">
              <summary class="control-button">${t("ბიბლიოგრაფიული ცნობები")}</summary>
              <dl>
                ${!hasKnownYear ? `<div><dt>${local("გამოცემის თარიღი", "Publication date")}</dt><dd>${escapeHtml(year)}</dd></div>` : ""}
                ${book.editionNote ? `<div><dt>${local("გამოცემის თარიღი", "Publication date")}</dt><dd>${escapeHtml(book.editionNote[language])}</dd></div>` : ""}
                <div><dt>${local("ცნობების სტატუსი", "Editorial status")}</dt><dd>${verificationBadge(book.verification)}
                  ${book.ownerSupplied ? `<span>${local("ცნობები მოწოდებულია ავტორისგან.", "Information supplied by the author.")}</span>` : ""}
                </dd></div>
                ${language === "en" && book.originalTitle && book.originalTitle !== book.title
                  ? `<div><dt>Original Georgian title</dt><dd lang="ka">${escapeHtml(book.originalTitle)}</dd></div>` : ""}
                <div><dt>${t("გამომცემლობა")}</dt><dd>${escapeHtml(book.documentedEdition?.publisher || book.publisher || t("გამომცემლობა დასაზუსტებელია"))}</dd></div>
                ${hasBibliographicDetail(book.translations) ? `<div><dt>${t("თარგმანები")}</dt><dd>${escapeHtml(book.translations)}</dd></div>` : ""}
                ${hasBibliographicDetail(book.recognition) ? `<div><dt>${t("აღიარება")}</dt><dd>${escapeHtml(book.recognition)}</dd></div>` : ""}
                <div><dt>${t("წყარო")}</dt><dd>${source
                  ? `<a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(book.source || t("წყაროს ნახვა"))} ↗</a>`
                  : escapeHtml(book.source || t("წყარო დასაზუსტებელია"))}</dd></div>
                ${references.map((reference) => `<div><dt>${local("დამატებითი წყარო", "Additional source")}</dt><dd>${reference}</dd></div>`).join("")}
              </dl>
              ${pdf ? `<div class="record-actions"><a class="button" href="${escapeHtml(pdf)}" target="_blank" rel="noopener noreferrer">${t("PDF-ის ნახვა ↗")}</a></div>` : ""}
            </details>
      `;
      return `
        <article class="editorial-record catalogue-record reveal visible" id="${escapeHtml(bookId(book.id))}" tabindex="-1">
          <div class="catalogue-record-main">
            ${book.genre || book.type ? `<p class="meta">${escapeHtml(categories[book.genre] || fieldLabel(book, "type"))}</p>` : ""}
            <h2>${escapeHtml(book.title)}</h2>
            ${hasKnownYear ? `<div class="record-source book-record-status">
              <span class="book-publication-year">${escapeHtml(year)}</span>
            </div>` : ""}
            ${book.description ? `<p>${escapeHtml(book.description)}</p>` : ""}
            ${related.length ? `<p class="literary-related">${related.join(" · ")}</p>` : ""}
          </div>
          ${details}
        </article>
      `;
    })
    .join("");

  books.forEach((book, index) => {
    const cover = createBookCover(book, { onPreview: openCoverPreview });
    catalogueRoot.children[index].prepend(cover);
    if (catalogueCoverObserver && !seenCovers.has(book.id)) {
      cover.style.setProperty("--catalogue-cover-delay", `${index % 4 * 75}ms`);
      catalogueCoverObserver.observe(cover);
    }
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

const followCatalogueTarget = () => {
  if (catalogueBooks.some(({ id }) => bookId(id) === targetId())) {
    if (!document.getElementById(targetId())) {
      searchInput.value = "";
      genreSelect.value = decadeSelect.value = typeSelect.value = "all";
      scheduleCatalogueRender();
    }
  }
  revealTarget();
};

window.addEventListener("hashchange", followCatalogueTarget);
document.addEventListener("DOMContentLoaded", followCatalogueTarget, { once: true });
renderCatalogue();
