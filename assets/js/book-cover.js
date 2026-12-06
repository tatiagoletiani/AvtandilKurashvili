(() => {
  "use strict";

  const { t } = window.SiteLocale;
  const author = t("ავთანდილ ყურაშვილი");
  const placeholderLabel = t("პირობითი გარეკანი");
  const styles = new Set(["forest", "burgundy", "cream"]);

  const documentedYear = (book) => {
    if (book.publicationYearDisputed) return null;
    const year = book.documentedEdition?.year ?? (book.verification === "verified" ? book.year : null);
    return Number.isInteger(year) && year > 0 && year <= 9999 ? year : null;
  };

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  };

  const create = (book, { onPreview, eager = false } = {}) => {
    const cover = makeElement("figure", "book-cover");
    cover.dataset.bookId = book.id;
    cover.dataset.coverStyle = styles.has(book.coverStyle) ? book.coverStyle : "forest";
    const frame = onPreview ? makeElement("button", "cover-preview control-preview") : cover;

    if (onPreview) {
      frame.type = "button";
      frame.setAttribute("aria-haspopup", "dialog");
      frame.addEventListener("click", () => onPreview(book, frame));
      cover.append(frame);
    }

    const showPlaceholder = () => {
      const year = documentedYear(book);
      const face = makeElement("span", "book-cover-face");
      face.append(
        makeElement("span", "book-cover-author", book.coverAuthor || author),
        " ",
        makeElement("span", "book-cover-title", book.title),
      );
      if (year) face.append(" ", makeElement("span", "book-cover-year", year));
      frame.replaceChildren(face);
      cover.append(makeElement("figcaption", "book-cover-caption", placeholderLabel));
      if (onPreview) {
        frame.removeAttribute("aria-label");
        frame.append(makeElement("span", "sr-only", ` — ${t("პირობითი ყდის გადიდება")}`));
      }
    };

    const source = window.ContentSecurity.imageUrl(book.cover);
    if (!source || /(?:^|\/)book-placeholder\.svg(?:[?#]|$)/i.test(source)) {
      showPlaceholder();
      return cover;
    }

    const image = makeElement("img", "book-cover-image");
    image.alt = `${book.title} — ${t("წიგნის ყდა")}`;
    image.loading = eager ? "eager" : "lazy";
    image.decoding = "async";
    image.addEventListener("error", showPlaceholder, { once: true });
    frame.append(image);
    if (onPreview) frame.setAttribute("aria-label", `${book.title} — ${t("ყდის გადიდება")}`);
    image.src = source;
    return cover;
  };

  window.BookCovers = { create, documentedYear };
})();
