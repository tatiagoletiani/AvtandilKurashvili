const mediaRoot = document.querySelector("#media-gallery");
const mediaStatus = document.querySelector("#media-status");
const mediaFilters = [...document.querySelectorAll("[data-media-filter]")];
const mediaContent = window.SITE_CONTENT;
const lightbox = document.querySelector("#media-lightbox");
const lightboxImage = document.querySelector("#media-lightbox-image");
const lightboxTitle = document.querySelector("#media-lightbox-title");
const lightboxDescription = document.querySelector("#media-lightbox-description");
const lightboxSource = document.querySelector("#media-lightbox-source");
const mediaPosition = document.querySelector("#media-position");
const previousMedia = document.querySelector("#media-previous");
const nextMedia = document.querySelector("#media-next");
const hasLocalPhoto = (item) =>
  item.type === "image" && item.image && item.rights !== "external-copyright" &&
  !/placeholder\.svg(?:[?#]|$)/.test(item.image);
let visiblePhotos = [];
let mediaIndex = 0;
let mediaTrigger = null;

const renderMediaSource = (item) => `
    <div class="record-source">
      <span class="verification-badge verification-${item.verification}">${mediaContent.verificationLabels[item.verification]}</span>
      <span><strong>წყარო:</strong> ${item.source}</span>
    </div>
    ${hasLocalPhoto(item) && item.rights === "needs-review"
      ? '<p class="notice">ფოტოს გამოქვეყნების ნებართვა დასადასტურებელია.</p>'
      : ""}
  `;

const renderMediaAction = (item) => item.sourceUrl
  ? `<a class="text-action control-button control-source" href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">წყაროს ნახვა ↗</a>`
  : "";

const renderLightbox = () => {
  const item = visiblePhotos[mediaIndex];
  lightboxImage.src = item.image;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxDescription.textContent = item.description;
  lightboxSource.innerHTML = renderMediaSource(item) + renderMediaAction(item);
  mediaPosition.textContent = `${mediaIndex + 1} / ${visiblePhotos.length}`;
  previousMedia.disabled = visiblePhotos.length < 2;
  nextMedia.disabled = visiblePhotos.length < 2;
};

const openLightbox = (index, trigger) => {
  mediaIndex = index;
  mediaTrigger = trigger;
  renderLightbox();
  if (window.MotionSystem) window.MotionSystem.openDialog(lightbox);
  else lightbox.showModal();
};

const moveMedia = (direction) => {
  if (visiblePhotos.length < 2) return;
  mediaIndex = (mediaIndex + direction + visiblePhotos.length) % visiblePhotos.length;
  renderLightbox();
  window.MotionSystem?.animateContent(lightboxImage, lightbox.querySelector(".media-lightbox-caption"));
};

const closeLightbox = () => {
  if (window.MotionSystem) window.MotionSystem.closeDialog(lightbox);
  else lightbox?.close();
};

const renderMedia = (category = "all") => {
  const items = mediaContent.media.filter((item) => category === "all" || item.category === category);
  visiblePhotos = items.filter(hasLocalPhoto);
  mediaStatus.textContent = `ნაპოვნია ${items.length} ჩანაწერი`;
  if (!items.length) {
    mediaRoot.innerHTML =
      '<div class="empty-state"><h2>მასალა ვერ მოიძებნა</h2><p>აირჩიეთ სხვა კატეგორია.</p></div>';
    return;
  }
  mediaRoot.innerHTML = items
    .map((item, index) => hasLocalPhoto(item) ? `
        <figure class="editorial-record media-card media-card-${item.category}">
          <button class="media-open control-preview" type="button" data-media-index="${visiblePhotos.indexOf(item)}" aria-label="${item.title} — გადიდება">
            <img src="${item.thumbnail || item.image}" alt="${item.alt}" width="720" height="540" loading="lazy">
          </button>
          <figcaption class="catalogue-record-main">
            <p class="meta">ადგილობრივი ფოტო · ${item.categoryLabel} · ${item.date}</p>
            <h2>${item.title}</h2>
            <p class="record-description">${item.description}</p>
            ${renderMediaSource(item)}
          </figcaption>
        </figure>
      ` : `
        <article class="editorial-record media-record">
          <p class="editorial-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</p>
          <div>
            <p class="meta">გარე ფოტოარქივი · ${item.categoryLabel} · ${item.date}</p>
            <h2>${item.title}</h2>
            <p class="record-description">${item.description}</p>
            ${renderMediaSource(item)}
          </div>
          <div>${renderMediaAction(item)}</div>
        </article>
      `)
    .join("");

  mediaRoot.querySelectorAll(".media-open").forEach((button) => {
    button.addEventListener("click", () => openLightbox(Number(button.dataset.mediaIndex), button));
  });
};

const scheduleMediaRender = (category) => {
  const update = () => renderMedia(category);
  if (window.MotionSystem) window.MotionSystem.transitionContent(mediaRoot, update);
  else update();
};

mediaFilters.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => {
    mediaFilters.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    scheduleMediaRender(button.dataset.mediaFilter);
  });
});

lightbox?.querySelector(".dialog-close")?.addEventListener("click", closeLightbox);
previousMedia?.addEventListener("click", () => moveMedia(-1));
nextMedia?.addEventListener("click", () => moveMedia(1));
lightbox?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveMedia(-1);
  if (event.key === "ArrowRight") moveMedia(1);
});
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeLightbox();
});
lightbox?.addEventListener("close", () => {
  mediaTrigger?.focus();
});

renderMedia();
