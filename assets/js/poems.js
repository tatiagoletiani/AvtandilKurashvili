const poemList = document.querySelector("#poem-list");
const reader = document.querySelector("#poetry-reader");
const readerTitle = document.querySelector("#poetry-reader-title");
const readerText = document.querySelector("#poetry-reader-text");
const readerSource = document.querySelector("#poetry-reader-source");
const readerPosition = document.querySelector("#reader-position");
const poetryContent = window.SITE_CONTENT;
const publishedPoems = poetryContent.poems.filter((poem) =>
  poem.verification === "verified" && poem.publicationPermission === "granted" && poem.text?.trim(),
);
poemList.hidden = publishedPoems.length === 0;
document.querySelector("#poems-availability").hidden = publishedPoems.length > 0;
document.querySelector("#reader-previous").disabled = publishedPoems.length < 2;
document.querySelector("#reader-next").disabled = publishedPoems.length < 2;
let readerIndex = 0;
let readerTrigger = null;

poemList.innerHTML = publishedPoems
  .map(
    (poem, index) => `
      <article class="editorial-record poem-record reveal">
        <p class="editorial-index section-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</p>
        <div>
          <p class="meta">${poem.date} · ${poem.publication}</p>
          <h2>${poem.title}</h2>
          ${poem.description ? `<p>${poem.description}</p>` : ""}
          <span class="verification-badge verification-${poem.verification}">${poetryContent.verificationLabels[poem.verification]}</span>
        </div>
        <button class="text-action poem-open control-button" type="button" data-poem-index="${index}">წაკითხვა →</button>
      </article>
    `,
  )
  .join("");

const renderReader = () => {
  const poem = publishedPoems[readerIndex];
  readerTitle.textContent = poem.title;
  readerText.textContent = poem.text;
  readerSource.innerHTML = `<span class="verification-badge verification-${poem.verification}">${poetryContent.verificationLabels[poem.verification]}</span> ${poem.publication} · წყარო: ${poem.source}`;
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
    readerTrigger = button;
    renderReader();
    if (window.MotionSystem) window.MotionSystem.openDialog(reader);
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
  if (event.key === "ArrowLeft") moveReader(-1);
  if (event.key === "ArrowRight") moveReader(1);
});
reader.addEventListener("click", (event) => {
  if (event.target === reader) closeReader();
});
reader.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeReader();
});
reader.addEventListener("close", () => readerTrigger?.focus());
