const { t, record } = window.SiteLocale;
const { isPublicRecord, escapeHtml, sourceUrl, verificationBadge } = window.ContentSecurity;
const poemList = document.querySelector("#poem-list");
const reader = document.querySelector("#poetry-reader");
const readerTitle = document.querySelector("#poetry-reader-title");
const readerText = document.querySelector("#poetry-reader-text");
const readerSource = document.querySelector("#poetry-reader-source");
const readerPosition = document.querySelector("#reader-position");
const poetryContent = window.SITE_CONTENT;
const publishedPoems = poetryContent.poems.map(record).filter((poem) =>
  isPublicRecord(poem) && poem.verification === "verified" && poem.publicationPermission === "granted" &&
    typeof poem.text === "string" && poem.text.trim(),
);
poemList.hidden = publishedPoems.length === 0;
document.querySelector("#poems-availability").hidden = publishedPoems.length > 0;
document.querySelector("#reader-previous").disabled = publishedPoems.length < 2;
document.querySelector("#reader-next").disabled = publishedPoems.length < 2;
let readerIndex = 0;

poemList.innerHTML = publishedPoems
  .map(
    (poem, index) => `
      <article class="editorial-record poem-record reveal">
        <p class="editorial-index section-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</p>
        <div>
          ${poem.date || poem.publication ? `<p class="meta">${[poem.date, poem.publication].filter(Boolean).map(escapeHtml).join(" · ")}</p>` : ""}
          <h2>${escapeHtml(poem.title)}</h2>
          ${poem.description ? `<p>${escapeHtml(poem.description)}</p>` : ""}
          ${verificationBadge(poem.verification)}
        </div>
        <button class="record-action poem-open control-button" type="button" aria-haspopup="dialog" data-poem-index="${index}">${t("წაკითხვა →")}</button>
      </article>
    `,
  )
  .join("");

const renderReader = () => {
  const poem = publishedPoems[readerIndex];
  const url = sourceUrl(poem.sourceUrl);
  const source = url
    ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(poem.source || t("წყაროს ნახვა"))} ↗</a>`
    : escapeHtml(poem.source || t("დასაზუსტებელია"));
  readerTitle.textContent = poem.title;
  readerText.lang = poem.textLanguage || "ka";
  readerText.textContent = poem.text;
  readerSource.innerHTML = `${verificationBadge(poem.verification)} <span>${poem.publication ? `${escapeHtml(poem.publication)} · ` : ""}${t("წყარო:")} ${source}</span>`;
  readerPosition.textContent = `${readerIndex + 1} / ${publishedPoems.length}`;
};

const moveReader = (direction) => {
  if (publishedPoems.length < 2) return;
  readerIndex = (readerIndex + direction + publishedPoems.length) % publishedPoems.length;
  renderReader();
  window.MotionSystem?.animateContent(readerTitle, readerText, readerSource);
};

poemList.querySelectorAll(".poem-open").forEach((button) => {
  button.addEventListener("click", () => {
    readerIndex = Number(button.dataset.poemIndex);
    renderReader();
    if (window.MotionSystem) window.MotionSystem.openDialog(reader, button);
    else reader.showModal();
  });
});

const closeReader = () => {
  if (window.MotionSystem) window.MotionSystem.closeDialog(reader);
  else reader.close();
};

reader.querySelector(".dialog-close").addEventListener("click", closeReader);
document.querySelector("#reader-previous").addEventListener("click", () => moveReader(-1));
document.querySelector("#reader-next").addEventListener("click", () => moveReader(1));
reader.addEventListener("keydown", (event) => {
  if (publishedPoems.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  moveReader(event.key === "ArrowLeft" ? -1 : 1);
});
reader.addEventListener("click", (event) => {
  if (event.target === reader) closeReader();
});
reader.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeReader();
});

window.Literary.renderPoetry(document.querySelector("#poetry-index-records"),
  document.querySelector("#poetry-category"), document.querySelector("#poetry-index-status"));
