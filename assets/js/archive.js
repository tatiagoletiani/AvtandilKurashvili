const { isPublicRecord, escapeHtml, pdfUrl, sourceUrl, verificationBadge } = window.ContentSecurity;
const documentsRoot = document.querySelector("#documents");
const archiveContent = window.SITE_CONTENT;
const archiveSearch = document.querySelector("#archive-search");
const archiveCategory = document.querySelector("#archive-category");
const archiveControls = document.querySelector("#archive-controls");
const archiveStatus = document.querySelector("#archive-status");
const archiveEmpty = document.querySelector("#archive-empty");

const archiveAvailability = document.querySelector("#archive-availability");
const publicDocuments = archiveContent.archiveDocuments.filter(isPublicRecord);
archiveControls.hidden = publicDocuments.length === 0;
archiveStatus.hidden = archiveControls.hidden;
if (archiveControls.hidden) {
  archiveAvailability.textContent = "საარქივო ჩანაწერები ჯერ არ გამოქვეყნებულა.";
}

const archiveCategories = new Set(publicDocuments.map((record) => record.category).filter(Boolean));
[...archiveCategory.options].forEach((option) => {
  if (option.value === "all") return;
  if (!archiveCategories.delete(option.value)) option.remove();
});
archiveCategories.forEach((category) => archiveCategory.add(new Option(category, category)));
const availablePdfs = new Set();
const localPdf = (record) => availablePdfs.has(pdfUrl(record.file));
const externalSource = (record) => sourceUrl(record.sourceUrl);

const renderArchiveAction = (record) => {
  if (localPdf(record)) return `
    <a class="button secondary" href="${escapeHtml(pdfUrl(record.file))}" target="_blank" rel="noopener noreferrer">PDF-ის ნახვა ↗</a>
    <a class="button" href="${escapeHtml(pdfUrl(record.file))}" download>ჩამოტვირთვა</a>`;
  const url = externalSource(record);
  if (url) return `
    <a class="archive-source-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span>წყაროს ნახვა</span> <span aria-hidden="true">↗</span> <span class="sr-only">— ${escapeHtml(record.title)}</span></a>`;
  return "";
};

const renderDocuments = () => {
  if (!documentsRoot) return;
  const query = archiveSearch?.value.trim().toLocaleLowerCase("ka") || "";
  const category = archiveCategory?.value || "all";
  const documents = publicDocuments.filter((documentRecord) => {
    const searchable = `${documentRecord.title ?? ""} ${documentRecord.description ?? ""}`.toLocaleLowerCase("ka");
    return (!query || searchable.includes(query)) &&
      (category === "all" || documentRecord.category === category);
  });
  archiveStatus.textContent = `ნაპოვნია ${documents.length} დოკუმენტი`;
  archiveEmpty.hidden = publicDocuments.length === 0 || documents.length > 0;
  documentsRoot.innerHTML = documents
    .map(
      (documentRecord, index) => `
        <article class="editorial-record document-row">
          <span class="editorial-index document-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <div class="document-body">
            <p class="meta">${documentRecord.category ? `${escapeHtml(documentRecord.category)} · ` : ""}<span class="document-date">${escapeHtml(documentRecord.date || "თარიღი დასაზუსტებელია")}</span></p>
            <h2>${escapeHtml(documentRecord.title)}</h2>
            ${documentRecord.description ? `<p>${escapeHtml(documentRecord.description)}</p>` : ""}
            <div class="record-source">
              ${verificationBadge(documentRecord.verification)}
              <span>წყარო: ${escapeHtml(documentRecord.source || "წყარო დასაზუსტებელია")}</span>
            </div>
          </div>
          <div class="document-access">
            <p class="meta document-availability">${localPdf(documentRecord)
              ? `PDF ხელმისაწვდომია${documentRecord.size ? ` · ${escapeHtml(documentRecord.size)}` : ""}`
              : externalSource(documentRecord) ? "გარე საარქივო წყარო" : "მასალა ჯერ ხელმისაწვდომი არ არის"}</p>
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
    archiveAvailability.hidden = true;
    renderDocuments();
  });
}
