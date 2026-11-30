const awardsRoot = document.querySelector("#awards");
const awardsContent = window.SITE_CONTENT;

if (awardsRoot) {
  awardsRoot.innerHTML = awardsContent.awards
    .map(
      (award, index) => `
        <article class="editorial-record card award-record ${index === 0 ? "award-feature" : ""}">
          <p class="meta">${award.date} · ${award.category}</p>
          <h2>${award.title}</h2>
          <p><strong>${award.institution}</strong></p>
          <p>${award.description}</p>
          <p class="meta">დაკავშირებული ღვაწლი: ${award.achievement}</p>
          <div class="record-source">
            <span class="verification-badge verification-${award.verification}">${awardsContent.verificationLabels[award.verification]}</span>
            <span>წყარო: ${award.source}</span>
          </div>
        </article>
      `,
    )
    .join("");
}
