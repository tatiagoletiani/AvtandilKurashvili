const documentsRoot = document.querySelector("#documents");
const archiveContent = window.SITE_CONTENT;
const archiveSearch = document.querySelector("#archive-search");
const archiveCategory = document.querySelector("#archive-category");
const archiveControls = document.querySelector("#archive-controls");
const archiveStatus = document.querySelector("#archive-status");
const archiveEmpty = document.querySelector("#archive-empty");

const archiveAvailability = document.querySelector("#archive-availability");
const publicDocuments = archiveContent.archiveDocuments.filter((record) => record.verification !== "placeholder");

[...archiveCategory.options].forEach((option) => {
  if (option.value !== "all" && !publicDocuments.some((record) => record.category === option.value)) option.remove();
});
const localPdf = (record) => /^\.\.\/assets\/documents\/(?:[\w-]+\/)*[\w-]+\.pdf$/i.test(record.file || "");
const externalSource = (record) => /^https?:\/\//i.test(record.sourceUrl || "");

const renderArchiveAction = (record) => {
  if (localPdf(record)) return `
    <a class="button secondary" href="${record.file}" target="_blank" rel="noopener noreferrer">PDF-ის ნახვა ↗</a>
    <a class="button" href="${record.file}" download>ჩამოტვირთვა</a>`;
  if (externalSource(record)) return `
    <a class="text-action control-button control-source" href="${record.sourceUrl}" target="_blank" rel="noopener noreferrer">წყაროს ნახვა ↗</a>`;
  return "";
};

archiveAvailability.hidden = publicDocuments.some(localPdf);

const renderDocuments = () => {
  if (!documentsRoot) return;
  const query = archiveSearch?.value.trim().toLocaleLowerCase("ka") || "";
  const category = archiveCategory?.value || "all";
  const documents = publicDocuments.filter((documentRecord) => {
    const searchable = `${documentRecord.title} ${documentRecord.description}`.toLocaleLowerCase("ka");
    return (!query || searchable.includes(query)) &&
      (category === "all" || documentRecord.category === category);
  });
  archiveStatus.textContent = `ნაპოვნია ${documents.length} დოკუმენტი`;
  archiveEmpty.hidden = documents.length > 0;
  documentsRoot.innerHTML = documents
    .map(
      (documentRecord, index) => `
        <article class="editorial-record document-row">
          <span class="editorial-index document-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <div>
            <p class="meta">${documentRecord.category} · ${documentRecord.date}</p>
            <h2>${documentRecord.title}</h2>
            <p>${documentRecord.description}</p>
            <div class="record-source">
              <span class="verification-badge verification-${documentRecord.verification}">${archiveContent.verificationLabels[documentRecord.verification]}</span>
              <span>წყარო: ${documentRecord.source}</span>
            </div>
          </div>
          <div class="meta">${localPdf(documentRecord)
            ? `PDF ხელმისაწვდომია${documentRecord.size ? ` · ${documentRecord.size}` : ""}`
            : externalSource(documentRecord) ? "გარე საარქივო წყარო" : "მასალა მიუწვდომელია"}</div>
          ${localPdf(documentRecord) || externalSource(documentRecord)
            ? `<div class="actions">${renderArchiveAction(documentRecord)}</div>`
            : ""}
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
archiveControls?.addEventListener("reset", () => requestAnimationFrame(scheduleDocumentRender));
renderDocuments();
