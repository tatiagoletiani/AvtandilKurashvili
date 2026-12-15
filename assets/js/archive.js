const { t, count, record, lower, fieldLabel } = window.SiteLocale;
const { isPublicRecord, escapeHtml, pdfUrl, sourceUrl, editorialNotes } = window.ContentSecurity;
const documentsRoot = document.querySelector("#documents");
const archiveContent = window.SITE_CONTENT;
const archiveSearch = document.querySelector("#archive-search");
const archiveCategory = document.querySelector("#archive-category");
const archiveControls = document.querySelector("#archive-controls");
const archiveStatus = document.querySelector("#archive-status");
const archiveEmpty = document.querySelector("#archive-empty");

const archiveAvailability = document.querySelector("#archive-availability");
const publicDocuments = archiveContent.archiveDocuments.filter(isPublicRecord).map(record);
archiveControls.hidden = publicDocuments.length === 0;
archiveStatus.hidden = archiveControls.hidden;
archiveAvailability.hidden = !archiveControls.hidden;
if (archiveControls.hidden) {
  archiveAvailability.textContent = t("საარქივო ჩანაწერები ჯერ არ გამოქვეყნებულა.");
}

const archiveCategories = new Map(publicDocuments.filter((item) => item.category).map((item) => [item.category, fieldLabel(item, "category")]));
[...archiveCategory.options].forEach((option) => {
  if (option.value === "all") return;
  if (!archiveCategories.delete(option.value)) option.remove();
});
archiveCategories.forEach((label, category) => archiveCategory.add(new Option(label, category)));
const availablePdfs = new Set();
const localPdf = (record) => availablePdfs.has(pdfUrl(record.file));
const externalSource = (record) => sourceUrl(record.sourceUrl);

const renderArchiveAction = (record) => {
  if (localPdf(record)) return `
    <a class="button secondary" href="${escapeHtml(pdfUrl(record.file))}" target="_blank" rel="noopener noreferrer">${t("PDF-ის ნახვა ↗")}</a>
    <a class="button" href="${escapeHtml(pdfUrl(record.file))}" download>${t("ჩამოტვირთვა")}</a>`;
  const url = externalSource(record);
  if (url) return `
    <a class="archive-source-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span>${t("წყაროს ნახვა")}</span> <span aria-hidden="true">↗</span> <span class="sr-only">— ${escapeHtml(record.title)}</span></a>`;
  return "";
};

const renderDocuments = () => {
  if (!documentsRoot) return;
  const query = lower(archiveSearch?.value.trim());
  const category = archiveCategory?.value || "all";
  const documents = publicDocuments.filter((documentRecord) => {
    const searchable = lower(`${documentRecord.title ?? ""} ${documentRecord.description ?? ""} ${documentRecord.originalTitle ?? ""} ${documentRecord.originalDescription ?? ""}`);
    return (!query || searchable.includes(query)) &&
      (category === "all" || documentRecord.category === category);
  });
  archiveStatus.textContent = count(documents.length, "ნაპოვნია {count} დოკუმენტი", "document", "documents");
  archiveEmpty.hidden = publicDocuments.length === 0 || documents.length > 0;
  documentsRoot.innerHTML = documents
    .map(
      (documentRecord, index) => `
        <article class="editorial-record document-row">
          <span class="editorial-index document-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <div class="document-body">
            <p class="meta">${documentRecord.category ? `${escapeHtml(fieldLabel(documentRecord, "category"))} · ` : ""}<span class="document-date">${escapeHtml(documentRecord.date || t("თარიღი დასაზუსტებელია"))}</span></p>
            <h2>${escapeHtml(documentRecord.title)}</h2>
            ${documentRecord.description ? `<p>${escapeHtml(documentRecord.description)}</p>` : ""}
            <div class="record-source">
              <span>${t("წყარო:")} ${escapeHtml(documentRecord.source || t("წყარო დასაზუსტებელია"))}</span>
            </div>
            ${editorialNotes(documentRecord.verification)}
          </div>
          <div class="document-access">
            <p class="meta document-availability">${localPdf(documentRecord)
              ? `${t("PDF ხელმისაწვდომია")}${documentRecord.size ? ` · ${escapeHtml(documentRecord.size)}` : ""}`
              : externalSource(documentRecord) ? t("გარე საარქივო წყარო") : t("მასალა ჯერ ხელმისაწვდომი არ არის")}</p>
            ${localPdf(documentRecord) || externalSource(documentRecord)
              ? `<div class="actions">${renderArchiveAction(documentRecord)}</div>`
              : ""}
          </div>
        </article>
      `,
    )
    .join("");
};

const scheduleDocumentRender = () => {
  if (window.MotionSystem) window.MotionSystem.transitionContent(documentsRoot, renderDocuments);
  else renderDocuments();
};

archiveSearch?.addEventListener("input", scheduleDocumentRender);
archiveCategory?.addEventListener("change", scheduleDocumentRender);
archiveControls?.addEventListener("submit", (event) => event.preventDefault());
archiveControls?.addEventListener("reset", () => requestAnimationFrame(scheduleDocumentRender));
renderDocuments();

// Keep source links usable while checking any configured PDF files.
const configuredPdfs = new Set(publicDocuments.map(({ file }) => pdfUrl(file)).filter(Boolean));
if (configuredPdfs.size) {
  Promise.all([...configuredPdfs].map(async (file) => {
    const response = await fetch(file, { method: "HEAD", credentials: "omit", redirect: "error" }).catch(() => null);
    if (response?.ok && /^application\/pdf(?:\s*;|$)/i.test(response.headers.get("content-type") || "")) {
      availablePdfs.add(file);
    }
  })).then(() => {
    if (!availablePdfs.size) return;
    renderDocuments();
  });
}
