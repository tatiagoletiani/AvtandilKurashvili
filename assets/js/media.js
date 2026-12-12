const { t, count, record } = window.SiteLocale;
const { isPublicRecord, escapeHtml, imageSrcset, imageUrl, sourceUrl, verificationBadge, editorialDetails } = window.ContentSecurity;
const mediaRoot = document.querySelector("#media-gallery");
const mediaStatus = document.querySelector("#media-status");
const mediaFilters = [...document.querySelectorAll("[data-media-filter]")];
const mediaContent = window.SITE_CONTENT;
const publicMedia = mediaContent.media.filter(isPublicRecord).map(record);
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
const unavailablePhotos = new Set();
const useFullImage = new Set();
const unavailableNotice = `<p class="notice">${t("ფოტო ჯერ ხელმისაწვდომი არ არის.")}</p>`;
const hasLocalPhoto = (item) => {
  const image = imageUrl(item.image);
  return item.type === "image" && ["granted", "needs-review"].includes(item.rights) &&
    image && !unavailablePhotos.has(image) && !/placeholder\.svg(?:[?#]|$)/.test(image);
};
let visiblePhotos = [];
let mediaIndex = 0;
let currentCategory = "all";
let galleryNeedsRefresh = false;

const renderMediaSource = (item, showStatus = false) => `
    <div class="record-source">
      ${showStatus ? verificationBadge(item.verification) : ""}
      <span><strong>${t("წყარო:")}</strong> ${escapeHtml(item.source || t("დასაზუსტებელია"))}</span>
    </div>
    ${hasLocalPhoto(item) && item.rights === "needs-review"
      ? `<p class="notice">${t("ფოტოს გამოქვეყნების ნებართვა დასადასტურებელია.")}</p>`
      : ""}
  `;

const renderMediaAction = (item) => {
  const url = sourceUrl(item.sourceUrl);
  return url
    ? `<a class="media-source-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span>${t("წყაროს ნახვა")}</span> <span aria-hidden="true">↗</span> <span class="sr-only">— ${escapeHtml(item.title)}</span></a>`
    : "";
};

const knownDimension = (value) => Number.isSafeInteger(value) && value > 0;

const renderThumbnail = (item) => {
  const dimensions = knownDimension(item.width) && knownDimension(item.height)
    ? ` width="${item.width}" height="${item.height}"` : "";
  const full = imageUrl(item.image);
  const url = useFullImage.has(full) ? full : imageUrl(item.thumbnail) || full;
  const image = `<img src="${escapeHtml(url)}" alt="${escapeHtml(item.alt || item.title)}"${dimensions} loading="lazy" decoding="async">`;
  const srcset = useFullImage.has(full) ? "" : imageSrcset(item.thumbnailWebp);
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
  lightboxImage.hidden = false;
  lightboxImage.src = imageUrl(item.image);
  lightboxImage.alt = item.alt || item.title;
  if (!lightboxImage.isConnected) lightboxCaption.before(lightboxImage);
  lightboxTitle.textContent = item.title;
  lightboxDescription.hidden = !item.description;
  lightboxDescription.textContent = item.description ?? "";
  lightboxSource.innerHTML = renderMediaSource(item, true) + renderMediaAction(item);
  mediaPosition.textContent = `${mediaIndex + 1} / ${visiblePhotos.length}`;
  previousMedia.disabled = visiblePhotos.length < 2;
  nextMedia.disabled = visiblePhotos.length < 2;
};

lightboxImage.addEventListener("error", () => {
  const item = visiblePhotos[mediaIndex];
  if (!item || lightboxImage.hidden) return;
  const thumbnail = imageUrl(item.thumbnail);
  if (thumbnail && lightboxImage.src === imageUrl(item.image) && thumbnail !== lightboxImage.src) {
    lightboxImage.src = thumbnail;
    return;
  }
  lightboxImage.hidden = true;
  lightboxImage.removeAttribute("src");
  lightboxSource.insertAdjacentHTML("beforeend", unavailableNotice);
});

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
  currentCategory = category;
  const items = publicMedia.filter((item) => category === "all" || item.category === category);
  visiblePhotos = items.filter(hasLocalPhoto);
  mediaStatus.textContent = count(items.length, "ნაპოვნია {count} ჩანაწერი", "record", "records");
  if (!items.length) {
    mediaRoot.innerHTML =
      `<div class="empty-state"><h2>${t("ჩანაწერი ვერ მოიძებნა")}</h2><p>${t("აირჩიეთ სხვა კატეგორია.")}</p></div>`;
    return;
  }
  let externalIndex = 0;
  let photoIndex = 0;
  mediaRoot.innerHTML = items
    .map((item) => hasLocalPhoto(item) ? `
        <figure class="editorial-record media-card media-card-${escapeHtml(item.category)}">
          <button class="media-open control-preview" type="button" aria-haspopup="dialog" data-media-index="${photoIndex++}" aria-label="${escapeHtml(item.title)} — ${t("ფოტოს გადიდება")}">
            ${renderThumbnail(item)}
            <span class="media-zoom-mark" aria-hidden="true">+</span>
          </button>
          <figcaption class="catalogue-record-main">
            <p class="meta">${t("გალერეის ფოტო")} · ${item.categoryLabel ? `${escapeHtml(item.categoryLabel)} · ` : ""}<span class="media-date">${escapeHtml(item.date || t("თარიღი დასაზუსტებელია"))}</span></p>
            <h2>${escapeHtml(item.title)}</h2>
            ${item.description ? `<p class="record-description">${escapeHtml(item.description)}</p>` : ""}
            ${renderMediaSource(item)}
            ${editorialDetails(item)}
          </figcaption>
        </figure>
      ` : `
        <article class="editorial-record media-record">
          <p class="editorial-index" aria-hidden="true">${String(++externalIndex).padStart(2, "0")}</p>
          <div>
            <p class="meta">${item.rights === "external-copyright" ? t("გარე ფოტოარქივი") : t("ფოტომატიანე")} · ${item.categoryLabel ? `${escapeHtml(item.categoryLabel)} · ` : ""}<span class="media-date">${escapeHtml(item.date || t("თარიღი დასაზუსტებელია"))}</span></p>
            <h2>${escapeHtml(item.title)}</h2>
            ${item.description ? `<p class="record-description">${escapeHtml(item.description)}</p>` : ""}
            ${renderMediaSource(item)}
            ${editorialDetails(item)}
            ${unavailablePhotos.has(imageUrl(item.image)) ? unavailableNotice : ""}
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

const refreshGallery = () => {
  galleryNeedsRefresh = false;
  const focused = document.activeElement;
  const restoreFocus = mediaRoot.contains(focused);
  const focusedItem = visiblePhotos[Number(focused?.dataset.mediaIndex)];
  const focusedLink = focused?.closest(".media-source-link")?.href;
  scheduleMediaRender(currentCategory);
  if (!restoreFocus) return;
  const preview = mediaRoot.querySelector(`[data-media-index="${visiblePhotos.indexOf(focusedItem)}"]`);
  const source = focusedLink && [...mediaRoot.querySelectorAll(".media-source-link")].find((link) => link.href === focusedLink);
  (preview || source || mediaFilters.find((filter) => filter.dataset.mediaFilter === currentCategory))?.focus({ preventScroll: true });
};

mediaRoot.addEventListener("error", ({ target }) => {
  if (!(target instanceof HTMLImageElement)) return;
  const button = target.closest(".media-open");
  const item = visiblePhotos[Number(button?.dataset.mediaIndex)];
  if (!item) return;
  const full = imageUrl(item.image);
  const source = target.closest("picture")?.querySelector("source");
  if (source || target.src !== full) {
    useFullImage.add(full);
    source?.remove();
    target.src = full;
    return;
  }

  unavailablePhotos.add(full);
  // Keep the open lightbox's record order until the visitor closes it.
  if (lightbox.open) {
    target.hidden = true;
    galleryNeedsRefresh = true;
  } else {
    refreshGallery();
  }
}, true);

mediaFilters.forEach((button) => {
  const category = button.dataset.mediaFilter;
  button.hidden = category !== "all" && !publicMedia.some((item) => item.category === category);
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
lightbox?.addEventListener("close", () => { if (galleryNeedsRefresh) refreshGallery(); });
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
