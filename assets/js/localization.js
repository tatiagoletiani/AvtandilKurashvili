(() => {
  "use strict";

  const language = document.documentElement.lang === "en" ? "en" : "ka";
  const english = window.ENGLISH_COPY || {};
  const t = (text) => language === "en" && Object.hasOwn(english, text) ? english[text] : text;
  const count = (amount, phrase, singular, plural) => language === "en"
    ? `${amount} ${amount === 1 ? singular : plural} found`
    : phrase.replace("{count}", amount);

  const months = "იანვარი თებერვალი მარტი აპრილი მაისი ივნისი ივლისი აგვისტო სექტემბერი ოქტომბერი ნოემბერი დეკემბერი".split(" ");
  const date = (text) => {
    const match = /^(\d{4}) წლის (\d{1,2}) (\S+)$/.exec(text);
    const month = match ? months.indexOf(match[3]) : -1;
    return month < 0 ? t(text) : new Intl.DateTimeFormat("en-GB", {
      dateStyle: "long", timeZone: "UTC",
    }).format(Date.UTC(Number(match[1]), month, Number(match[2])));
  };

  const fields = ["title", "description", "categoryLabel", "source", "publication", "publisher",
    "translations", "recognition", "institution", "achievement", "rightsNote", "sourceNote", "alt", "size"];
  const record = (item) => {
    if (language === "ka") return item;
    const overrides = item.en || {};
    const translated = { ...item, originalTitle: item.title, originalDescription: item.description };
    for (const field of fields) {
      if (typeof item[field] !== "string" && typeof overrides[field] !== "string") continue;
      // The catalogue's editorial note explains these English renderings site-wide.
      const text = (overrides[field] ?? t(item[field])).replaceAll(" (provisional translation)", "");
      translated[field] = text === item[field] && /[ა-ჰ]/.test(text)
        ? `${text} (Georgian; English translation pending)` : text;
    }
    if (item.date || overrides.date) translated.date = overrides.date ?? date(item.date);
    if (item.citation) translated.citation = {
      ...item.citation, label: overrides.citationLabel ?? t(item.citation.label),
      note: overrides.citationNote ?? t(item.citation.note),
    };
    if (item.documentedEdition) translated.documentedEdition = {
      ...item.documentedEdition, label: overrides.editionLabel ?? t(item.documentedEdition.label),
      publisher: overrides.editionPublisher ?? t(item.documentedEdition.publisher),
    };
    // A translated description or title does not grant permission to translate the work.
    return translated;
  };
  const lower = (value) => String(value ?? "").toLocaleLowerCase(language);
  const fieldLabel = (item, field) => {
    const value = item[field];
    if (language === "ka") return value;
    return item.en?.[field] ?? t(value);
  };
  const titleNote = (book) => language === "en" && book.title !== book.originalTitle &&
    !book.title.endsWith("translation pending)") ? "Provisional translation" : "";

  window.SiteLocale = Object.freeze({ language, t, count, record, lower, fieldLabel, titleNote });
})();
