(() => {
  "use strict";

  const siteRoot = new URL("../../", document.currentScript.src);
  const textEscapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => textEscapes[character]);

  const parseUrl = (value, base) => {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value, base);
      return url.username || url.password ? null : url;
    } catch {
      return null;
    }
  };

  const sourceUrl = (value) => {
    const url = parseUrl(value);
    return url?.protocol === "https:" ? url.href : "";
  };

  const localAsset = (value, folder, extension) => {
    const base = typeof value === "string" && value.trimStart().startsWith("../")
      ? new URL("pages/", siteRoot) : siteRoot;
    const url = parseUrl(value, base);
    const prefix = siteRoot.pathname + `assets/${folder}/`;
    if (!url || url.protocol !== siteRoot.protocol || url.host !== siteRoot.host ||
        !url.pathname.startsWith(prefix) || /%(?:2f|5c|00)/i.test(url.pathname) ||
        !extension.test(url.pathname)) return "";
    return url.href;
  };

  const imageUrl = (value) => localAsset(value, "images", /\.(?:avif|gif|jpe?g|png|svg|webp)$/i);
  const pdfUrl = (value) => localAsset(value, "documents", /\.pdf$/i);

  const imageSrcset = (value) => typeof value === "string" ? value.split(",").map((candidate) => {
    const [path, width, extra] = candidate.trim().split(/\s+/);
    const url = imageUrl(path);
    return url && /^[1-9]\d*w$/.test(width) && !extra ? `${url} ${width}` : "";
  }).filter(Boolean).join(", ") : "";

  const verificationBadge = (value) => {
    const status = ["verified", "needs-review", "placeholder"].includes(value) ? value : "placeholder";
    return `<span class="verification-badge verification-${status}">${escapeHtml(window.SiteLocale.t(window.SITE_CONTENT.verificationLabels[status]))}</span>`;
  };

  const editorialDetails = ({ title, verification }, note) => {
    const label = window.SiteLocale.language === "en" ? "Record details" : "ჩანაწერის ცნობები";
    return `
      <details class="editorial-details">
        <summary aria-label="${label} — ${escapeHtml(title)}">${label}</summary>
        <p class="meta">${verificationBadge(verification)}</p>
        ${note ? `<p class="meta">${escapeHtml(note)}</p>` : ""}
      </details>`;
  };

  const isPublicRecord = (record) => typeof record?.title === "string" && Boolean(record.title.trim()) &&
    record.public !== false && ["verified", "needs-review"].includes(record.verification);

  window.ContentSecurity = Object.freeze({ escapeHtml, sourceUrl, imageUrl, imageSrcset, pdfUrl, verificationBadge, editorialDetails, isPublicRecord });
})();
