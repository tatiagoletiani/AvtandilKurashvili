const { t, record } = window.SiteLocale;
const { isPublicRecord, escapeHtml, sourceUrl, editorialNotes } = window.ContentSecurity;
const awardsRoot = document.querySelector("#awards");
const awardsContent = window.SITE_CONTENT;
const awardSource = (award) => sourceUrl(award.citation?.url) || sourceUrl(award.sourceUrl);

if (awardsRoot) {
  const supportedAwards = awardsContent.awards.map(record).filter((award) =>
    isPublicRecord(award) && awardSource(award),
  );
  awardsRoot.hidden = supportedAwards.length === 0;
  if (!supportedAwards.length) {
    const availability = document.querySelector("#awards-availability");
    availability.textContent = t("ჯილდოების შესახებ გადამოწმებული ცნობები ჯერ არ გამოქვეყნებულა.");
    availability.hidden = false;
  }
  awardsRoot.innerHTML = supportedAwards
    .map(
      (award, index) => `
        <article class="editorial-record award-record" data-verification="${escapeHtml(award.verification)}">
          <div class="award-kicker">
            <span class="editorial-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            <p class="meta"><span class="award-date">${escapeHtml(award.date || t("წელი დასაზუსტებელია"))}</span>${award.category ? ` · <span class="award-category">${escapeHtml(t(award.category))}</span>` : ""}</p>
          </div>
          <h2>${escapeHtml(award.title)}</h2>
          ${award.verification === "verified" && award.institution ? `<p><strong>${escapeHtml(award.institution)}</strong></p>` : ""}
          ${award.citation?.note || award.description ? `<p>${escapeHtml(award.citation?.note || award.description)}</p>` : ""}
          ${award.verification === "verified" && award.achievement ? `<p class="meta">${t("დაჯილდოების საფუძველი:")} ${escapeHtml(award.achievement)}</p>` : ""}
          <div class="record-source">
            <a class="award-source" href="${escapeHtml(awardSource(award))}" target="_blank" rel="noopener noreferrer"><span>${award.citation?.label || award.source ? `${t("წყარო:")} ${escapeHtml(award.citation?.label || award.source)}` : t("წყაროს ნახვა")}</span> <span aria-hidden="true">↗</span></a>
          </div>
          ${award.citation?.note ? "" : editorialNotes(award.verification)}
        </article>
      `,
    )
    .join("");
}
