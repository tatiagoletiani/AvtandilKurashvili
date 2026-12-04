# Avtandil Kurashvili website · Production deployment

3 December 2026

**Release status.** The 44-file package is prepared for local staging. Hold public release until the portrait rights, disputed book date, and unresolved source links have been reviewed. No upload, repository change, or Pages settings change was made.

- Development project: `/Users/tatia/Downloads/avtandil-kurashvili-website`
- Production candidate: `/Users/tatia/Downloads/PRODUCTION-READY`
- Intended public address: [Avtandil Kurashvili on GitHub Pages](https://tatiagoletiani.github.io/AvtandilKurashvili/)

The sibling folder is independent. HTML, CSS, JavaScript renderers, fonts, images and sitemap were copied byte-for-byte. The package adds `.nojekyll` so GitHub Pages can serve it as static files. Only the package's `data/content.js` was prepared separately. It omits 16 unpublished records and removes unused placeholder-image fields from five external-only photo records. It preserves the wording, source URLs and verification labels of the visible records. Existing development files were left intact.

## Complete deployment inventory

Upload the **contents** of the production folder into the chosen publishing directory.

```text
.nojekyll
assets/css/styles.css
assets/fonts/OFL-Noto-Georgian.txt
assets/fonts/noto-sans-georgian-cyrillic-ext.woff2
assets/fonts/noto-sans-georgian-georgian.woff2
assets/fonts/noto-sans-georgian-greek-ext.woff2
assets/fonts/noto-sans-georgian-latin-ext.woff2
assets/fonts/noto-sans-georgian-latin.woff2
assets/fonts/noto-sans-georgian-math.woff2
assets/fonts/noto-sans-georgian-symbols.woff2
assets/fonts/noto-serif-georgian-georgian.woff2
assets/fonts/noto-serif-georgian-latin-ext.woff2
assets/fonts/noto-serif-georgian-latin.woff2
assets/images/avtandil-kurashvili-portrait-320.webp
assets/images/avtandil-kurashvili-portrait-480.webp
assets/images/avtandil-kurashvili-portrait-640-public.jpg
assets/images/avtandil-kurashvili-portrait-640.webp
assets/images/avtandil-kurashvili-portrait-960.webp
assets/images/avtandil-kurashvili-portrait-public.jpg
assets/images/favicon.svg
assets/images/social-preview.png
assets/js/archive.js
assets/js/awards.js
assets/js/biography.js
assets/js/book-cover.js
assets/js/catalogue.js
assets/js/content-security.js
assets/js/home.js
assets/js/main.js
assets/js/media.js
assets/js/motion.js
assets/js/poems.js
assets/js/press.js
data/content.js
index.html
pages/archive.html
pages/awards.html
pages/biography.html
pages/books.html
pages/contact.html
pages/media.html
pages/poems.html
pages/press.html
sitemap.xml
```

All nine pages include their existing title, description, canonical, sharing and structured-data metadata in the HTML. The favicon and text-only sharing card are listed above. The four temporary book covers use HTML, CSS and catalogue data; no separate cover files are required. The six portrait derivatives are in the package for local verification of the current design. Reuse approval is still required before uploading them.

## Excluded from the package

- Local documentation includes `README.md`, `ACCESSIBILITY-AUDIT.md`, `GEORGIAN-EDITORIAL-AUDIT.md`, `LITERARY-CONTENT-AUDIT.md`, `PERFORMANCE-AUDIT.md`, `PREPUBLICATION-QA.md`, `SECURITY-PRIVACY-AUDIT.md`, `SEO-AUDIT.md`, and this report.
- Finder metadata `.DS_Store` and `assets/.DS_Store`, local tests and output, archives, backups, and private configuration stay out.
- The master JPEGs `assets/images/avtandil-kurashvili-portrait.jpg` and `assets/images/avtandil-kurashvili-portrait-640.jpg` stay local. The unused `portrait-placeholder.svg` and the external-only `archive-media-placeholder.svg` are also excluded.
- Working biography, poem, award, Press, document, quotation and statistic records omitted from the staged data are preserved in the development project. Keep the staged data copy in the package. The staged script remains publicly readable after deployment.

## Files already on GitHub

A read-only check of the public default branch `main` at commit `8debf848d182b4d74cb4c1ccf5ca282f2308699d` found these paths in addition to the package allowlist. The table shows whether the existing public website served the exact path during this check. Remove these paths from the publishing checkout during the approved release. Keep any local archival copies you need. [Public repository](https://github.com/tatiagoletiani/AvtandilKurashvili/tree/8debf848d182b4d74cb4c1ccf5ca282f2308699d)

| Paths to remove from the public tree | Current Pages GET |
| --- | --- |
| `GEORGIAN-EDITORIAL-AUDIT.md`, `PREPUBLICATION-QA.md`, `README.md` | 200 |
| `.DS_Store`, `assets/.DS_Store` | 404, still tracked in the public repository |
| `assets/images/archive-media-placeholder.svg`, `assets/images/book-placeholder.svg`, `assets/images/portrait-placeholder.svg` | 200 |
| `assets/images/avtandil-kurashvili-portrait.jpg`, `assets/images/avtandil-kurashvili-portrait-640.jpg` | 200 |

Replace the deployed `data/content.js` with the reviewed production copy. Review the current repository again at release time in case files have changed since this inspection. Removing a file from the current tree leaves earlier commits and previously shared copies intact. If a rights or privacy concern requires historical removal, review that separately before release.

## Remaining publication decisions

| Category | Status and next action |
| --- | --- |
| Technical release gates | The local browser tests are documented below. Once authorized to publish, verify the live branch and folder setting, Enforce HTTPS, and the published package. Check that the old report and image paths stop resolving. Safari, Firefox and physical mobile devices remain outside this run. |
| Copyright and provenance | Confirm the source, photographer, required credit and documented reuse basis for the existing portrait, or approve a rights-cleared replacement. Obtain permission or another documented basis before adding photos from external archives, authentic book covers, poems or scans. |
| Unverified literary information | Reconcile the visible 1976 date for „სინათლის ნაპირი“ with 1974 bibliographic evidence. Biography and honorary-title records need stronger primary evidence. Preserve the existing review labels. |
| Source availability | The prior QA found two Apinazhi responses with status 402 and seven NPLG/Iverieli responses with status 410 from its audit connection. Recheck the citations independently and use approved replacements only if available. |
| Missing original materials | Authentic book covers, additional photographs, locally cleared poetry and downloadable archival documents are missing. The existing site transparently uses designed covers, external records and availability notices. Those gaps can remain if that editorial scope is accepted. |
| Contact | The local draft still has no delivery service. Decide whether the draft-only page is acceptable for release. If a working contact channel is required, approve the recipient, service and collection terms and test delivery separately. |
| Optional after release | Submit the sitemap in Search Console, verify social cards on sharing platforms, and repeat field performance and assistive-technology checks. A repository-subpath `robots.txt` would not set host-root crawl directives. |

[Pre-publication QA](PREPUBLICATION-QA.md) · [Literary audit](LITERARY-CONTENT-AUDIT.md) · [Security and privacy audit](SECURITY-PRIVACY-AUDIT.md) · [SEO audit](SEO-AUDIT.md)

## Manual upload after approval

1. Open the existing repository in GitHub Desktop, or clone it to a separate local checkout. Fetch and pull the latest changes. In GitHub **Settings → Pages**, note the publishing branch and directory. These instructions assume branch deployment from the root of `main`. For an existing `/docs` or Actions deployment, use its configured publishing directory or workflow and preserve its configuration unless you explicitly switch it. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Record the current successful Pages deployment and its commit SHA. Keep a private local copy of that revision before replacing files. Review the rights and editorial decisions above before any upload.
3. Copy the contents of `PRODUCTION-READY` into the selected publishing directory. Keep `index.html`, `.nojekyll`, `sitemap.xml`, `pages/`, `assets/`, and `data/` at the same level. Finder can show hidden files with **Command + Shift + Period**. Keep the checkout's `.git` and any necessary GitHub workflow files.
4. Remove the obsolete paths listed above from the publishing checkout. Check the GitHub Desktop change list for the replacements and deletions before committing. A single commit keeps the HTML, scripts, fonts, and images in sync. Pushing to the current Pages publishing branch may deploy immediately, so push only when release is authorized.
5. Confirm the branch and publish directory in **Settings → Pages** and enable **Enforce HTTPS** when available. Wait for the Pages deployment to succeed. Open all nine public URLs, test a mobile menu destination, night mode and the gallery, and open the sitemap and social image directly. Check that the old report and original JPEG paths no longer return site content. [GitHub Pages HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Rollback

1. If a release was committed locally but has not been pushed, leave the live branch untouched and use the recorded clean checkout or private backup to prepare a corrected commit.
2. After publication, identify the last successful deployment SHA. Restore the necessary website files from that revision as a **new commit**, with current exclusion and rights decisions applied. A whole-commit revert is appropriate only after reviewing the resulting file list. Reverting a release that removed obsolete files can restore those public files. Avoid force-pushing the publishing branch. [Revert a commit in GitHub Desktop](https://docs.github.com/en/desktop/managing-commits/reverting-a-commit-in-github-desktop)
3. Push the approved rollback commit to the configured publishing branch. Wait for Pages to finish, then recheck the homepage, an internal page, the sitemap, and the excluded URLs.

## Local verification of the production candidate

For a quick repeat of the root-path preview, run this from Terminal and open [http://localhost:8000/](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory /Users/tatia/Downloads/PRODUCTION-READY
```

The verification runs used an isolated loopback HTTP server that served the exact sibling folder at both the root and `/AvtandilKurashvili/`. HTML and JavaScript syntax, CSS/font references, image paths, canonical links, sharing metadata, structured data and all nine sitemap URLs were checked locally. The package file list exactly matched the 44-file inventory above.

| Check | Result |
| --- | --- |
| Direct loading and assets | All nine pages loaded independently at both local mounts. Header and footer links, ten homepage actions, local fonts, images, styles and scripts resolved. No JavaScript exceptions or failed local page or asset loads were recorded. |
| Desktop, tablet, mobile and night reading | Chrome tested every page at 320, 390, 768 and 1440 CSS pixels in both modes, for 72 configurations. No page-wide horizontal overflow was found. All 72 viewport screenshots matched the development build pixel-for-pixel. Reading preference persisted through navigation and reload. |
| Navigation and transitions | All nine mobile menu destinations completed at 320, 375, 390 and 430 CSS pixels. Desktop and mobile transition timings, easing and keyframes matched the development build. Rapid mobile clicks, browser Back and Forward, and reduced-motion behavior passed. |
| Page interactions | Passed Biography category filtering and expansion, Books search, combined filters and preview, Archive search and category filtering, Media gallery and lightbox, Press filtering, Poems and Awards source actions, Back to Top, and the draft-only Contact fields. Temporary server fixtures checked allowed PDF controls without adding a real download to the package. |
| Accessibility regression sample | 36 Chrome axe scans at 390 and 1440 CSS pixels in both reading modes reported no automated violations. |
| Public package boundary | The inventory matches the folder exactly. Only the staged data differs from an existing file in the development project. Known excluded paths were checked locally, and original project files were verified against their pre-packaging checksums. |
| Live deployment scope | The existing site and public repository were inspected read-only. The new package was never uploaded or tested on live hosting. |
