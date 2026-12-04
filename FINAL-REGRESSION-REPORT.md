# Avtandil Kurashvili website · Final regression report

4 December 2026

**Readiness.** The current development build passes the local Chrome checks for navigation, layout and the tested public interactions. It is suitable for local staging. Publication still needs a decision on portrait rights, a review of disputed bibliographic information and a recheck of source availability. Live hosting, real-device behavior and message delivery were outside this run.

## Scope and evidence

The interrupted run had prepared temporary test scripts. It had left no completed regression results, report or partially applied website edits. This run used those scripts and reviewed the previous pre-publication, performance, accessibility, SEO, security, production and content-scalability audits. Prior results below are identified as historical evidence.

The current run used Chrome 158.0.8127.108 on macOS, with a temporary local HTTP server mounted at both the root URL and `/AvtandilKurashvili/`. The nine pages were Home, Biography, Books, Poems, Awards, Archive, Media, Press and Contact. Viewport captures, motion recordings, browser logs and raw Lighthouse JSON are in `/private/tmp/ak-final-regression/`. These are temporary local QA files. GitHub, backups and the existing production folder were outside the write scope.

## Results

| Check | Status | Evidence |
| --- | --- | --- |
| Contemporary Editorial design and responsive layout | PASS | Rendered all nine pages in light and night-reading modes at 320, 375, 390, 430, 768, 1024, 1440 and 1920 CSS px, for 144 configurations. Reviewed viewport captures side by side and checked page and footer bounds, the shared sticky header, active navigation, heading sizes, text wrapping and image sizing. No page-wide horizontal overflow, clipped visible headings or overlapping primary content was found. The Biography text-range alert was its intentionally visually hidden live status. Home featured covers and the catalogue share the geometric design. |
| Local links and URL mounts | PASS | Activated 171 links at each mount, including all header and footer destinations from each page, brand links and all ten homepage in-content actions. Direct pages, Home's directory and `index.html` routes, local assets and active navigation resolved. |
| Mobile menu and rapid input | PASS | Reached all nine destinations at 320, 375, 390 and 430px in light mode, and repeated all nine at 390px in night mode. Tested opening, Escape, focus restoration, background inertness, active link, stable header height, destination scroll at the top and the short 400×320 viewport in both modes. Rapid consecutive touch events at 390px produced one destination and restored page scrolling. |
| Motion and history | PASS | Inspected 26 recorded desktop Home → Books frames and 29 light / 28 night mobile Home → Biography frames. The sampled sequences had a stationary header and background and no white flash, visible competing animation or layout jump. Chrome exposed the native timeline on 35 of 45 mobile route navigations. The other ten reached their destinations but did not expose a native timeline, so continuous animation was only visually confirmed for the recorded paths. Back and Forward worked on the sampled routes. The approved CSS remains 220ms `ease-in` outgoing at −5px, 600ms `cubic-bezier(.22, 1, .36, 1)` incoming from 12px after the handoff, and 300ms header state animation. Reduced-motion navigation emitted no native transition. |
| Biography, Books, Media and Press interactions | PASS | Exercised every category and verified visible result counts. Ran all 36 Books dropdown combinations at each of 400 and 1440px. Verified Books search, reset, expandable bibliographic information and cover preview. Opened and closed the Media lightbox and confirmed the 1440px photograph loads on demand. Tested Biography expansion and the Press reviews filter. Reviewed the Awards source action and the Poems page's two external publication links. |
| Archive search, category and empty state | PASS | Verified zero-result messaging, reset and recovery to the two current public records. Tested the periodicals category combined with a Georgian title query. Local PDF controls have no published document to exercise in the current data. |
| Source actions | PASS | Found 13 distinct external HTTPS destinations in the rendered link inventory and exercised 12 distinct destinations through intercepted clicks without contacting the source hosts. Tested `noopener noreferrer` and new-tab markup. |
| Contact and reading controls | PASS | At 320, 390, 768 and 1440px in both modes, tabbed through the labelled fields, checked the native invalid-email state, entered and selected a multiline draft and verified zero submission requests. Confirmed theme toggling, persistence across page loads and draft retention while switching themes. The page provides a draft only. Verified Back to Top visibility, scrolling and focus placement, including clearance around a focused footer link. |
| Accessibility | PASS | axe reported zero automated WCAG 2 A/AA, 2.1 A/AA or 2.2 AA tagged violations in 36 page scans at 390 and 1440px with both modes. Eighteen additional scans at actual Chrome 200% zoom had no automated violations or page overflow. Used Tab, Shift+Tab, Enter, Space, Escape and Arrow Down to exercise focus, disclosure, dropdown and dialog behavior. Checked keyboard focus return from Books and Media dialogs. The axe color review prompts for conceptual covers and the message field were checked against computed color pairs. This is scoped verification of the tested states. |
| SEO, structure and local assets | PASS | Eighteen HTML5 parser runs with scripting enabled and disabled verified Georgian language, one main landmark and primary heading per page, IDs, local paths and image alternatives. Verified nine distinct titles and descriptions, the nine production canonical URLs, Open Graph and JSON-LD URLs and sitemap entries. Chrome loaded local Georgian font faces and images without JavaScript exceptions or failed local requests in the responsive sweeps. |
| Security and privacy | PASS | Verified CSP hashes for inline theme initialization, local resource references, source-link protections and public JPEG metadata stripping. A local pattern scan found no recognizable keys, credential literals or email addresses in scanned text files. Three filesystem paths are confined to the internal deployment report. The live page code uses local storage for reading mode and has no site-authored cookies, analytics or contact endpoint. Hosting behavior and third-party data handling require separate review. |
| Content scalability and cleanup | PASS | Read the prior [content scalability audit](CONTENT-SCALABILITY-AUDIT.md). Confirmed the fixture directory is absent, searched public source paths for the fixture marker and compared `data/content.js` byte for byte with the earlier local snapshot. Current UI still renders the four books, public gallery and archival records through reusable components. The prior 4/20/50/100 book and expanded poem, timeline, archive, gallery and press fixture runs were not repeated. Working-only data is still present in the development script and must be excluded from a public export if it is private. |
| Oversized mobile portrait download | FIXED AND RETESTED | The Lighthouse mobile configuration requested the 960px, 227 KB WebP for the Home and Biography portraits. Added a 768px, 119 KB WebP derived from the same original, and offered it as an intermediate responsive candidate. Lighthouse selected the new file and saved about 108 KB per cold visit on each page. All 32 Home and Biography width/scheme combinations were recaptured. In 22 captures the pixels matched exactly. Differences in the other ten were confined to the portrait itself. The rendered geometry, crop styling, responsive behavior and page structure are consistent with the earlier captures. |
| Mobile LCP compared with the earlier performance audit | FAIL | The portrait fix recovered 0.60 s on Home and 0.45 s on Biography in this lab run. Home at 3.00 s, Biography at 3.30 s and Media at 3.15 s still exceed the earlier 2.5 s target under the simulated mobile profile. Poems, Awards, Archive and Press were just above 2.5 s at 2.55 s each. Media requests a 640px portrait for its wider editorial presentation. The approved image and gallery presentation were kept. |
| Live availability, external platforms and remaining browser coverage | NOT TESTED | Live citation responses, real-device animation and performance, Safari, Firefox, assistive-technology speech output, GitHub Pages response headers, indexing, social cards and production output were outside this local Chrome run. The empty Poems reader and unavailable local archive downloads were not exercised with substitute records. Contact has no delivery service to test. |

## Performance

Lighthouse 12.8.2, cold storage, local gzip and the same simulated profiles used in [PERFORMANCE-AUDIT.md](PERFORMANCE-AUDIT.md). The mobile profile is 412×823 CSS px at device scale factor 1.75, with 150 ms RTT, 1.638 Mbps and 4× CPU slowdown. The desktop profile is 1350×940 CSS px with 40 ms RTT and 10.24 Mbps. Home is the median of three runs for each profile and stage. Other rows are one run. Only Home and Biography were rerun after the fix because the other pages use the same assets and HTML they used before the fix. Timing varies between lab runs and does not establish field performance.

Each cell gives **score / LCP in s / FCP in s / CLS / TBT in ms / transferred kB**. CLS is rounded to three decimal places.

| Profile and page | Earlier performance audit | This run before fix | Final development build |
| --- | --- | --- | --- |
| Mobile / Home | 97 / 2.55 / 1.35 / 0.000 / 0 / 255.1 | 90 / 3.60 / 1.50 / 0.000 / 0 / 431.2 | 94 / 3.00 / 1.50 / 0.000 / 0 / 323.4 |
| Mobile / Biography | 97 / 2.40 / 1.65 / 0.000 / 0 / 226.9 | 88 / 3.75 / 1.65 / 0.000 / 0 / 460.7 | 92 / 3.30 / 1.66 / 0.000 / 0 / 352.9 |
| Mobile / Books | 99 / 2.11 / 1.51 / 0.000 / 0 / 210.9 | 98 / 2.25 / 1.65 / 0.000 / 0 / 217.4 | 98 / 2.25 / 1.65 / 0.000 / 0 / 217.4 |
| Mobile / Poems | 97 / 2.40 / 1.50 / 0.000 / 0 / 226.1 | 96 / 2.55 / 1.65 / 0.023 / 0 / 232.6 | 96 / 2.55 / 1.65 / 0.023 / 0 / 232.6 |
| Mobile / Awards | 97 / 2.40 / 1.50 / 0.000 / 0 / 225.3 | 96 / 2.55 / 1.65 / 0.000 / 0 / 231.6 | 96 / 2.55 / 1.65 / 0.000 / 0 / 231.6 |
| Mobile / Archive | 97 / 2.40 / 1.50 / 0.000 / 0 / 226.9 | 96 / 2.55 / 1.65 / 0.012 / 0 / 233.1 | 96 / 2.55 / 1.65 / 0.012 / 0 / 233.1 |
| Mobile / Media | 97 / 2.55 / 1.50 / 0.000 / 0 / 257.8 | 93 / 3.15 / 1.65 / 0.000 / 0 / 331.9 | 93 / 3.15 / 1.65 / 0.000 / 0 / 331.9 |
| Mobile / Press | 97 / 2.40 / 1.50 / 0.000 / 0 / 226.3 | 96 / 2.55 / 1.65 / 0.000 / 0 / 232.4 | 96 / 2.55 / 1.65 / 0.000 / 0 / 232.4 |
| Mobile / Contact | 99 / 1.95 / 1.35 / 0.000 / 0 / 189.8 | 99 / 2.10 / 1.50 / 0.021 / 0 / 194.4 | 99 / 2.10 / 1.50 / 0.021 / 0 / 194.4 |
| Desktop / Home | 100 / 0.52 / 0.32 / 0.000 / 0 / 227.9 | 100 / 0.60 / 0.36 / 0.000 / 0 / 301.0 | 100 / 0.60 / 0.36 / 0.000 / 0 / 301.1 |
| Desktop / Biography | 100 / 0.52 / 0.40 / 0.000 / 0 / 226.9 | 100 / 0.56 / 0.40 / 0.000 / 0 / 291.3 | 100 / 0.56 / 0.40 / 0.000 / 0 / 291.3 |
| Desktop / Books | 100 / 0.48 / 0.32 / 0.000 / 0 / 210.9 | 100 / 0.52 / 0.36 / 0.000 / 0 / 217.4 | 100 / 0.52 / 0.36 / 0.000 / 0 / 217.4 |
| Desktop / Poems | 100 / 0.52 / 0.36 / 0.000 / 0 / 226.1 | 100 / 0.52 / 0.36 / 0.000 / 0 / 232.6 | 100 / 0.52 / 0.36 / 0.000 / 0 / 232.6 |
| Desktop / Awards | 100 / 0.52 / 0.36 / 0.000 / 0 / 225.3 | 100 / 0.52 / 0.40 / 0.000 / 0 / 231.6 | 100 / 0.52 / 0.40 / 0.000 / 0 / 231.6 |
| Desktop / Archive | 100 / 0.52 / 0.36 / 0.000 / 0 / 226.9 | 100 / 0.52 / 0.40 / 0.000 / 0 / 233.1 | 100 / 0.52 / 0.40 / 0.000 / 0 / 233.1 |
| Desktop / Media | 100 / 0.52 / 0.36 / 0.000 / 0 / 257.8 | 100 / 0.60 / 0.41 / 0.000 / 0 / 331.9 | 100 / 0.60 / 0.41 / 0.000 / 0 / 331.9 |
| Desktop / Press | 100 / 0.52 / 0.36 / 0.000 / 0 / 226.3 | 100 / 0.52 / 0.41 / 0.000 / 0 / 232.4 | 100 / 0.52 / 0.41 / 0.000 / 0 / 232.4 |
| Desktop / Contact | 100 / 0.44 / 0.32 / 0.000 / 0 / 189.8 | 100 / 0.48 / 0.32 / 0.000 / 0 / 194.4 | 100 / 0.48 / 0.32 / 0.000 / 0 / 194.4 |

A separate viewport sweep recorded one 0.136 Archive layout-shift sum before settling. Five cold-cache repeats at 1440px ranged from 0 to 0.033 on loopback. Five further repeats at 150 ms RTT, 800 kbps and 2× CPU slowdown each recorded 0.003. Lighthouse measured 0.012 on mobile and 0.000 on desktop. The initial result was intermittent, and the 0.136 case could not be reproduced in these repeats.

## Contrast samples

Computed colors from Chrome. The ratios below describe the sampled pairs rather than every possible state.

| Pair | Light | Night |
| --- | ---: | ---: |
| Main text and canvas | 16.17:1 | 14.69:1 |
| Muted text and canvas | 5.26:1 | 9.25:1 |
| Focus accent and canvas | 8.61:1 | 8.37:1 |
| Inactive filter or form field edge and canvas | 3.13:1 | 4.20:1 |
| Primary action text and fill | 11.51:1 | 11.51:1 |
| Active filter text and fill | 9.22:1 | 9.22:1 |
| Verified badge text and fill | 9.14:1 | 8.89:1 |
| Conceptual cover text and cover background, lowest measured | 7.35:1 | 7.35:1 |

## Publication blockers and follow-up

1. Confirm the photographer, provenance, attribution and permitted use for the portrait shown on Home, Biography and Media. The new WebP is a resize of the same photograph and carries the same permissions question. The social card is text-only.
2. Resolve the visible 1976 publication year of „სინათლის ნაპირი“ against the 1974 bibliographic evidence. Determine whether the years describe different editions. Confirm the underlying sources for open Biography and honorary-title claims before promoting their status. [Literary content audit](LITERARY-CONTENT-AUDIT.md)
3. Recheck the external sources. The previous pre-publication audit observed two Apinazhi responses with HTTP 402 and seven NPLG/Iverieli responses with HTTP 410. This run did not contact those hosts. [Pre-publication QA](PREPUBLICATION-QA.md)
4. Decide whether the draft-only Contact page meets the release requirements. If a working channel is required, obtain approval for a recipient and delivery mechanism before configuring and testing it. Original covers, additional photographs, cleared poetry and downloadable archival materials remain unavailable for some records.
5. Before an authorized release, stage a reviewed file allowlist from the current development build, including the new WebP and only publishable data. Keep reports, private materials and original image masters outside the public directory. Verify the deployed repository mount, HTTPS and response headers afterward. The existing `PRODUCTION-READY` folder is an earlier package. [Production deployment](PRODUCTION-DEPLOYMENT.md) · [Security and privacy audit](SECURITY-PRIVACY-AUDIT.md)

## Files changed

- `index.html` and `pages/biography.html` gained the intermediate WebP candidate. Existing image sources, SEO metadata, scripts and layouts are otherwise unchanged.
- `assets/images/avtandil-kurashvili-portrait-768.webp` is the new 768×767 responsive photograph export.
- `FINAL-REGRESSION-REPORT.md` records this audit.

No CSS, JavaScript, content data, backup or production files were changed.
