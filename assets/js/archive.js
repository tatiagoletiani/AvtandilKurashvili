const documentsRoot = document.querySelector("#documents");
const archiveContent = window.SITE_CONTENT;

if (documentsRoot) {
  documentsRoot.innerHTML = archiveContent.archiveDocuments
    .map(
      (documentRecord) => `
        <article class="document-row">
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
}
