const { escapeHtml, imageSrcset, imageUrl, sourceUrl, verificationBadge } = window.ContentSecurity;
const mediaRoot = document.querySelector("#media-gallery");
const mediaStatus = document.querySelector("#media-status");
const mediaFilters = [...document.querySelectorAll("[data-media-filter]")];
const mediaContent = window.SITE_CONTENT;
const lightbox = document.querySelector("#media-lightbox");
const lightboxImage = document.createElement("img");
lightboxImage.id = "media-lightbox-image";
const lightboxCaption = lightbox.querySelector(".media-lightbox-caption");
const lightboxTitle = document.querySelector("#media-lightbox-title");
const lightboxDescription = document.querySelector("#media-lightbox-description");
const lightboxSource = document.querySelector("#media-lightbox-source");
const mediaPosition = document.querySelector("#media-position");
const previousMedia = document.querySelector("#media-previous");
const nextMedia = document.querySelector("#media-next");
const hasLocalPhoto = (item) =>
  item.type === "image" && item.rights !== "external-copyright" && imageUrl(item.image) &&
  !/placeholder\.svg(?:[?#]|$)/.test(item.image);
let visiblePhotos = [];
let mediaIndex = 0;

const renderMediaSource = (item) => `
    <div class="record-source">
      ${verificationBadge(item.verification)}
      <span><strong>წყარო:</strong> ${escapeHtml(item.source)}</span>
    </div>
    ${hasLocalPhoto(item) && item.rights === "needs-review"
      ? '<p class="notice">ფოტოს გამოქვეყნების ნებართვა დასადასტურებელია.</p>'
      : ""}
  `;

const renderMediaAction = (item) => {
  const url = sourceUrl(item.sourceUrl);
  return url
    ? `<a class="media-source-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span>წყაროს ნახვა</span> <span aria-hidden="true">↗</span> <span class="sr-only">— ${escapeHtml(item.title)}</span></a>`
    : "";
};

const knownDimension = (value) => Number.isSafeInteger(value) && value > 0;

const renderThumbnail = (item) => {
  const dimensions = knownDimension(item.width) && knownDimension(item.height)
    ? ` width="${item.width}" height="${item.height}"` : "";
  const url = imageUrl(item.thumbnail) || imageUrl(item.image);
  const image = `<img src="${escapeHtml(url)}" alt="${escapeHtml(item.alt)}"${dimensions} loading="lazy" decoding="async">`;
  const srcset = imageSrcset(item.thumbnailWebp);
  if (!srcset) return image;
  return `<picture>
    <source type="image/webp" srcset="${escapeHtml(srcset)}"
      sizes="auto, (max-width: 680px) min(480px, calc(100vw - clamp(32px, 10vw, 56px))), min(520px, calc(38.33vw - 10px))">
    ${image}
  </picture>`;
};

const renderLightbox = () => {
  const item = visiblePhotos[mediaIndex];
  for (const dimension of ["width", "height"]) {
    if (knownDimension(item[dimension])) lightboxImage.setAttribute(dimension, item[dimension]);
    else lightboxImage.removeAttribute(dimension);
  }
  lightboxImage.src = imageUrl(item.image);
  lightboxImage.alt = item.alt;
  if (!lightboxImage.isConnected) lightboxCaption.before(lightboxImage);
  lightboxTitle.textContent = item.title;
  lightboxDescription.textContent = item.description;
  lightboxSource.innerHTML = renderMediaSource(item) + renderMediaAction(item);
  mediaPosition.textContent = `${mediaIndex + 1} / ${visiblePhotos.length}`;
  previousMedia.disabled = visiblePhotos.length < 2;
  nextMedia.disabled = visiblePhotos.length < 2;
};

const openLightbox = (index, trigger) => {
  mediaIndex = index;
  renderLightbox();
  if (window.MotionSystem) window.MotionSystem.openDialog(lightbox, trigger);
  else lightbox.showModal();
};

const moveMedia = (direction) => {
  if (visiblePhotos.length < 2) return;
  mediaIndex = (mediaIndex + direction + visiblePhotos.length) % visiblePhotos.length;
  renderLightbox();
  window.MotionSystem?.animateContent(lightboxImage, lightboxCaption);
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
      '<div class="empty-state"><h2>ჩანაწერი ვერ მოიძებნა</h2><p>აირჩიეთ სხვა კატეგორია.</p></div>';
    return;
  }
  let externalIndex = 0;
  mediaRoot.innerHTML = items
    .map((item) => hasLocalPhoto(item) ? `
        <figure class="editorial-record media-card media-card-${escapeHtml(item.category)}">
          <button class="media-open control-preview" type="button" aria-haspopup="dialog" data-media-index="${visiblePhotos.indexOf(item)}" aria-label="${escapeHtml(item.title)} — ფოტოს გადიდება">
            ${renderThumbnail(item)}
            <span class="media-zoom-mark" aria-hidden="true">+</span>
          </button>
          <figcaption class="catalogue-record-main">
            <p class="meta">გალერეის ფოტო · ${escapeHtml(item.categoryLabel)} · <span class="media-date">${escapeHtml(item.date)}</span></p>
            <h2>${escapeHtml(item.title)}</h2>
            <p class="record-description">${escapeHtml(item.description)}</p>
            ${renderMediaSource(item)}
          </figcaption>
        </figure>
      ` : `
        <article class="editorial-record media-record">
          <p class="editorial-index" aria-hidden="true">${String(++externalIndex).padStart(2, "0")}</p>
          <div>
            <p class="meta">გარე ფოტოარქივი · ${escapeHtml(item.categoryLabel)} · <span class="media-date">${escapeHtml(item.date)}</span></p>
            <h2>${escapeHtml(item.title)}</h2>
            <p class="record-description">${escapeHtml(item.description)}</p>
            ${renderMediaSource(item)}
          </div>
          <div class="record-action">${renderMediaAction(item)}</div>
        </article>
      `)
    .join("");

};

mediaRoot.addEventListener("click", (event) => {
  const button = event.target instanceof Element && event.target.closest(".media-open");
  if (button) openLightbox(Number(button.dataset.mediaIndex), button);
});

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
  if (visiblePhotos.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  moveMedia(event.key === "ArrowLeft" ? -1 : 1);
});
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeLightbox();
});
renderMedia();
