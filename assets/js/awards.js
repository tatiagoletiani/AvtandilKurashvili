const awardsRoot = document.querySelector("#awards");
const awardsContent = window.SITE_CONTENT;

if (awardsRoot) {
  const supportedAwards = awardsContent.awards.filter((award) =>
    award.verification !== "placeholder" && (award.sourceUrl || award.citation?.url),
  );
  awardsRoot.hidden = supportedAwards.length === 0;
  if (!supportedAwards.length) {
    document.querySelector("#awards-availability").textContent =
      "ჯილდოების შესახებ გადამოწმებული ცნობები ჯერ არ გამოქვეყნებულა.";
  }
  awardsRoot.innerHTML = supportedAwards
    .map(
      (award, index) => `
        <article class="editorial-record card award-record ${index === 0 ? "award-feature" : ""}">
          <p class="meta">${award.date} · ${award.category}</p>
          <h2>${award.title}</h2>
          ${award.verification === "verified" ? `<p><strong>${award.institution}</strong></p>` : ""}
          <p>${award.citation?.note || award.description}</p>
          ${award.verification === "verified" && award.achievement ? `<p class="meta">დაჯილდოების საფუძველი: ${award.achievement}</p>` : ""}
          <div class="record-source">
            <span class="verification-badge verification-${award.verification}">${awardsContent.verificationLabels[award.verification]}</span>
            <a class="button secondary control-source" href="${award.citation?.url || award.sourceUrl}" target="_blank" rel="noopener noreferrer">წყარო: ${award.citation?.label || award.source} ↗</a>
          </div>
        </article>
      `,
    )
    .join("");
}
