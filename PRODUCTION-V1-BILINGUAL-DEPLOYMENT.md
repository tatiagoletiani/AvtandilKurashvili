# Version 1.0 bilingual deployment

Prepared locally on 5 December 2026. Package location is `/Users/tatia/Downloads/PRODUCTION-V1-BILINGUAL`.

## Why English was unavailable

The live Georgian homepage and Books page returned HTTP 200. The English homepage at `/AvtandilKurashvili/en/` and English Books page at `/AvtandilKurashvili/en/books.html` returned HTTP 404. The Georgian switcher already points to `en/`. The latest public deployment record points to `main` at commit `1bdd689d54af3e0a124deb4665f12d02be8b9aef`. Its Git tree contains zero `en/` paths, even though the separate development project contains all nine English pages. Publishing the complete bilingual file tree is the fix. Exact publishing settings require repository-owner access. [Public source tree](https://github.com/tatiagoletiani/AvtandilKurashvili/tree/1bdd689d54af3e0a124deb4665f12d02be8b9aef) · [Public deployment records](https://api.github.com/repos/tatiagoletiani/AvtandilKurashvili/deployments)

## What was packaged

- 75 public files, including nine Georgian and nine English HTML pages, 12 stylesheets, 14 shared and page scripts, two data scripts, ten font files and their license, 16 live image assets, `sitemap.xml` and `.nojekyll`.
- The public Georgian data export excludes 16 unpublished records and five unused placeholder-image references. English translations and visible verification labels were preserved. The HTML pages that use the export have a release-specific cache key for it. No development website files were edited.
- The allowlist excludes local audit reports, backups, previous portrait exports, unused image variants, test files, source-image masters and `.DS_Store`. The current portraits, CSS, JavaScript and other referenced assets were copied byte-for-byte. The existing Contact notice remains visible with the draft form inactive.

## Verification

| Status | Check and result |
| --- | --- |
| PASS | Local HTTP server mounted the clean staging folder at `/AvtandilKurashvili/`. Chrome loaded all 18 routes in light and night-reading modes at 320, 375, 390, 768, 1024, 1440 and 1920px. Across 252 cases there were no failed page-resource requests, uncaught JavaScript exceptions, horizontal overflow or overlapping visible header controls. Each route showed one correct active navigation item. The 18 root-mounted routes also loaded. |
| PASS | On desktop and mobile in both reading modes, KA/EN linked to the equivalent page in both directions. Tested mobile navigation, browser history, search and filter controls, archive empty results, supported dialogs and back-to-top. |
| PASS | Chrome measured native outgoing and incoming animations on three representative desktop and mobile routes, including a language switch. The outgoing step was 220ms with `ease-in` and moved to −5px. The incoming step was 600ms with `cubic-bezier(0.22, 1, 0.36, 1)` and started at 12px. Reduced-motion navigation and the reading-mode control passed. |
| PASS | Checked both languages’ HTML, canonicals, `hreflang`, social preview files, sitemap, relative paths and stylesheet font references. All 16 JavaScript files parsed. The 18 rendered main-content captures, including metadata and source links, matched development. The final Downloads copy matched the 75-file staging manifest and its file hashes. |
| PARTIAL | Probed 13 distinct external citations with HTTP range requests. Ten returned bytes over HTTPS, including the 1984 review PDF. The National Library biography redirected to HTTP before returning bytes. Both Apinazhi pages returned HTTP 402. This was a reachability check. Full PDF download and source-content accuracy remain unverified. |
| PENDING | Live verification of the **new** package follows manual deployment. This run used Chrome on macOS and emulated mobile viewports. Safari, Firefox and physical devices were outside this run. |

## Publication blockers and owner decisions

1. **Clear portrait reuse before uploading.** Confirm the rights holder, permission to publish, and the required credit for the sofa portrait and the Media copy. The files are included for local review. Approval of the composition is distinct from approval to publish the underlying photograph.
2. **Confirm or approve the current editorial scope.** The disputed publication year for „სინათლის ნაპირი“, other edition details, biographical citations and the municipal honorary-citizen record still need source review. Approve the provisional English titles, existing verification labels, source-only Poems and Archive sections, and the Contact notice. Publishing full literary texts or archival images requires an established reuse basis.
3. **Review citation availability.** Retest the two Apinazhi links in a normal browser and decide whether to retain them or provide authoritative replacements. Check the National Library HTTP redirect and obtain the complete 1984 review PDF if needed. Original citation URLs were preserved in the package.

[Final release QA](FINAL-RELEASE-QA.md) · [Final editorial review](FINAL-EDITORIAL-REVIEW.md)

## Manual upload after clearance

1. Open the `tatiagoletiani/AvtandilKurashvili` repository on GitHub and go to **Settings → Pages**. Confirm the publishing branch and folder. The observed deployment is from `main`. If it says **Deploy from a branch → main → / (root)**, use the repository root in the steps below. If it says **/docs**, use that directory instead. If it says **GitHub Actions**, check the workflow’s upload directory and source branch before replacing files. Keep the existing source setting. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Open the repository in GitHub Desktop, switch to its publishing branch, fetch and pull, and confirm the working copy is clean. Record the current production commit so you can revert your upload if necessary. Choose **Repository → Show in Finder**.
3. In the publishing directory, move the current `assets/`, `data/`, `pages/` and any `en/` to a separate local checkpoint. Move the old `index.html`, `sitemap.xml` and `.nojekyll` there as well if present. Then copy the **contents** of Downloads’ `PRODUCTION-V1-BILINGUAL` into the publishing directory. Use **Command–Shift–.** in Finder to see and copy the hidden `.nojekyll` file. Confirm that `index.html`, `en/index.html`, `pages/books.html` and `en/books.html` are directly under the correct publishing directory structure. A folder named `PRODUCTION-V1-BILINGUAL` should never appear inside that directory.
4. If the goal is a public-only publishing branch, move the old root development Markdown files and `.DS_Store` listed below into the local checkpoint too. Review the deletions and retain any unrelated Git or workflow files. These removals clean the current branch and published output. Previously committed files still exist in Git history.
5. In GitHub Desktop, verify all nine `en/*.html` files are included, along with `data/content.en.js`, all shared assets and `.nojekyll`. Review the changes, commit them on the publishing branch, and click **Push origin**. Wait for the Pages deployment in the repository’s **Actions** tab to succeed.
6. In a private browser window, verify the Georgian homepage, the English homepage, English Books and the sitemap. Switch KA → EN → KA on a homepage and an internal page. Confirm the live files load and the current GitHub tree shows all nine English HTML files. If the deployment fails, revert the release commit in GitHub Desktop, push the revert, and wait for Pages to redeploy. [Georgian homepage](https://tatiagoletiani.github.io/AvtandilKurashvili/) · [English homepage](https://tatiagoletiani.github.io/AvtandilKurashvili/en/) · [English Books](https://tatiagoletiani.github.io/AvtandilKurashvili/en/books.html) · [Sitemap](https://tatiagoletiani.github.io/AvtandilKurashvili/sitemap.xml)

The observed public tree already contains the following development files excluded from this package. The clean `assets/` replacement also omits its nested `.DS_Store` and obsolete image variants and placeholders.

```text
.DS_Store
ACCESSIBILITY-AUDIT.md
BILINGUAL-IMPLEMENTATION-REPORT.md
CONTENT-MANAGEMENT-GUIDE.md
CONTENT-SCALABILITY-AUDIT.md
FINAL-EDITORIAL-REVIEW.md
FINAL-REGRESSION-REPORT.md
GEORGIAN-EDITORIAL-AUDIT.md
LITERARY-CONTENT-AUDIT.md
PERFORMANCE-AUDIT.md
PREPUBLICATION-QA.md
PRODUCTION-DEPLOYMENT.md
README.md
SECURITY-PRIVACY-AUDIT.md
SEO-AUDIT.md
TRANSLATION-REVIEW.md
```

## Complete production inventory

```text
.nojekyll
assets/css/archive-editorial.css
assets/css/awards-editorial.css
assets/css/bilingual.css
assets/css/biography-editorial.css
assets/css/books-editorial.css
assets/css/contact-editorial.css
assets/css/home-editorial.css
assets/css/media-editorial.css
assets/css/mobile-editorial.css
assets/css/poems-editorial.css
assets/css/press-editorial.css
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
assets/images/author-portrait-sofa-1280.webp
assets/images/author-portrait-sofa-1440.jpg
assets/images/author-portrait-sofa-1440.webp
assets/images/author-portrait-sofa-320.webp
assets/images/author-portrait-sofa-480.webp
assets/images/author-portrait-sofa-640.jpg
assets/images/author-portrait-sofa-640.webp
assets/images/author-portrait-sofa-768.webp
assets/images/author-portrait-sofa-960.webp
assets/images/avtandil-kurashvili-portrait-320.webp
assets/images/avtandil-kurashvili-portrait-640-public.jpg
assets/images/avtandil-kurashvili-portrait-640.webp
assets/images/avtandil-kurashvili-portrait-public.jpg
assets/images/favicon.svg
assets/images/social-preview-en.png
assets/images/social-preview.png
assets/js/archive.js
assets/js/awards.js
assets/js/biography.js
assets/js/book-cover.js
assets/js/catalogue.js
assets/js/content-security.js
assets/js/home.js
assets/js/language-navigation.js
assets/js/localization.js
assets/js/main.js
assets/js/media.js
assets/js/motion.js
assets/js/poems.js
assets/js/press.js
data/content.en.js
data/content.js
en/archive.html
en/awards.html
en/biography.html
en/books.html
en/contact.html
en/index.html
en/media.html
en/poems.html
en/press.html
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

The bilingual package passed local technical checks. Live English service will remain unavailable until the complete package is published. Copyright clearance and the owner decisions above still apply.
