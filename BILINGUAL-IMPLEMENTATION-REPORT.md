# Avtandil Kurashvili archive · Bilingual implementation

4 December 2026

The nine existing Georgian routes remain available at the same addresses. The matching English routes are `/en/` and `/en/{biography,books,poems,awards,archive,media,press,contact}.html` relative to the project root. Both editions use the same renderer code, data records, Georgian type families, responsive components and existing page-transition styles. The English edition uses the Latin subsets of the existing Noto families.

## Architecture and behaviour

- Static English HTML provides complete headings, navigation, explanatory copy, form labels, accessible names, SEO metadata and existing no-script references. Neither edition depends on JavaScript to display its core page or follow a language link.
- `data/content.js` remains the source of original records, facts, visibility, verification, permissions and asset paths. `data/content.en.js` contains English phrases for the shared renderers. `assets/js/localization.js` resolves those phrases and supports an optional `en` object on a record.
- The header switcher links directly to the corresponding page. The current URL selects the language. Normal links stay within that edition, and the language selected with the switcher is saved in browser storage along with the independent reading-mode setting. Language-specific bookmarks and the Georgian homepage remain authoritative on direct visits, so there is no automatic redirect. The switcher carries selected Books and Archive dropdowns and Biography, Media and Press categories in the URL. It leaves draft messages and search text local to their current page.
- Existing native page transitions handle the links. The switcher participates in the existing mobile menu focus order and the menu’s native navigation handoff. The local Contact draft still sends nothing. Georgian and English invalid-email feedback is now available to keyboard and screen-reader users.
- Current Georgian book titles and original-source wording are preserved in the records. The English site distinguishes descriptive titles and preserves authentic material in its original language. Both editions omit the disputed `სინათლის ნაპირი` year from the conceptual cover. The catalogue now shows an unconfirmed-year notice in both languages and keeps the existing source and verification status. See [Translation review](TRANSLATION-REVIEW.md).

## Changed files

| Area | Files |
| --- | --- |
| Routes | Updated `index.html` and all eight `pages/*.html` files with bilingual header links, asset references and alternate metadata. Added all nine HTML files under `en/`. |
| Shared presentation and motion integration | Added `assets/css/bilingual.css`, `assets/js/localization.js` and `assets/js/language-navigation.js`. Updated `assets/js/main.js` to include the switcher in the existing keyboard and navigation behaviour. Existing editorial stylesheets and `motion.js` are unchanged. |
| Content renderers | Updated `archive.js`, `awards.js`, `biography.js`, `book-cover.js`, `catalogue.js`, `content-security.js`, `home.js`, `media.js`, `poems.js` and `press.js` in `assets/js/`. Existing source and publication gates still apply. |
| Data and search metadata | Added `data/content.en.js` and the disputed cover-year flag in `data/content.js`. Added `assets/images/social-preview-en.png`, a text-only social card. Updated `sitemap.xml` with 18 canonical URLs and reciprocal alternates. |
| Documentation | Updated `CONTENT-MANAGEMENT-GUIDE.md`. Added `TRANSLATION-REVIEW.md` and this report. |

## Local verification performed

| Check | Result |
| --- | --- |
| Responsive render | Chrome 158 on macOS rendered all 18 language routes at 320, 390, 768, 1025 and 1440 CSS pixels in light and night-reading modes. Across 180 combinations the browser reported no horizontal document overflow, overlapping header controls, untranslated visible English interface text, failed local resource loads or runtime exceptions. Original Georgian titles marked with their own language were intentional. Reviewed English full-page captures and verified 18 direct routes at the local server root and under a simulated `/AvtandilKurashvili/` mount. |
| Switching and interactions | Exercised both directions on each of the nine page pairs with light and night preferences at 390 and 1440px. Verified same-page destination, saved reading and language preferences, preservation of Biography and Books filter selections, English and Georgian catalogue searches, empty Archive results, book preview and gallery dismissal, Press filtering, Poems and Awards citations, email feedback and Back to Top. Tested Enter on the language switcher, Escape in dialogs, and browser Back/Forward through the editions. |
| Motion | In Chrome, sampled English desktop and mobile routes and an open mobile menu switching from English to Georgian. Observed the existing 220 ms outgoing `ease-in` and 600 ms incoming `cubic-bezier(0.22, 1, 0.36, 1)` animations with the existing −5px and +12px movement. The reduced-motion switch omitted the native animation. |
| Accessibility | Ran 36 axe scans of all language routes at 390px in both reading modes, with zero automated violations under the selected WCAG tags. Tested keyboard activation and dialog focus return. Screen-reader spoken output and physical touch devices were outside the test scope. |
| Technical and search checks | Ran Node syntax checks, HTML5 parsing of the 18 pages with and without script parsing enabled, reciprocal `hreflang` and canonical checks, relative resource resolution, sitemap alternate validation and inline-bootstrap CSP hash checks. Live indexing, third-party citation responses, Safari, Firefox and new performance benchmarks were outside this local implementation. |

## Review files and publication limits

The pre-change backup is `~/Downloads/avtandil-kurashvili-before-bilingual-2026-12-04-9duvmpd5/website`. The current English captures are in `~/Downloads/ENGLISH-PORTFOLIO-REVIEW.zip`, organised by `desktop` and `mobile`, then `light` and `night`. The ZIP includes all nine pages at 1440px and 390px in both modes, for 36 full-page PNGs, together with the two current reports.

The site remains local. The existing production packages and backups were preserved. The next production build needs an updated public file inventory and the usual working-data export. Portrait reuse, historical verification and source availability remain publication decisions. English literary translations require separate editorial and rights approval.


## English editorial refinement · 5 December 2026

- Books now foregrounds the title and description. Smaller translation, publication and verification labels remain visible. Original Georgian titles sit in the expandable reference details and remain searchable. The desktop catalogue aligns disclosure controls by row, including when a neighbouring disclosure is expanded.
- The Shore of Light shows “Publication year unconfirmed” on the English site and the equivalent Georgian label. This applies to the rendered catalogue and static fallback. The record appears under the unconfirmed year filter. Its source URL, recorded year and verification status remain available in the working data.
- The English homepage has a steadier hero title and a more compact featured-book grid with larger covers. English cover titles share a baseline beneath the original geometric artwork. Tightened English copy across the site. The Georgian layout, artwork, switcher logic and motion code were preserved.
- Updated the scoped styles in `assets/css/bilingual.css`, the shared catalogue and year logic in `assets/js/catalogue.js` and `assets/js/book-cover.js`, the year flag and English label in `data/content.js` and `data/content.en.js`, English page copy and the Georgian Books fallback. Updated the relevant HTML asset versions and the content-maintenance guide.
- Chrome layout checks covered all 18 language routes at 320, 390, 768, 1025 and 1440px in both reading modes. Both editions passed corresponding-page switching, catalogue and archive search, previews and gallery controls, email validation, Back to Top and sampled history checks. Static checks revalidated canonicals, `hreflang`, local assets, CSP hashes and the 18 sitemap entries.
- The focused catalogue check confirmed unclipped English cover titles at all five tested widths and aligned desktop summaries at 1025 and 1440px. Sampled desktop, mobile and cross-language navigation retained the approved easing and timing. Reduced motion omitted the navigation animation.
