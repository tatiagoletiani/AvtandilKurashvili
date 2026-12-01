# Avtandil Kurashvili website pre-publication QA

30 November 2026. The audit used Chrome 158 on macOS, the local site at `localhost:8000`, a temporary local server mounted at `/AvtandilKurashvili/`, and read-only HTTP checks of the published site. All changes were made locally. [Published GitHub Pages site](https://tatiagoletiani.github.io/AvtandilKurashvili/)

## Passed checks

- **Responsive layout.** All nine pages were rendered at 1440, 1280, 1024, 768, 390 and 320 CSS pixels in both reading modes, for 108 configurations. The checks found no page-wide horizontal overflow, sampled heading or paragraph clipping, footer overflow or loss of sticky-header alignment. Another 18 renders used actual 200% Chrome zoom on a 1440 px browser window. Chrome reported a 720 CSS px viewport and a device pixel ratio of 2. Both modes passed the same layout checks.
- **Accessibility.** axe-core reported no automated violations in 54 page scans across desktop, mobile width and browser zoom. Keyboard checks exercised the skip link, focus outlines, mobile-menu focus and Escape, biography category traversal, media dialog focus and Escape, and Back to top. Chrome touch emulation measured the menu, reading-mode toggle and dialog close at 44 px high or more, and the tested search fields and filter buttons at 42 px or more.
- **Contrast.** The main and muted text on the cream background measured 12.67:1 and 5.70:1. Their night-reading equivalents measured 15.05:1 and 10.55:1. Burgundy on cream measured 8.47:1. The selected dark-mode control outline measured 4.30:1 against its green background. axe requested manual review of individual elements, including timeline text, the reading-mode label and the Contact message field. The checks target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/).
- **Page functionality.** Biography timeline expansion and filters, Books search and date filters, reset and details, Archive search and category filters, Media category filters and the current photo, and Press category counts passed their Chrome checks. Both searches showed the no-results state and recovered after clearing or changing the query. Night-reading mode persisted across navigation and could be toggled back. The Poems availability message and the Awards availability fallback were checked with current data and an Awards test fixture. Contact retains the draft while typing and provides no submission action.
- **Navigation and dialogs.** The nine header links, nine footer links and ten homepage actions reached their destinations at both localhost root and the exact local project subpath. Mobile navigation, browser Back and Forward, and reduced-motion behavior passed. The Media gallery, book-cover preview and poem-reader dialogs fit within the viewport at all six widths in both modes, for 36 open-dialog checks. Gallery previous and next controls passed with a two-photo fixture.
- **Requests and assets.** The responsive Chrome matrix reported no JavaScript exceptions or failed page and asset requests. All nine deployed page destinations returned HTTP 200 in read-only tests, as did the live portrait and favicon. Of 13 distinct outbound source URLs checked, 11 responded successfully. The National Parliamentary Library biography URL redirects to HTTP before returning 200.
- **Search and sharing metadata.** All nine local pages have unique Georgian titles and descriptions, `lang="ka"`, Georgian Open Graph metadata and matching canonical and Open Graph URLs. The image and favicon references point to existing files. All nine canonical URLs appear in a parseable sitemap, and no local filesystem URLs are present in the HTML, CSS or JavaScript.

## Problems found and fixed

- Mobile navigation could open without moving keyboard focus into the links. Focus now moves as the menu opens, the area behind the menu is inert, and Escape restores focus. Back to top stays out of the tab order while hidden and returns focus to the main content after activation. The reading-mode control and Back to top include the visible action in their accessible names.
- The biography timeline used an unsupported ARIA label on a generic container. It is now a named region. Filter controls use labelled groups, and the shared stylesheet increases the size and some borders of interactive controls.
- In sampled baseline renders, late content moved the layout on Press at 1440 px (0.358), Books at 390 px (0.378) and Media at 200% zoom (0.120). The footer now renders directly from HTML. The shared stylesheet reserves initial space for late-rendered lists and stabilizes result counters. Ten post-fix cold-cache loads on the homepage, Books, Archive, Media and Press at 390 and 1440 px recorded layout-shift sums of **0.001–0.031**. Chrome emulated 150 ms latency, about 800 kbps download and a 2× CPU slowdown. First contentful paint in those samples was **1.5–2.3 seconds**. Field performance was outside the test scope.
- The Georgian font stylesheet is discovered directly from the page head with preconnects for the font service. Both Noto Georgian families loaded in Chrome. The test still identified the font stylesheet, the shared site stylesheet and the small first-paint reading-mode script as render-blocking. The homepage and gallery now use a smaller portrait where appropriate. The 640 px asset is 144,608 bytes versus 271,639 bytes for the 1440 px original. The original still serves the full-size gallery image and social sharing.
- Added canonical URLs, absolute sharing-image metadata and `sitemap.xml` using the verified GitHub Pages project URL. The revised Contact and Press descriptions reflect their current content. The site lives below a repository subpath, so a project-level `robots.txt` would be outside the host-root location used by crawlers. [Google’s robots.txt location rules](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)

## Unresolved

- Two Afinaži links return **HTTP 402 `DEPLOYMENT_DISABLED`** with either hostname variant. The source URLs remain in the local site. [Poems source](https://www.apinazhi.ge/article/757-ავთანდილ-ყურაშვილი-ლექსები) · [Press author profile](https://apinazhi.ge/author/ავთანდილ%20ყურაშვილი)
- The deployed version still reflects the earlier build, and its sitemap returns 404. The updated sitemap, metadata and behavior remain local.
- The source, photographer and publication permission for the existing portrait remain open in the Georgian editorial audit. The SEO metadata reuses that image. `GEORGIAN-EDITORIAL-AUDIT.md` records the rights question.

## Tests not performed

- Live behavior of the updated build on GitHub Pages, social-platform card rendering, search indexing and real-user performance. The browser’s reduced-motion mode was verified. A normal-motion cross-document animation was not captured in the headless navigation run.
- Safari, Firefox, physical mobile devices and a screen-reader walkthrough. These results do not establish complete WCAG conformance.
- Public downloads, authentic book-cover previews and authorized in-site poem reading with production materials. There is no downloadable local PDF, authentic cover or authorized poem in the public data. Book-cover and poem dialogs were exercised using temporary browser-only fixtures. Contact delivery has no implementation to test.

## Files changed

- `index.html` and all eight `pages/*.html` files
- `assets/css/styles.css`
- `assets/js/main.js`, `assets/js/motion.js`, `assets/js/media.js`
- `data/content.js`
- `assets/images/avtandil-kurashvili-portrait-640.jpg`
- `sitemap.xml`
- `PREPUBLICATION-QA.md`
