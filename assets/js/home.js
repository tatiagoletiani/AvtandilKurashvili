const homeContent = window.SITE_CONTENT;
const verificationLabel = (status) =>
  homeContent.verificationLabels[status] || homeContent.verificationLabels.placeholder;

const verificationBadge = (status) =>
  `<span class="verification-badge verification-${status}">${verificationLabel(status)}</span>`;

const slider = document.querySelector("#quotation-slider");
const quotationContent = document.querySelector("#quotation-content");
const quotationPosition = document.querySelector("#quotation-position");
const previousQuote = document.querySelector("#quote-previous");
const nextQuote = document.querySelector("#quote-next");
let quotationIndex = 0;

const renderQuotation = () => {
  if (!quotationContent || !homeContent.quotations.length) return;
  const quotation = homeContent.quotations[quotationIndex];
  quotationContent.classList.remove("is-changing");
  quotationContent.innerHTML = `
    <blockquote class="quote">${quotation.description}</blockquote>
    <div class="quotation-source">
      ${verificationBadge(quotation.verification)}
      <span>${quotation.source}</span>
    </div>
  `;
  quotationPosition.textContent = `${String(quotationIndex + 1).padStart(2, "0")} / ${String(homeContent.quotations.length).padStart(2, "0")}`;
  requestAnimationFrame(() => quotationContent.classList.add("is-changing"));
};

const moveQuotation = (direction) => {
  quotationIndex =
    (quotationIndex + direction + homeContent.quotations.length) % homeContent.quotations.length;
  renderQuotation();
};

previousQuote?.addEventListener("click", () => moveQuotation(-1));
nextQuote?.addEventListener("click", () => moveQuotation(1));
slider?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveQuotation(-1);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveQuotation(1);
  }
});
renderQuotation();

const statisticsRoot = document.querySelector("#archive-statistics");
if (statisticsRoot) {
  statisticsRoot.innerHTML = homeContent.statistics
    .map(
      (statistic) => `
        <article class="statistic-item reveal">
          <strong data-statistic-value="${statistic.value}" data-statistic-suffix="${statistic.suffix}">0</strong>
          <h3>${statistic.title}</h3>
          <p>${statistic.description}</p>
          ${verificationBadge(statistic.verification)}
        </article>
      `,
    )
    .join("");

  const counters = statisticsRoot.querySelectorAll("[data-statistic-value]");
  const completeCounter = (counter) => {
    counter.textContent = `${counter.dataset.statisticValue}${counter.dataset.statisticSuffix}`;
  };

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.statisticValue);
    const started = performance.now();
    const duration = 650;
    const tick = (time) => {
      const progress = Math.min((time - started) / duration, 1);
      counter.textContent = `${Math.round(target * progress)}${counter.dataset.statisticSuffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(() => {
    if (window.MotionSystem?.reducedMotion) counters.forEach(completeCounter);
    else if (window.MotionSystem) window.MotionSystem.observeOnce(counters, animateCounter);
    else counters.forEach(completeCounter);
  });
}

const homeTimeline = document.querySelector("#home-timeline-preview");
if (homeTimeline) {
  const selectedMoments = homeContent.biography.filter((entry) => entry.year).slice(0, 5);
  homeTimeline.innerHTML = selectedMoments
    .map(
      (entry, index) => `
        <article class="editorial-record home-timeline-item reveal" data-reveal-delay="${Math.min(index * 80, 240)}">
          <time datetime="${entry.year}">${entry.date}</time>
          <div>
            <p class="meta">${entry.categoryLabel}</p>
            <h3>${entry.title}</h3>
            <span class="verification-badge verification-${entry.verification}">${verificationLabel(entry.verification)}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

const homeMedia = document.querySelector("#home-media-preview");
if (homeMedia) {
  const previewIds = [
    "ceremonial-evening-2013",
    "kurashvili-tavadze-2023",
    "kutaisi-public-library-2023",
  ];
  const selectedMedia = previewIds
    .map((id) => homeContent.media.find((item) => item.id === id))
    .filter(Boolean);
  homeMedia.innerHTML = selectedMedia
    .map(
      (item, index) => `
        <figure class="editorial-record home-media-item home-media-item-${item.category} reveal" data-reveal-delay="${index * 80}">
          <div class="home-media-frame">
            <img
              src="${item.image.replace("../", "")}"
              alt="${item.alt}"
              width="640"
              height="480"
              ${index === 0 ? "" : 'loading="lazy"'}
            >
          </div>
          <figcaption>
            <p class="meta">${item.categoryLabel} · ${item.date}</p>
            <strong>${item.title}</strong>
            <span class="notice">გამოსახულება დაცულია საავტორო უფლებებით — იხილეთ პირველწყარო.</span>
            <a class="text-action" href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">პირველწყაროს ნახვა ↗</a>
          </figcaption>
        </figure>
      `,
    )
    .join("");
}

const poemPreview = document.querySelector("#home-poem-preview");
const poemDialog = document.querySelector("#poem-dialog");
const poemDialogTitle = document.querySelector("#poem-dialog-title");
const poemDialogText = document.querySelector("#poem-dialog-text");
const poemDialogSource = document.querySelector("#poem-dialog-source");
const poemPosition = document.querySelector("#poem-position");
let poemIndex = 0;

const renderPoemPreview = () => {
  if (!poemPreview || !homeContent.poems.length) return;
  const poem = homeContent.poems[0];
  poemPreview.innerHTML = `
    ${verificationBadge(poem.verification)}
    <h3>${poem.title}</h3>
    <p>${poem.description}</p>
    <button class="text-action" id="open-home-poem" type="button">კითხვის პანელის გახსნა →</button>
    <a class="text-action" href="pages/poems.html">ყველა ამონარიდი</a>
  `;
  document.querySelector("#open-home-poem")?.addEventListener("click", () => openPoem(0));
};

const renderPoemDialog = () => {
  const poem = homeContent.poems[poemIndex];
  poemDialogTitle.textContent = poem.title;
  poemDialogText.textContent = poem.description;
  poemDialogSource.innerHTML = `${verificationBadge(poem.verification)} <span>${poem.publication} · ${poem.source}</span>`;
  poemPosition.textContent = `${poemIndex + 1} / ${homeContent.poems.length}`;
};

const openPoem = (index) => {
  if (!poemDialog) return;
  poemIndex = index;
  renderPoemDialog();
  if (window.MotionSystem) window.MotionSystem.openDialog(poemDialog);
  else poemDialog.showModal();
};

const movePoem = (direction) => {
  poemIndex = (poemIndex + direction + homeContent.poems.length) % homeContent.poems.length;
  renderPoemDialog();
  window.MotionSystem?.animateContent(
    poemDialog?.querySelector("h2"),
    poemDialog?.querySelector(".poem-text"),
    poemDialog?.querySelector(".reading-source"),
  );
};

const closeHomePoem = () => {
  if (window.MotionSystem) window.MotionSystem.closeDialog(poemDialog);
  else poemDialog?.close();
};

poemDialog?.querySelector(".dialog-close")?.addEventListener("click", closeHomePoem);
document.querySelector("#poem-previous")?.addEventListener("click", () => movePoem(-1));
document.querySelector("#poem-next")?.addEventListener("click", () => movePoem(1));
poemDialog?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") movePoem(-1);
  if (event.key === "ArrowRight") movePoem(1);
});
poemDialog?.addEventListener("click", (event) => {
  if (event.target === poemDialog) closeHomePoem();
});
poemDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeHomePoem();
});

renderPoemPreview();
