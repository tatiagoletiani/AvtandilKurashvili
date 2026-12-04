const { escapeHtml, sourceUrl, verificationBadge } = window.ContentSecurity;
const awardsRoot = document.querySelector("#awards");
const awardsContent = window.SITE_CONTENT;
const awardSource = (award) => sourceUrl(award.citation?.url) || sourceUrl(award.sourceUrl);

if (awardsRoot) {
  const supportedAwards = awardsContent.awards.filter((award) =>
    award.verification !== "placeholder" && awardSource(award),
  );
  awardsRoot.hidden = supportedAwards.length === 0;
  if (!supportedAwards.length) {
    document.querySelector("#awards-availability").textContent =
      "ჯილდოების შესახებ გადამოწმებული ცნობები ჯერ არ გამოქვეყნებულა.";
  }
  awardsRoot.innerHTML = supportedAwards
    .map(
      (award, index) => `
        <article class="editorial-record award-record">
          <div class="award-kicker">
            <span class="editorial-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            <p class="meta"><span class="award-date">${escapeHtml(award.date)}</span> · <span class="award-category">${escapeHtml(award.category)}</span></p>
          </div>
          <h2>${escapeHtml(award.title)}</h2>
          ${award.verification === "verified" ? `<p><strong>${escapeHtml(award.institution)}</strong></p>` : ""}
          <p>${escapeHtml(award.citation?.note || award.description)}</p>
          ${award.verification === "verified" && award.achievement ? `<p class="meta">დაჯილდოების საფუძველი: ${escapeHtml(award.achievement)}</p>` : ""}
          <div class="record-source">
            ${verificationBadge(award.verification)}
            <a class="award-source" href="${escapeHtml(awardSource(award))}" target="_blank" rel="noopener noreferrer"><span>წყარო: ${escapeHtml(award.citation?.label || award.source)}</span> <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      `,
    )
    .join("");
}
