# Security and privacy audit

3 December 2026 · Local review of the nine-page Avtandil Kurashvili literary archive.

## Findings and corrections

| Severity | Finding | Correction or remaining exposure |
| --- | --- | --- |
| Medium | Page renderers inserted editable editorial text and URLs into HTML templates. Records are repository-controlled. The review found no direct path from a visitor's search, form draft, or URL parameters into those templates as HTML. A future imported or edited record could still be interpreted as markup. | Escape text and quoted attributes, restrict verification classes to supported values, and validate URLs before rendering. Source actions accept absolute HTTPS links without credentials. Images and Archive PDFs must resolve under the corresponding project asset directory. Media dimensions and responsive image candidates are checked. |
| Medium | The site had no document-level restriction on which scripts, styles, or remote resources the browser could load. | All nine HTML pages now declare an early Content Security Policy (CSP). It permits local scripts, styles, images, fonts and same-origin requests. The existing inline reading-mode bootstrap is authorized by its exact SHA-256 hash. Arbitrary inline scripts and event handlers, frames, plug-ins, base URL overrides, and browser form submissions are blocked. The hash must be regenerated in every page if that bootstrap changes. |
| Medium | The previous README recommended uploading the whole working folder. Reports, Finder metadata, original photos, and working records could become public. A hidden or filtered record in `data/content.js` remains readable from that file directly. | README now directs maintainers to the publish inventory below. Existing working records and local files were preserved. Review the content data included in each release and stage a public-only copy if any records must stay private or unpublished. |
| Low | Two portrait JPEGs carried embedded export metadata, including a third-party identifier. | The homepage and Media use new public JPEG copies with that metadata stripped. Decoded pixels match the originals exactly. Keep the originals out of the publish directory. Confirm reuse rights separately. |
| Low | Source links start on HTTPS, but third parties control redirects and availability. | Preserved the original citation destinations. Static and rendered links that open a new tab use `noopener noreferrer`. The site also declares `same-origin` referrer handling so cross-origin requests do not receive the referring page's address from this site. See source checks below. |
| Low | Archive document availability checks followed redirects using ordinary browser request defaults. | Archive checks only validated project PDF paths, uses a same-origin HEAD request without credentials, rejects redirects, and shows local file actions only after a successful PDF media-type response. The Books and Archive search forms explicitly cancel ordinary form submission while keeping local filtering and reset behavior. |
| Informational | The Contact page has an editable draft UI. It has no submit control, delivery endpoint, storage handler, or third-party form integration. | The existing Georgian notice explains that sending is unavailable. Spam protection and server-side validation are inapplicable to the current draft. Browser autofill or session restoration can still retain field values according to the visitor's settings. |
| Informational | The local text-file scan and configuration review found no recognizable API keys, passwords, access tokens, private keys, literal email addresses, or local filesystem paths. | The project includes public literary names, biographical material and citations. The scan covers recognizable patterns and the current working tree. Git history, repository settings and hosted deployment contents were outside the local scan. |

The CSP is a second layer over output escaping and URL checks. It trusts same-origin files, so never serve secrets, private files or arbitrary user-provided files on the site origin. An allowed path or file extension does not establish a document's publication rights or safety. Review future public PDFs and strip unnecessary document metadata before staging them.

## Privacy and external services

- **Storage.** The site uses one persistent browser key, `reading-mode`, for light or night-reading mode. The code creates no cookies or session storage and includes no analytics or advertising tags. Local storage is scoped to the origin, so the GitHub Pages repository path does not isolate it from other sites served on the same origin.
- **Network.** Images, styles, JavaScript and both Noto Georgian font families load from the site itself. Fonts ship with their Open Font License. No third-party scripts, remote fonts, media embeds, or form services are configured. Archive can request the metadata of a configured same-origin PDF. Contact draft values are not transmitted by the site.
- **Hosting and citations.** GitHub documents collecting and storing visitors' IP addresses for security. If a reader follows a citation, the destination can receive the reader's IP address and use its own logging, cookies or other technologies. Current external citation hosts are the National Parliamentary Library of Georgia and Iverieli, the University of Georgia's Georgian Humanities Scholarly Search, the Kutaisi library catalogue, Apinazhi, Litclub, and the publisher at `sak.ge`. Open Graph and canonical metadata do not fetch those URLs during an ordinary page load. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- **Citation checks.** All configured source destinations reviewed start with HTTPS. Read-only HEAD checks followed redirects. The scholarly bibliography, Litclub, Kutaisi catalogue and publisher responded with HTTP status 200 over HTTPS. The audit connection returned status 402 for the Apinazhi URLs and 410 for NPLG/Iverieli URLs, so availability and redirects for those citations remain unconfirmed. Recheck them in a regular browser before publication. No source was removed or repointed based on these responses.

Suggested Georgian privacy notice for the owner to review before publication:

> საიტი თქვენს ბრაუზერში ინახავს მხოლოდ კითხვის რეჟიმის არჩევანს. საიტი არ იყენებს ანალიტიკას ან ქუქი-ფაილებს და საკონტაქტო გვერდიდან შეტყობინებას არ აგზავნის. ჰოსტინგის მომწოდებელი GitHub უსაფრთხოების მიზნით აღრიცხავს ვიზიტორთა IP მისამართებს. გარე ბმულებზე გადასვლისას მოქმედებს შესაბამისი საიტის კონფიდენციალურობის პირობები.

The notice is a factual draft. Review it against the deployed site's behavior and the operator's obligations before publishing. No cookie banner was added.

## GitHub Pages protections and limits

- Enforce HTTPS through GitHub Pages settings and verify the live repository URL. The HTML policy operates inside the page. It does not configure HTTPS redirection or the server's response headers. [GitHub Pages HTTPS documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- A meta CSP cannot enforce `frame-ancestors` or run in Report-Only mode. The current `frame-src 'none'` limits frames loaded by the archive itself. To control other sites embedding the archive, use a host or edge layer that can send a `Content-Security-Policy` response header with an appropriate `frame-ancestors` directive. Custom HSTS, Permissions-Policy, X-Content-Type-Options and X-Frame-Options would also require control of response headers. This project did not configure or verify those live headers. [MDN CSP guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) · [MDN frame-ancestors reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)
- The GitHub Pages project subpath gives the site a URL prefix, not its own origin or private storage space. Static hosting provides no application backend or private contact form. If contact submissions are approved later, choose a vetted service, collect only necessary fields, decide who receives them and how long they are kept, and implement server-side validation and anti-abuse limits before opening submissions.

## Deployment file inventory

| Publish after review | Keep outside the deployment and any public source repository |
| --- | --- |
| `index.html`, the eight files under `pages/`, and `sitemap.xml` | All audit reports, this report, local README, `.DS_Store`, editor backups, temporary test files and unpublished working materials |
| `assets/css/styles.css`, all 12 JavaScript files under `assets/js/`, all ten `assets/fonts/*.woff2` files and `assets/fonts/OFL-Noto-Georgian.txt` | Original `avtandil-kurashvili-portrait.jpg` and `avtandil-kurashvili-portrait-640.jpg`, plus the unused `assets/images/portrait-placeholder.svg` |
| `assets/images/favicon.svg`, `social-preview.png`, `archive-media-placeholder.svg`, the four portrait WebPs, and the two `*-public.jpg` portrait copies | Private scans, correspondence, metadata-bearing masters, credentials and any documents without publication approval |
| Reviewed `data/content.js`. Include only records safe to expose as a downloadable script. | The working copy of `data/content.js` if it contains records intended to stay private or unpublished |
| Any future approved PDFs referenced by public records under `assets/documents/` | Any archive file that still requires rights, personal-data, or provenance review |

## Before publication

1. Build a curated publish directory and inspect it for unpublished data and incidental files. Use that directory as the deployment input. If earlier versions were pushed, review the public repository, its history and any existing deployment separately. If a credential is ever found, rotate it even if the file is subsequently removed.
2. Confirm image reuse rights and archive permissions. Review all downloadable editorial data and source-link redirects, particularly those the audit connection could not confirm.
3. Enable or confirm Enforce HTTPS and verify the live site after a future deployment. Check actual response headers and ensure files excluded from the publish inventory cannot be requested. Confirm that the proposed privacy notice reflects the live deployment.

## Files changed

- Security policy and referrer settings in `index.html` and all eight `pages/*.html` documents. Content pages also load the shared validation script and use updated asset versions.
- New `assets/js/content-security.js`. Hardened `archive.js`, `awards.js`, `biography.js`, `book-cover.js`, `catalogue.js`, `home.js`, `media.js`, `poems.js`, and `press.js` in the same directory.
- Two metadata-stripped public JPEGs under `assets/images/`. Updated the homepage fallback markup and the two portrait paths in `data/content.js`. Original JPEGs were preserved.
- `README.md` publishing guidance and this report. Stylesheet, shared navigation and motion scripts, sitemap, SEO metadata, literary wording and verification data are unchanged.

## Tests performed

- Reviewed all nine HTML files, data and scripts for credential patterns, personal information, local paths, input handling, external requests, escaping, links, storage, and form behavior. Checked binary image metadata and inspected SVG markup. Checked all JavaScript files with Node's syntax checker.
- Validated all nine inline-script hashes and checked the local asset references, HTTPS citation attributes, and preserved SEO metadata. Compared public JPEGs to the originals with Pillow. The decoded pixels are identical and the export metadata is absent from the deployed variants.
- Ran read-only HEAD checks of existing external source URLs. Results and unresolved destinations are recorded above.
- Tested all nine pages in headless Chrome at 390px mobile emulation and 1440px desktop under the GitHub Pages-style repository prefix. Also loaded all nine at the localhost root. All 18 before-and-after viewport screenshots were pixel-identical. Header, content and image geometry matched, and mobile and desktop native page-transition timing, easing and keyframes matched the baseline.
- Exercised Biography expansion; catalogue search, reset and previews; Archive search and reset; Media filters and lightbox; Press filters; reading-mode switching; back-to-top; and the editable Contact draft. Inspected rendered source actions on Awards and Poems and new-tab link attributes across all pages and checked that normal browsing initiated no third-party requests. Observed no runtime exceptions, failed normal local resource loads, or baseline CSP violations.
- Used temporary local fixtures to verify that HTML-like editorial text appears literally, an unsupported source URL produces no action, the CSP blocks an unapproved inline script, and Books and Archive search forms prevent native submission. For Archive PDFs, observed one valid test file receive download controls. The redirect case was not followed, and an HTML response produced no download controls. The PDF probes sent no cookies.
- Git history, live GitHub Pages settings and headers, and account-level security controls were not available to the local audit. No files were pushed or published, and no contact or tracking service was activated.
