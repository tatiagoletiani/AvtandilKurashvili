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
const mediaReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let mediaFilterTimer;
let lightboxCloseTimer;

const renderLightbox = () => {
  const item = visibleMedia[mediaIndex];
  lightboxImage.src = item.image;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxDescription.textContent = item.description;
  lightboxSource.innerHTML = `<span class="verification-badge verification-${item.verification}">${mediaContent.verificationLabels[item.verification]}</span> წყარო: ${item.source}`;
  mediaPosition.textContent = `${mediaIndex + 1} / ${visibleMedia.length}`;
};

const openLightbox = (index, trigger) => {
  mediaIndex = index;
  mediaTrigger = trigger;
  renderLightbox();
  lightbox.showModal();
};

const moveMedia = (direction) => {
  mediaIndex = (mediaIndex + direction + visibleMedia.length) % visibleMedia.length;
  renderLightbox();
};

const closeLightbox = () => {
  if (!lightbox?.open || lightbox.classList.contains("is-closing")) return;
  window.clearTimeout(lightboxCloseTimer);
  if (mediaReducedMotion.matches) {
    lightbox.close();
    return;
  }
  lightbox.classList.add("is-closing");
  lightboxCloseTimer = window.setTimeout(() => {
    lightbox.close();
    lightbox.classList.remove("is-closing");
  }, 180);
};

const renderMedia = (category = "all") => {
  const items = mediaContent.media.filter((item) => category === "all" || item.category === category);
  visibleMedia = items.filter((item) => item.type === "image");
  if (!items.length) {
    mediaRoot.innerHTML =
      '<div class="empty-state"><h2>მასალა ვერ მოიძებნა</h2><p>აირჩიეთ სხვა კატეგორია.</p></div>';
    return;
  }
  mediaRoot.innerHTML = items
    .map((item) => {
      if (item.type === "video") {
        return `
          <article class="media-card video-card">
            <img src="${item.poster}" alt="" role="presentation">
            <div>
              <p class="meta">${item.categoryLabel} · ${item.date}</p>
              <h2>${item.title}</h2><p>${item.description}</p>
              <span class="verification-badge verification-${item.verification}">${mediaContent.verificationLabels[item.verification]}</span>
              ${
                item.videoUrl
                  ? `<a class="text-action" href="${item.videoUrl}" target="_blank" rel="noopener noreferrer">ვიდეოს გახსნა ↗</a>`
                  : `<span class="source-unavailable">ვიდეო დასამატებელია</span>`
              }
            </div>
          </article>
        `;
      }
      const imageIndex = visibleMedia.indexOf(item);
      return `
        <figure class="media-card">
          <button class="media-open" type="button" data-media-index="${imageIndex}" aria-label="${item.title} — გადიდება">
            <img src="${item.image}" alt="${item.alt}">
          </button>
          <figcaption>
            <p class="meta">${item.categoryLabel} · ${item.date}</p>
            <h2>${item.title}</h2>
            <p>${item.description}</p>
            <span class="verification-badge verification-${item.verification}">${mediaContent.verificationLabels[item.verification]}</span>
          </figcaption>
        </figure>
      `;
    })
    .join("");

  mediaRoot.querySelectorAll(".media-open").forEach((button) => {
    button.addEventListener("click", () => openLightbox(Number(button.dataset.mediaIndex), button));
  });
};

const scheduleMediaRender = (category) => {
  if (mediaReducedMotion.matches) {
    renderMedia(category);
    return;
  }
  window.clearTimeout(mediaFilterTimer);
  mediaRoot.classList.add("is-filtering");
  mediaFilterTimer = window.setTimeout(
    () => {
      renderMedia(category);
      mediaRoot.classList.remove("is-filtering");
    },
    140,
  );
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
  window.clearTimeout(lightboxCloseTimer);
  lightbox.classList.remove("is-closing");
  mediaTrigger?.focus();
});

renderMedia();
