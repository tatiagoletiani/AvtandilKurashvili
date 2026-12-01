(() => {
  "use strict";

  const author = "ავთანდილ ყურაშვილი";
  const placeholderLabel = "პირობითი გარეკანი";
  const siteRoot = new URL("../../", document.currentScript.src);
  const styles = new Set(["forest", "burgundy", "cream"]);

  const documentedYear = (book) => book.documentedEdition?.year ??
    (book.verification === "verified" ? book.year : null);

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  };

  const create = (book, { onPreview, eager = false } = {}) => {
    const cover = makeElement("figure", "book-cover");
    cover.dataset.coverStyle = styles.has(book.coverStyle) ? book.coverStyle : "forest";
    const frame = onPreview ? makeElement("button", "cover-preview control-preview") : cover;

    if (onPreview) {
      frame.type = "button";
      frame.addEventListener("click", () => onPreview(book));
      cover.append(frame);
    }

    const showPlaceholder = () => {
      const year = documentedYear(book);
      const face = makeElement("span", "book-cover-face");
      face.append(
        makeElement("span", "book-cover-author", author),
        makeElement("span", "book-cover-title", book.title),
      );
      if (year) face.append(makeElement("span", "book-cover-year", year));
      frame.replaceChildren(face);
      cover.append(makeElement("figcaption", "book-cover-caption", placeholderLabel));
      if (onPreview) {
        face.setAttribute("aria-hidden", "true");
        frame.setAttribute("aria-label", `${book.title} — ${placeholderLabel}, გადიდება`);
      }
    };

    const source = book.cover?.trim();
    if (!source || /(?:^|\/)book-placeholder\.svg(?:[?#]|$)/i.test(source)) {
      showPlaceholder();
      return cover;
    }

    const image = makeElement("img", "book-cover-image");
    image.alt = `${book.title} — წიგნის ყდა`;
    image.loading = eager ? "eager" : "lazy";
    image.decoding = "async";
    image.addEventListener("error", showPlaceholder, { once: true });
    frame.append(image);
    if (onPreview) frame.setAttribute("aria-label", `${book.title} — ყდის გადიდება`);
    // Older cover paths are relative to pages/. New ones can start at the site root.
    const base = source.startsWith("../") ? new URL("pages/", siteRoot) : siteRoot;
    image.src = new URL(source, base).href;
    return cover;
  };

  window.BookCovers = { create, documentedYear };
})();
