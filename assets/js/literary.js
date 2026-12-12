(() => {
  "use strict";

  const { language, record } = window.SiteLocale;
  const { escapeHtml, isPublicRecord } = window.ContentSecurity;
  const { books, literary } = window.SITE_CONTENT;
  const local = (ka, en) => language === "en" ? en : ka;
  const works = books.filter(isPublicRecord).map((book) => ({
    ...record(book),
    coverAuthor: book.originalAuthor ? literary.authors[book.originalAuthor][language] : undefined,
  }));
  const byId = new Map(works.map((book) => [book.id, book]));
  const categories = {
    "collected-works": local("თხზულებათა კრებულები", "Collected works"),
    novels: local("რომანები", "Novels"),
    "poetry-collections": local("პოეზიის კრებულები", "Poetry collections"),
    "childrens-literature": local("საბავშვო ლიტერატურა", "Children’s literature"),
    translations: local("თარგმანები", "Translations"),
    "literary-writings": local("წერილები ლიტერატურაზე", "Literary writings"),
  };

  const volumeLabel = (volume) => local(`ტომი ${volume.toUpperCase()}`, `Volume ${volume.toUpperCase()}`);
  const volumeId = (id) => `volume-${id}`;
  const bookId = (id) => `book-${id}`;
  const poetryId = (id) => `poetry-${id}`;
  const translationId = (id) => `translation-${id}`;
  const link = (href, label) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
  const note = (ka, en) => `<p class="meta literary-note">${local(ka, en)}</p>`;
  const disclosure = (id, label, title, body) => `
    <details class="literary-disclosure" id="${escapeHtml(id)}">
      <summary aria-expanded="false" aria-controls="${escapeHtml(id)}-contents">
        ${label ? `<span class="literary-row-label">${escapeHtml(label)}</span>` : ""}
        <span class="literary-row-title">${escapeHtml(title)}</span>
        <span class="literary-indicator" aria-hidden="true"></span>
      </summary>
      <div class="literary-panel" id="${escapeHtml(id)}-contents">${body}</div>
    </details>`;

  const bindDisclosures = (root) => {
    root.querySelectorAll(".literary-disclosure").forEach((details) => {
      const summary = details.querySelector("summary");
      details.addEventListener("toggle", () => summary.setAttribute("aria-expanded", String(details.open)));
    });
  };

  const targetId = () => location.hash.slice(1);
  const revealTarget = () => {
    const target = document.getElementById(targetId());
    if (!target || !target.matches(".literary-disclosure, .literary-index, .catalogue-record, #editorial-notes")) return;
    const details = target.matches("details") ? target : target.querySelector(".record-details");
    if (details && !details.open) {
      const summary = details.querySelector("summary");
      if (details.dataset.motionReady !== undefined) summary.click();
      else {
        details.open = true;
        summary.setAttribute("aria-expanded", "true");
      }
    }
    const focusTarget = details?.querySelector("summary") || target;
    focusTarget.focus({ preventScroll: true });
    requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "instant" }));
    document.dispatchEvent(new Event("literary:context"));
  };

  const verse = local("პოემები და პროზაული ლექსები", "Poems and prose poetry");
  const writings = local("პუბლიცისტური წერილები და წერილები ლიტერატურაზე", "Publicistic essays and writings on literature");
  const translatedPoetry = local("თარგმნილი პოეზია", "Translated poetry");
  const children = local("საბავშვო პოეზია", "Children’s poetry");
  const original = local("ორიგინალური პოეზია", "Original poetry");

  const renderVolumes = (root) => {
    root.innerHTML = literary.volumes.map((volume) => {
      const book = byId.get(volume.book);
      const heading = volume.category === "verse" ? verse : book?.title || writings;
      let body;
      if (volume.category === "verse") {
        body = `${note(
          "I და II ტომების სარჩევები და ნაწარმოებების ზუსტი განაწილება დასაზუსტებელია.",
          "The full contents and the placement of individual works in Volumes I and II remain to be confirmed.",
        )}${link("poems.html#poetry-collections", local("პოეზიის კრებულების ნახვა", "Browse poetry collections"))}`;
      } else if (book) {
        body = `<p class="meta">${local("რომანი და თარგმნილი პოეზია", "Novel and translated poetry")}</p><ul>
          <li>${link(`#${bookId(book.id)}`, book.title)}</li>
          <li>${link(`poems.html#${translationId(volume.translation)}`, local(
            "ლორდ ბაირონის ერთი ლექსი, ავთანდილ ყურაშვილის თარგმანი",
            "One poem by Lord Byron, translated by Avtandil Kurashvili",
          ))} ${local("(სათაური დასაზუსტებელია)", "(title to be confirmed)")}</li>
        </ul>`;
      } else {
        body = `<p class="meta">${categories["literary-writings"]}</p>${note(
          "ცალკეული წერილების სათაურები დასაზუსტებელია.",
          "Individual essay titles remain unconfirmed.",
        )}${link("#book-khuttomeuli", local("ხუთტომეულის ჩანაწერი კატალოგში", "Collected works catalogue record"))}`;
      }
      return disclosure(volumeId(volume.id), volumeLabel(volume.number), heading, body);
    }).join("");
    bindDisclosures(root);
  };

  const renderPoetry = (root, select, status) => {
    const collections = works.filter((book) => ["poetry-collections", "childrens-literature"].includes(book.genre));
    const sections = [
      { key: "original", label: original, rows: collections.filter((book) => book.genre === "poetry-collections") },
      { key: "children", label: children, rows: collections.filter((book) => book.genre === "childrens-literature") },
      { key: "translated", label: translatedPoetry, rows: literary.poetryTranslations },
    ];
    const contentsNote = note("კრებულის სარჩევი დასაზუსტებელია.", "The contents of this collection remain to be confirmed.");
    root.innerHTML = sections.map(({ key, label, rows }) => `
      <section data-poetry-group="${key}" aria-labelledby="poetry-group-${key}">
        <h3 id="poetry-group-${key}">${label}</h3>
        ${rows.map((entry) => {
          if (key === "translated") {
            const author = literary.authors[entry.author][language];
            return disclosure(translationId(entry.id), entry.volume ? volumeLabel(entry.volume) : "", author, `
              <p>${local("ქართული თარგმანი — ავთანდილ ყურაშვილი.", "Georgian translation by Avtandil Kurashvili.")}</p>
              ${entry.volume
                ? note("ლექსის სათაური დასაზუსტებელია.", "The poem title remains to be confirmed.") + link(`books.html#${volumeId(entry.volume)}`, volumeLabel(entry.volume))
                : note("თარგმნილი ნაწარმოებების სათაურები დასაზუსტებელია.", "Individual translation titles remain unconfirmed.")}`);
          }
          return disclosure(poetryId(entry.id), "", entry.title, `
            <p>${escapeHtml(entry.description)}</p>${contentsNote}
            ${link(`books.html#${bookId(entry.id)}`, local("ბიბლიოგრაფიული ჩანაწერი", "Bibliographic record"))}`);
        }).join("")}
      </section>`).join("");
    bindDisclosures(root);

    const filter = () => {
      const selected = sections.filter(({ key }) => select.value === "all" || select.value === key);
      for (const section of root.children) section.hidden = !selected.some(({ key }) => key === section.dataset.poetryGroup);
      document.querySelector(".poetry-volume-reference").hidden = !selected.some(({ key }) => key === "original");
      const count = selected.reduce((total, { rows }) => total + rows.length, 0);
      status.textContent = local(`ნაპოვნია ${count} ჩანაწერი`, `${count} ${count === 1 ? "entry" : "entries"} found`);
    };
    const followTarget = () => {
      const target = document.getElementById(targetId());
      if (target && root.contains(target) && target.closest("[hidden]")) {
        select.value = "all";
        filter();
      }
      revealTarget();
    };
    const followInitialTarget = () => {
      if (document.readyState === "loading" || document.readyState === "interactive") {
        document.addEventListener("DOMContentLoaded", followTarget, { once: true });
      } else followTarget();
    };
    select.addEventListener("change", filter);
    window.addEventListener("hashchange", followTarget);
    filter();
    followInitialTarget();
  };

  window.Literary = Object.freeze({ local, works, categories, volumeLabel, bookId, volumeId, poetryId, link,
    targetId, revealTarget, renderVolumes, renderPoetry });
})();
