const documentsRoot = document.querySelector("#documents");
const archiveContent = window.SITE_CONTENT;
const archiveSearch = document.querySelector("#archive-search");
const archiveCategory = document.querySelector("#archive-category");
const archiveControls = document.querySelector("#archive-controls");
const archiveStatus = document.querySelector("#archive-status");
const archiveEmpty = document.querySelector("#archive-empty");

const renderDocuments = () => {
  if (!documentsRoot) return;
  const query = archiveSearch?.value.trim().toLocaleLowerCase("ka") || "";
  const category = archiveCategory?.value || "all";
  const documents = archiveContent.archiveDocuments.filter((documentRecord) => {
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
          <div class="meta">PDF · ${documentRecord.size}</div>
          <div class="actions">
            ${
              documentRecord.file
                ? `<a class="button secondary" href="${documentRecord.file}" target="_blank" rel="noopener noreferrer">ნახვა</a><a class="button" href="${documentRecord.file}" download>ჩამოტვირთვა</a>`
                : `<span class="button is-disabled" aria-disabled="true">ფაილი დასამატებელია</span>`
            }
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
archiveControls?.addEventListener("reset", () => requestAnimationFrame(scheduleDocumentRender));
renderDocuments();
