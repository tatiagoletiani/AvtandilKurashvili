# Content scalability audit

Chrome testing used an isolated localhost site under a repository-style subpath. Synthetic records were supplied by the temporary server and were never written to the development data file. The viewport matrix was 320px, 400px, 768px and 1440px.

## Findings and corrections

| Area | Finding | Correction |
| --- | --- | --- |
| Books | Very long titles could grow conceptual covers beyond their 2:3 frame and push text into the artwork. New genres and publication types were absent from the fixed menus. | The cover keeps its proportions and limits the title within the artwork. The full title remains in the catalogue heading and cover preview. New public genre and type values extend the existing menus. Missing or invalid years stay unknown, and a failed cover uses the labelled conceptual treatment. |
| Public records | The homepage preview could expose a dated working record, and Media could render working records or local photographs without an explicit rights status. | A shared display rule now requires a nonempty title, an explicit publication-facing verification status and a record that has not been marked private. Existing source and permission requirements still apply on each page. The Media rights guard retains the existing review notice on the current portrait. |
| Biography | A dated event with a missing display label could show a blank year. Undescribed timeline titles used a different escaping path. | The label falls back to the numeric year or a clear unknown-year label. Both title paths render text consistently. Events in the same year still receive separate entries and disclosures. |
| Poems | Missing bibliographic metadata could leave a separator by itself, and closing a long poem required touch users to scroll back to the top. | Optional metadata is composed only where present. The reader can display the approved source link, and its existing Close button stays reachable while scrolling. |
| Archive | New document categories were not added to the existing category dropdown. Missing descriptions could enter the search string as implementation values. | The dropdown includes categories from public records, and omitted metadata stays explicit or empty as appropriate. The existing PDF availability checks are still in place. |
| Media | Missing thumbnail candidates and unavailable full images could display broken images. A gallery image without alt text could be announced without a useful name. | The gallery retries the full file when an optimized thumbnail fails. If the photo remains unavailable it becomes a text record. The lightbox can recover using an available thumbnail, and the title is the fallback alternative text. |
| Press and Awards | Some incomplete entries displayed empty description or institution blocks and source labels without supporting text. | Optional paragraphs render when present. Source actions remain guarded by usable URLs. Dates and sources use neutral availability wording when needed. |

## Browser results

| Collection | Test and result |
| --- | --- |
| Books | Tested **4, 20, 50 and 100** records at each of the four widths. Long Georgian titles, missing and failed covers, the real-image branch, unknown dates, search, empty results, combined filtering and reset passed. The visible catalogue order matched the array order. The catalogue has no separate sort control. |
| Poems | Tested 36 eligible test poems and the existing permission gate, including a denied record and an unverified record. The long test text retained all 78 lines and blank stanza breaks. Pagination, mid-poem dismissal and focus return passed at every width. |
| Biography | Tested 36 additional events, including 24 sharing one year and events with longer expandable descriptions. The filtered timeline, expanded state, year fallbacks and homepage draft exclusion passed. |
| Archive | Tested 40 public records, including a new category and documents with incomplete descriptions. Search and reset passed. The valid local PDF alone received download actions when tested alongside a missing file and a non-PDF response. A duplicated file reference produced only one availability probe per page load. Downloaded PDF bytes matched the isolated file. |
| Media | The enlarged library category contained 36 public entries, with 21 previews and 15 text references after image and rights fallbacks. Tall and wide image cases, missing optimized candidates, missing full images, alt fallback and the lightbox passed without broken visible images. |
| Press and Awards | Tested an expanded Press collection with 22 public interviews, more newspaper entries and varied source fields. The Interviews filter appeared automatically. Awards rendered eight sourced records and omitted the unsupported record. |
| Portraits | Substituted a tall temporary image on Home and Biography at all four widths. Both retained their existing frame and fit behavior. The responsive candidates and separate share-card replacement steps are documented in the guide. |
| Original site regression | Compared all nine public pages at all four widths in both reading modes. Rendered copy, typography, palette and resting component geometry matched the baseline. The checked axe rules reported no violations. The main interactions and HTML/SEO checks passed. |

Selected Chrome screenshots of the enlarged collections were inspected at 400px and 1440px. The test artwork used a local sample image for the authentic-cover rendering path because the current catalogue has no supplied original cover to use in that branch.

## Maintenance boundaries

- The catalogue and collections still render client-side. The largest completed book test used 100 entries. There is no paging, CMS, backend or database.
- Homepage featured copy, the Biography introduction, curated no-script lists and page descriptions remain independently edited. The shared cover component already reads its art and year from the book record. The guide identifies the other intentional copies to review when a factual edit affects them.
- Archive checks local PDF availability. Books’ optional PDF link assumes an uploaded local file or a confirmed external URL, so the guide includes a preview check when adding one.
- Physical devices, Safari, Firefox and live external source availability were outside this local Chrome review. The visual test fixtures cannot establish historical or publication rights.

## Files and cleanup

Changes were limited to page renderers and their shared publication and cover helpers in `assets/js/`, the relevant stylesheets in `assets/css/`, and stylesheet or script version references in the affected HTML pages. The content data file, portraits, existing PDF assets, navigation scripts, page-transition logic, and SEO metadata were preserved.

All temporary records, fixture images and PDFs, isolated copies, screenshots and browser profiles created for this review were removed after verification. GitHub, backups and the existing PRODUCTION-READY folder were left untouched.
