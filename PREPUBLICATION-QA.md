# Avtandil Kurashvili website · Pre-publication QA

3 December 2026 · Current local build · Chrome 158.0.8127.107 on macOS

**Readiness.** The current build passed the local Chrome release checks below and is suitable for local staging. Public release still needs a decision on the portrait's reuse rights, review of the disputed visible book date, and a check of unavailable citations. Safari and Firefox remain outside the verified browser coverage. GitHub and the live deployment were not modified.

Reviewed the existing [accessibility](ACCESSIBILITY-AUDIT.md), [performance](PERFORMANCE-AUDIT.md), [SEO](SEO-AUDIT.md), [Georgian editorial](GEORGIAN-EDITORIAL-AUDIT.md), [literary content](LITERARY-CONTENT-AUDIT.md), and [security and privacy](SECURITY-PRIVACY-AUDIT.md) audits before testing. This report supersedes the earlier QA results. It retains previously reported limitations where they still apply.

## Test results

| Check | Status | Evidence |
| --- | --- | --- |
| Direct loading and initialization | PASS | Checked Home, Biography, Books, Poems, Awards, Archive, Media, Press and Contact on localhost. Both the root URL and local `/AvtandilKurashvili/` mount worked. The homepage `index.html` alias loaded and declared the directory canonical. No runtime exceptions or failed local resource requests in normal runs. |
| Responsive layout in both reading modes | PASS | All nine pages at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS px in both modes, for 162 configurations. Checked document and footer overflow, sticky header position, visible text bounds, image loads, labels and heading counts. Observed no page-wide overflow or unexpected text clipping in the sampled elements. Screenshots from 320, 768 and 1440 px covered all pages and were used to review the shared grid, typography and controls. |
| Visual consistency and local change | PASS | Compared 90 before/after viewport screenshots at 320, 390, 768, 1440 and 1920 px across all pages and both themes. Every pair was pixel-identical. Shared styles and motion files were unchanged. |
| Header, footer and homepage links | PASS | Exercised all nine primary links, nine footer links and ten homepage content actions at both mounts. Checked a single correctly marked active header destination on arrival. |
| Desktop and mobile navigation motion | PASS | Compared native rendered durations, easing and keyframes against the pre-QA build at 390 and 1440 px. Observed the 220 ms outgoing and 600 ms incoming animations. Captured 27 mobile and 29 desktop frames for Books → Press and inspected the menu handoff, stable header and incoming content. |
| Mobile menu and destinations | PASS | Used emulated touch at 320, 375, 390 and 430 px. Checked opening and closing, navigation to all nine destinations with native motion, and the menu closed after arrival. |
| Rapid clicks, history and reduced motion | PASS | Checked rapid consecutive menu clicks, Back and Forward through the resulting navigation, and reduced-motion navigation. Keyboard Escape returned focus to the menu control. |
| Reading preference | PASS | Both themes rendered across the full width matrix. Toggled the preference and verified it after reload and cross-page navigation. |
| Books catalogue | PASS | Four current records, title search, all 36 genre, decade and publication-type combinations at 390 and 1440 px, no-result state for unmatched input, reset, expandable bibliographic information, and cover preview and close. A native dropdown was also exercised with the keyboard. Four covers are transparently labelled as temporary. |
| Biography, Media and Press filters | PASS | Exercised every visible filter and verified the resulting counts at 390 and 1440 px. Checked Biography expansion and live result state, Media portrait filter and current photo, Press review filter, and hidden controls for categories without public records. |
| Archive search, category and PDF behavior | PASS | Checked the public records, title/description search, combined category and query, empty state and reset. In temporary fixtures, a valid local PDF received controls and a redirected or non-PDF response received none. The production data has no local PDF to download. |
| Media lightbox markup and gallery | FIXED AND RETESTED | The initial document had an image tag without a source. The lightbox now inserts the image with a real source and alternative text when opened. Retested the current portrait, on-demand loading, proportions, close and focus return. Tested previous/next and keyboard navigation with a temporary two-photo fixture. [HTML image source requirement](https://html.spec.whatwg.org/multipage/embedded-content.html#the-img-element) |
| Poems and Awards | PASS | The Poems page shows two configured source links and a truthful local availability state. A temporary synthetic two-poem fixture exercised reader movement, preserved line breaks and closing. Awards shows one public record and its citation, while the demonstration award stays hidden. |
| Contact draft and validation | PASS | Confirmed keyboard field order and editable draft text. The email input rejects malformed syntax through native field validity and accepts a valid address. No submit button, form submission, successful-send message or delivery endpoint is configured. |
| Keyboard, focus and accessible layout | PASS | Checked skip link, focus indication, menu wrapping and Escape, dropdown keys, dialog focus return and Back to Top. Checked all pages at actual 200% Chrome zoom at an effective 640 CSS px. Sampled mobile controls under coarse-pointer emulation measured at least 44 px high. Chrome accessibility-tree checks and 36 axe-core scans at 390 and 1440 px in both modes found no automated violations. This does not establish WCAG conformance. |
| Contrast and Georgian typography | PASS | Checked both themes visually, confirmed both local Noto Georgian families loaded in the functional suite, and reran automated contrast checks as part of axe. The stylesheet is unchanged from the [accessibility audit](ACCESSIBILITY-AUDIT.md), which documents measured values for accents, gradients and boundaries that require manual assessment. |
| HTML, JavaScript and SEO | PASS | Parsed all documents with scripting on and off, checked unique IDs, one primary H1 and main landmark, Georgian language, local asset paths and image sources, and checked every JavaScript file with Node. Verified nine distinct titles and descriptions, canonical and Open Graph agreement, parseable JSON-LD and a nine-URL sitemap. No `noindex` found. These are local structure and metadata checks. |
| Cold-cache load and layout stability | PASS | Ten Chrome lab loads across Home, Books, Archive, Media and Press at 390 and 1440 px. Cache disabled, 150 ms latency, 800 kbps down and 2× CPU slowdown. FCP was 2.76–3.17 s. The largest sum of observed layout shifts was 0.00151. These conditions differ from the prior Lighthouse audit. Field performance and a fresh Lighthouse score or LCP comparison were outside this run. |
| Media performance regression | PASS | Three cold loads per build at each width with the same throttling. Median LCP was 2.776 → 2.772 s at 390 px and 2.820 → 2.804 s at 1440 px. Both builds made 13 initial requests and transferred about 370 kB. The full-size photo was requested only after opening the lightbox. These samples indicate no material regression from this fix. |
| Existing external source destinations | FAIL | Read-only GET checks of all 13 distinct citation URLs returned four successful responses. Two Apinazhi URLs returned 402 and seven NPLG/Iverieli URLs returned 410 from this audit connection. The earlier HTTP downgrade of the NPLG biography could not be reproduced because this run did not reach a successful destination. Preserve the citations and reconfirm them in a regular browser before release. |
| Safari desktop | NOT TESTED | Safari 26.5.2 is installed. Its WebDriver refused to create a session because **Allow remote automation** is disabled. Browser settings were left as found. |
| Firefox, mobile Safari and physical devices | NOT TESTED | Firefox was unavailable locally. An iOS simulator and physical mobile devices were unavailable. Chrome's touch emulation is the scope of the mobile compatibility results. |
| Live deployment, Search Console, previews and field performance | NOT TESTED | Used a local repository-style mount. Live HTTPS settings, response headers, indexing, rendered social cards, field metrics and real-device frame pacing remain to be checked after an approved deployment. |
| Production downloads, standalone book scans, in-site literary reader and delivery | NOT TESTED | Temporary fixtures covered PDF controls and reader behavior. No production local PDFs, original book-cover assets, cleared local poems or contact delivery service are configured. |

## Publication blockers and outstanding materials

| Item | Status | Decision or evidence needed |
| --- | --- | --- |
| Visible portrait | REQUIRES USER ACTION | Confirm source, photographer, required credit and documented reuse basis for Home and Media, or approve a rights-cleared replacement. The site already flags this question in Media. The social preview is text-only. |
| Visible date for „სინათლის ნაპირი“ | REQUIRES USER ACTION | Reconcile the displayed 1976 with the 1974 bibliographic evidence. Determine whether they represent distinct editions before editing the displayed year. See the [literary audit](LITERARY-CONTENT-AUDIT.md). |
| Citation availability and URL safety | REQUIRES USER ACTION | Recheck Apinazhi and the National Library destinations independently. Provide approved authoritative alternatives if the publishers no longer serve the records. |
| Biography, Awards and Press evidence | REQUIRES USER ACTION | Timeline entries and the honorary citizenship record still carry review status. Obtain the primary biography sources and honorary-title decision. A usable interview source and some bibliographic details for Press remain missing. |
| Books, Poems, Archive and Media materials | REQUIRES USER ACTION | Collect edition-matched original covers, approved literary texts and archival copies, credits and documented permission. The four designed covers are identified as temporary. Archive and Media use source records when a local authorized file is missing. |
| Working records in the deployment data | REQUIRES USER ACTION | Review `data/content.js` before staging it. Public pages hide demonstration poems, quotes, statistics, awards and provisional archive items, but a downloadable script remains readable. Keep any material intended for private or unpublished use outside the public copy. |
| Contact channel | REQUIRES USER ACTION | Supply approved public details if correspondence is intended. The current draft page can remain in draft-only mode by explicit choice. Activate delivery only as a separate approved task. |

## Files changed

- `pages/media.html` and `assets/js/media.js` for standards-valid lightbox image initialization. The Media script reference has a new cache version.
- `PREPUBLICATION-QA.md` for the testing and deployment report.

## Deployment file inventory

| Include after review | Exclude from the deployment and any public repository |
| --- | --- |
| `index.html`, the eight files under `pages/`, `sitemap.xml` | All audit reports, local README, `.DS_Store`, editor backups and temporary QA fixtures and artifacts |
| `assets/css/styles.css`, all 12 JavaScript files under `assets/js/`, all ten WOFF2 font files and `assets/fonts/OFL-Noto-Georgian.txt` | Unpublished drafts, credentials and any local tooling or private files |
| `assets/images/favicon.svg`, `social-preview.png`, `archive-media-placeholder.svg`, the four portrait WebPs, and both `*-public.jpg` portraits once image rights are cleared | The two original portrait JPEGs without the `-public` suffix and the unused `portrait-placeholder.svg` |
| A reviewed public `data/content.js` and any future approved PDFs referenced under `assets/documents/` | Working data and archival materials that are private, unpublished, unapproved or contain unnecessary personal information |

Stage an allowlisted publish directory. Confirm GitHub Pages Enforce HTTPS and host-root crawl directives during release, then check deployed HTML, response headers, sitemap and excluded paths. A repository-subpath `robots.txt` would not set host-root rules. [Local publishing guidance](README.md) · [Security and deployment inventory](SECURITY-PRIVACY-AUDIT.md) · [SEO audit](SEO-AUDIT.md)
