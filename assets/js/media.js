const mediaRoot = document.querySelector("#media-gallery");
const mediaFilters = [...document.querySelectorAll("[data-media-filter]")];
const mediaContent = window.SITE_CONTENT;
const lightbox = document.querySelector("#media-lightbox");
const lightboxImage = document.querySelector("#media-lightbox-image");
const lightboxTitle = document.querySelector("#media-lightbox-title");
const lightboxDescription = document.querySelector("#media-lightbox-description");
const lightboxSource = document.querySelector("#media-lightbox-source");
const mediaPosition = document.querySelector("#media-position");
let visibleMedia = [];
let mediaIndex = 0;
let mediaTrigger = null;

const rightsMarkup = (item) =>
  item.rights === "external-copyright"
    ? `
      <span class="media-rights">გამოსახულება დაცულია საავტორო უფლებებით — იხილეთ პირველწყარო.</span>
      <a class="text-action" href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">პირველწყაროს ნახვა ↗</a>
    `
    : '<span class="media-rights">პორტრეტის გამოყენების უფლების ჩანაწერი დასაზუსტებელია.</span>';

const renderLightbox = () => {
  const item = visibleMedia[mediaIndex];
  lightboxImage.src = item.image;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxDescription.textContent = item.description;
  lightboxSource.innerHTML = `
    <span class="verification-badge verification-${item.verification}">${mediaContent.verificationLabels[item.verification]}</span>
    <span>წყარო: ${item.source}</span>
    ${rightsMarkup(item)}
  `;
  mediaPosition.textContent = `${mediaIndex + 1} / ${visibleMedia.length}`;
};

const openLightbox = (index, trigger) => {
  mediaIndex = index;
  mediaTrigger = trigger;
  renderLightbox();
  if (window.MotionSystem) window.MotionSystem.openDialog(lightbox);
  else lightbox.showModal();
};

const moveMedia = (direction) => {
  mediaIndex = (mediaIndex + direction + visibleMedia.length) % visibleMedia.length;
  renderLightbox();
};

const closeLightbox = () => {
  if (window.MotionSystem) window.MotionSystem.closeDialog(lightbox);
  else lightbox?.close();
};

const renderMedia = (category = "all") => {
  const items = mediaContent.media.filter((item) => category === "all" || item.category === category);
  visibleMedia = items;
  if (!items.length) {
    mediaRoot.innerHTML =
      '<div class="empty-state"><h2>მასალა ვერ მოიძებნა</h2><p>აირჩიეთ სხვა კატეგორია.</p></div>';
    return;
  }
  mediaRoot.innerHTML = items
    .map((item, imageIndex) => `
        <figure class="media-card media-card-${item.category}">
          <button class="media-open" type="button" data-media-index="${imageIndex}" aria-label="${item.title} — გადიდება">
            <img src="${item.image}" alt="${item.alt}" width="720" height="540" loading="lazy">
          </button>
          <figcaption>
            <p class="meta">${item.categoryLabel} · ${item.date}</p>
            <h2>${item.title}</h2>
            <p>${item.description}</p>
            <p class="media-source"><strong>წყარო:</strong> ${item.source}</p>
            ${
              item.rights === "external-copyright"
                ? '<p class="media-rights">გამოსახულება დაცულია საავტორო უფლებებით — იხილეთ პირველწყარო.</p>'
                : '<p class="media-rights">პორტრეტის გამოყენების უფლების ჩანაწერი დასაზუსტებელია.</p>'
            }
            <div class="media-card-actions">
              <span class="verification-badge verification-${item.verification}">${mediaContent.verificationLabels[item.verification]}</span>
              ${
                item.sourceUrl
                  ? `<a class="text-action" href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">პირველწყაროს ნახვა ↗</a>`
                  : ""
              }
            </div>
          </figcaption>
        </figure>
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
document.querySelector("#media-previous")?.addEventListener("click", () => moveMedia(-1));
document.querySelector("#media-next")?.addEventListener("click", () => moveMedia(1));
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
