# Content management guide

The website reads its literary records from `data/content.js`. Add or edit records there. The site already has the layouts for books, chronology entries, source links, galleries, and other collections.

## Make and preview a change

1. Open the development project and make a backup before editing.
2. Open `data/content.js` in a text editor. Find the named list, such as `books: [`.
3. Copy a record from that list. Put the copy inside the same pair of square brackets, keeping a comma between records. Replace the copied values with the new record’s information. Use a unique `id` where the list has one.
4. Save the file. From the project folder run this command in Terminal.

   ```sh
   python3 -m http.server 8000
   ```

5. Open http://localhost:8000 in the browser. Refresh the page, then check the new entry on a phone-sized and a desktop-sized screen. The project is static. Editing and saving the file changes the local preview. Publication is a separate step.

Always use straight quotes for JavaScript keys or string delimiters. Georgian quotation marks such as „…“ can appear inside a string. Keep the existing spelling of names, titles and quotations.

## Verification and publication permissions

| Value | Meaning on the live site |
| --- | --- |
| `verification: "verified"` | Use for a confirmed record whose source supports the displayed claim. |
| `verification: "needs-review"` | The site can show a titled public record with a review label. Explain what remains uncertain. |
| `verification: "placeholder"` | The site leaves this record out of the public interface. |
| `public: false` | Keeps the record out of the dynamic public interface while you work on it. |
| `publicationPermission: "granted"` | For poems, the local reader also requires this value, verified status and an approved text. |
| `rights: "granted"` | For new media, use only when permission to publish the photograph is established. |
| `rights: "external-copyright"` | Shows a text reference and a source link. The image stays on the source site. |

Only titled records with an explicit public verification status can enter the dynamic lists. A hidden record in this static JavaScript file can still be read in the browser’s source. Keep unpublished manuscripts, unlicensed text and private images outside the website folder, even when a record is hidden.

Put a public HTTPS address in `sourceUrl` and name the institution or publication in `source`. Use the direct record or issue address when you have it. Leave the URL empty if it is unknown. A verification label is independent of permission to use a photo, poem or cover.

## Replace the author’s portrait

The homepage and Biography use responsive images in their HTML. Media uses a separate record in `data/content.js`. The current share image is a standalone graphic.

1. Choose an authorized portrait. Keep the original file outside the public asset folder. Prepare a high-resolution JPEG and a 640px JPEG fallback with the same crop. Export matching WebP versions at widths of 320px, 480px, 640px and 960px without enlarging a small original.
2. Place the optimized copies in `assets/images/`. A near-square source crop, like the current photograph, works with the homepage frame and Biography’s full-photo presentation. Check the author’s face at both narrow and wide sizes before adopting the crop.
3. In `index.html`, find `<figure class="hero-portrait">`. In `pages/biography.html`, find `<figure class="biography-portrait">`. Update the image paths in both `<picture>` blocks, including the JPEG fallback and WebP candidates. The homepage paths start with `assets/images/`; Biography paths start with `../assets/images/`.
4. Keep each `srcset` descriptor consistent with its actual file width, such as `640w`. Set the `<img>` width and height to the full source image’s actual pixel dimensions. Keep the existing `sizes` and loading behavior. Update the alternative text and captions if the approved description changes.
5. For the gallery, edit the `media` record with `id: "author-portrait"`. Update `image`, `thumbnail`, `thumbnailWebp`, `width`, `height`, `alt`, provenance and rights. The gallery fetches the full image when opened.
6. Replace `assets/images/social-preview.png` separately if the share card should change. Use an authorized 1200×630 PNG to keep the current share metadata valid. If you choose a new filename, format or size, update `og:image`, its dimensions and type, `twitter:image`, and the image descriptions as appropriate in `index.html` and all eight `pages/*.html` files. Keep the canonical URLs as they are.

## Add a book or an authentic cover

In `books`, copy an existing entry and set its unique `id`, exact `title`, `genre`, `type`, short `description`, source and verification. Additional genres and publication types appear automatically in the catalogue filters when a public book uses them. The catalogue displays books in the order they appear in the array. To change their order, move the records there.

The following fields come from the existing record for „სინათლის ნაპირი“. This excerpt shows how the documented edition is represented. Use your new book’s supported information when you add a record.

```js
id: "sinatlis-napiri",
title: "სინათლის ნაპირი",
genre: "პოეზია",
type: "კრებული",
documentedEdition: { year: 1976 },
verification: "needs-review",
cover: "",
coverStyle: "forest",
pdf: "",
```

Use a number for a confirmed `year`. A `verified` book can use that field as its displayed edition year. For a separately documented edition, use `documentedEdition: { year, label, publisher }` and cite that edition in the same record. Omit unknown dates or use `year: null`. The display and decade filter derive from the approved year fields, so a legacy `date` or `decade` value does not confirm a year.

- Leave `cover` empty to use a clearly labelled conceptual cover. `coverStyle` accepts `forest`, `burgundy` or `cream`. Long titles are shortened on the conceptual cover artwork and remain complete in the list and preview.
- Put a scan or image of an original cover that you have permission to publish in `assets/images/`. Set `cover` to that file’s relative path, such as `assets/images/<actual-filename>.webp`. The component fits it proportionally inside the cover frame and omits the conceptual-cover label.
- Fill `publisher`, `translations` and `recognition` only when supported. An authorized PDF can be linked with `pdf`. For a local file, upload it under `assets/documents/` before adding the path, then test the link.
- The homepage is a curated selection. To feature a different book, update the corresponding `data-featured-book` value in `index.html` and edit the visible title, status and short homepage description together. Shared cover artwork comes from the matching book record.

## Add a poem

Copy a working entry in `poems`. Replace its `title`, `date`, `category`, `publication`, `source`, optional `sourceUrl` and optional `description`. Only enter an authentic text you have permission to publish. The current working entries do not contain publicly readable poems.

Use a JavaScript template literal for an authorized text that genuinely spans lines. Preserve the actual line breaks, including each blank line between stanzas. If the original contains a backtick or the literal characters `${`, escape them in a template literal, or use a double-quoted JavaScript string with `\n` for line breaks.

The relevant reader fields are `text`, `verification` and `publicationPermission`. The reader needs nonblank `text`, `verification: "verified"` and `publicationPermission: "granted"`. Keep these settings in draft until you have the source and permission. Preview the actual formatting in the reader before publication.

```js
text: "",
verification: "placeholder",
publicationPermission: "",
```

## Add a biographical event

Add the event in chronological order inside `biography`. More than one event can use the same year. The list preserves the order of the array and the homepage takes the first five public, dated entries.

Use `title`, the numeric `year` if known, `date` for the display label, `category`, `categoryLabel`, `description`, `source`, `sourceUrl` and `verification`. For example, the existing education entries use `category: "education"` and `categoryLabel: "განათლება"`. Other existing category keys are `life`, `publications`, `editorial` and `recognition`. Each nonempty description can be expanded from its timeline title. Use `year: null` for an unknown year.

The existing 1961 education record shows how to enter a year that still needs a supporting document.

```js
title: "თბილისის პოლიტექნიკური ტექნიკუმი",
date: "1961",
year: 1961,
category: "education",
categoryLabel: "განათლება",
verification: "needs-review",
```

If new research changes the biographical summary, review the separately edited overview and no-script timeline in `pages/biography.html`. The timeline is data-driven and the introductory essay is editorial copy.

## Add an award

Copy an entry in `awards` and enter the actual name of the award, `date`, `category`, `description`, `institution`, `achievement` and `verification`. Include a supporting `sourceUrl` and `source`, or a `citation` with `url`, `label` and `note`.

A cited mention can remain `needs-review` where the award instrument or exact wording is unconfirmed. The existing honorary-citizen record uses a `citation` for that reason. The awards page requires a usable source link and only shows the institution and basis for an award as confirmed when the record is verified.

## Add photographs and media references

Place approved optimized photos under `assets/images/` and add a record in `media`. Copy the field names from `id: "author-portrait"` for a gallery photo.

- Use a unique `id`, `type: "image"`, a title, meaningful `alt`, source and verification, and `rights: "granted"` for a new authorized gallery image.
- Put the full local image path in `image`. Use a smaller local copy for `thumbnail` and optionally a comma-separated `thumbnailWebp` list with width descriptors. Provide the full image’s numeric `width` and `height`. Use matching thumbnail crops and avoid enlarging low-resolution photos.
- For a photo that can only be viewed at the source, set `rights: "external-copyright"`, supply its `sourceUrl` and leave local image fields empty. The site displays a text reference instead.
- Existing categories include `portrait`, `literary-evening`, `public-appearance`, `library` and `cultural-event`. Use the matching Georgian `categoryLabel`.

## Add a PDF to Archive

Put an authorized PDF in `assets/documents/`. In `archiveDocuments`, copy an existing entry and update `title`, `date`, `category`, `description`, `source`, `sourceUrl` and `verification`. Set `file` to the local path relative to the project root, such as `assets/documents/<actual-filename>.pdf`. An optional `size` can display a measured file size.

Use the PDF’s original filename or a short descriptive name with consistent case. Archive checks the local response before offering PDF actions. If the file is absent, a valid HTTPS `sourceUrl` can still be offered as a reference. Leave `file` empty for an external record. New public categories appear automatically in the Archive dropdown.

The existing newspaper entry uses these fields for an external PDF.

```js
category: "პერიოდიკა",
source: "საქართველოს რესპუბლიკა",
sourceUrl: "https://sak.ge/wp-content/uploads/2023/12/9678-12-27-Nom-146.pdf",
verification: "verified",
file: "",
```

## Add a press article or interview

Add the entry in `press`. Include `title`, `date`, `category`, `categoryLabel`, `publication`, `description`, `source`, `sourceUrl` and `verification`. The original page or issue belongs in `sourceUrl`. Use `citationUrl` for a bibliography record when the article itself is unavailable. Use `rightsNote` for a source or permissions note already supported by the evidence.

Use `article` for newspaper articles, `interview` for interviews, `review` for genuine criticism, `profile` for author pages, `collection` for online collections and `event` for event coverage. An existing category becomes visible when its first public record is added. If an online collection has no publication date, `dateKind: "listing"` suppresses a misleading date in the record.

## Final checks

- Biography, Media and Press use a fixed set of category buttons. Use existing keys where appropriate. A genuinely new category requires adding the corresponding filter control to that page’s HTML.
- Review manually maintained material when its facts change. This includes homepage featured descriptions, the Biography introduction, page summaries and the curated no-script lists. Avoid creating a second full catalogue in HTML.
- The Contact page is a draft editor. It has no submission service or private contact-data store.
- Check keyboard focus, a real search term, a filter, the empty results state and any new source or document link. Try both reading modes and a narrow viewport. A valid local preview is the intended outcome of these steps. Deployment and permission for public use are separate decisions.

## Maintain the Georgian and English editions

The existing Georgian home is `index.html`, with internal pages in `pages/`. The English home is `en/index.html`, with the other English pages directly inside `en/`. For a change to an introduction, heading, editorial note, navigation label or other static text, update the corresponding HTML in both editions. Keep the two pages’ structure, functional IDs, language-switcher destinations and link attributes in sync. The `lang`, canonical URL, title, description and sharing metadata refer to the current edition. Each page links to its Georgian and English counterparts through `hreflang`. Update `sitemap.xml` as well if a page moves.

### Add a bilingual record

Use one record in `data/content.js`. Write the Georgian copy in the existing fields. Add an `en` object for the English copy. Keep URLs, verified facts, dates, status and rights fields on the shared record. The English renderer reads the same record; there is no second catalogue to maintain.

For example, the existing `rkinis-qvavilebi` record could carry an inline translation like this. Add only the `en` field to the existing record if you want to move this translation beside its source:

```js
en: {
  title: "Iron Flowers",
  description: "The collection is listed in the Georgian Biographical Dictionary. Publication details still need to be verified.",
  genre: "Poetry",
  type: "Collection",
},
```

- Inline `en` fields take precedence over `data/content.en.js`. That file pairs existing Georgian phrases with English equivalents, including common interface and source labels. If you change a Georgian phrase in the shared data, update its matching key there or supply an inline `en` value.
- You can localise `title`, `description`, `date`, `categoryLabel`, `source`, `publication`, `publisher`, `translations`, `recognition`, `institution`, `achievement`, `rightsNote`, `sourceNote`, `alt` and `size`. Shared filter values are stable. Books can have English `genre` and `type` labels and Archive records an English `category` label. Use consistent labels when several records share a filter value. Nested citation and edition labels can use `citationLabel`, `citationNote`, `editionLabel` and `editionPublisher`.
- For missing English editorial copy in primary record fields, the renderer retains the Georgian and signals the missing translation. Add reviewed copy before public release. The common day–month–year pattern is formatted in English automatically.
- The Books catalogue distinguishes translated titles from original Georgian titles. Keep authentic covers as uploaded. Concept covers use the edition’s display title and typography. Set `publicationYearDisputed: true` to show an unconfirmed year in the catalogue, group the record with undated editions, and leave the year off its concept cover. Keep the underlying source and edition metadata available for review. Home featured-book headings and summaries are still curated in each homepage HTML file.
- Keep a poem’s authentic wording and line breaks in `text`. The English interface may link to or show the original Georgian when its existing publication gate allows it. `textLanguage` defaults to Georgian. An English title and description are separate from the poem itself. Record verification, source and permission before publishing any text.
- The printed author name, rights, source links and original documents do not change when readers change language. Review English spellings of people, titles and institutions against the original sources.

For a new dynamic interface label, keep the Georgian wording in the shared JavaScript’s `SiteLocale.t()` call and add its English equivalent in `data/content.en.js`. For the social-sharing cards, edit `assets/images/social-preview.png` for Georgian and `assets/images/social-preview-en.png` for English. The English card is text-only. Preview both editions from the local site and test the corresponding-page switch before staging. Update release file allowlists to include `en/`, the English translation file, bilingual stylesheet, helper scripts and English social card. Keep working records and review screenshots outside the public package.
