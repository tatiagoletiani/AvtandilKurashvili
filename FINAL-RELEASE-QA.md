# Avtandil Kurashvili literary archive · Version 1.0 release QA

5 December 2026

**Release status.** The current build passed local Chrome staging checks. Public release remains pending confirmation of portrait rights, review of unstable citation destinations, and preparation of a public-only production export. The release also has a known mobile edge case when visitors tap the language switcher before the previous transition finishes. No new package was created and nothing was deployed.

## Results

| Check | Status | Test and result |
| --- | --- | --- |
| Desktop, tablet and mobile layout | PASS | Chrome 158.0.8127.108 on macOS rendered all 18 language routes at 320, 375, 390, 768, 1024, 1440 and 1920 CSS px in light and night-reading modes. Across 252 combinations, no document overflow, overlapping header controls, ambiguous active menu state, failed local request or unhandled JavaScript exception was recorded. Reviewed representative rendered views from the 72 captured viewport screenshots. |
| Main navigation and mobile menu | PASS | Reached all nine destinations in each language at 320, 375, 390 and 1440px with 72 actual navigation actions. Checked active link, destination scroll at the top, focus entry into the mobile menu, Escape and focus return, and background inertness and release. Browser Back and Forward worked on the sampled cross-language route. |
| Language and reading-mode preference | PASS | Tested both switch directions on each page pair at 390 and 1440px in both reading modes, including keyboard activation. The switcher reached the corresponding route, preserved selected Books and Biography filters and retained the reading preference. Exercised the reading-mode control and preference persistence across a language switch. |
| Search, filters and expandable content | PASS | Tested both editions at 390 and 1440px in both modes. Exercised Books title search, reset and genre filtering, Biography categories and disclosure, Archive search and no-result notice, and Media and Press filters. Opened and dismissed the book preview and Media gallery. Verified available Poems and Awards citations and Back to Top. No local published poem text or archive PDF was present for a production-data test. |
| Page transitions and microinteractions | PASS | Sampled English desktop Home → Books; English mobile Home → Biography; and English → Georgian Biography from an open mobile menu. Chrome reported the existing 220 ms outgoing `ease-in` and 600 ms incoming `cubic-bezier(0.22, 1, 0.36, 1)` timing and the existing translations. A reduced-motion switch omitted the native animation. Observed the 200 ms cover hover, 300 ms timeline disclosure, 220 ms dialog close and 320 ms mobile menu motion. Press filtering changed results without a collection-wide fade. |
| Immediate second tap during native mobile navigation | FAIL in sampled Chrome cases | After arrival on English Biography, an immediate tap on KA was missed on three of five attempts. All three missed touches occurred while Chrome reported an active native view transition. The two touches after the transition had settled navigated, and all missed touches succeeded on retry. A temporary pointer-event rule in the test server did not make the header link a hit target during the active transition. The existing navigation and motion settings were preserved. |
| Keyboard and accessibility | PASS for tested scope | Ran 36 axe-core scans at 390px in both modes using WCAG 2 A/AA, 2.1 A/AA and 2.2 AA tags. No automated violations were reported. Exercised Enter, Space, Arrow Down, Escape and Shift+Tab with the menu, selector, timeline and dialogs. Verified visible focus and focus return in those samples. Contact draft fields were absent from the accessibility tree. |
| Portraits and gallery image loading | PASS | Checked 28 cold-cache selections for the approved Home and Biography portraits at widths from 390 to 1920px and at 1× and 2× device pixel ratios. At 390px the browser selected a 480px WebP at 1× and 768px at 2×. At 1440px Home selected 768px/1440px and Biography 480px/960px. The existing crop styling and image files stayed intact. The approved Media photograph opened at its expected full resolution. |
| Contact draft | FIXED AND RETESTED | Hid the unfinished draft fields on both pages in a native HTML template. Its markup and scripts remain available for future activation. The visible notice says contact details will be published later. The same change removed draft-writing promises from the page descriptions, social metadata and JSON-LD. Confirmed no live input, textarea, submit control or form in the public page, and no editable field in Chrome’s accessibility tree. |
| Internal links and GitHub Pages paths | PASS locally | Checked 18 direct routes at the loopback root and on a simulated `/AvtandilKurashvili/` mount, including all 18 distinct internal page destinations. Confirmed local images, styles, scripts and fonts loaded. The current development tree still needs a reviewed deployment export. |
| SEO metadata | PASS locally | Validated 18 self-canonical URLs, their reciprocal `ka`, `en` and `x-default` alternate links, matching metadata, structured data, Georgian/English `lang` values and all 18 sitemap entries. Parsed every page in scripting and no-script modes. Checked the inline bootstrap CSP hashes and Node syntax. |
| External citation reachability | FAIL / partial | Of 13 distinct citation URLs tested, nine completed with HTTP 200 over HTTPS. Both Apinazhi links returned HTTP 402. The National Library biography returned HTTP 200 after redirecting to HTTP. The National Library review PDF returned HTTP 200 and started delivering PDF bytes on GET, but the transfer timed out. A separate HEAD returned 410. No citation was reassigned. The affected Apinazhi destinations are the author profile and the published poetry selection. |
| Loading performance | PASS for score, TBT and CLS targets. FAIL for some mobile LCP targets. | Conducted local Lighthouse audits of all 18 routes on desktop and mobile. Raw measurements are summarised below. |

## Publication blockers and review items

1. **Permission for the portrait.** Confirm the photographer or rights holder, the approved credit and the reuse basis for the sofa portrait and gallery derivative. Visual approval of the crop does not establish publication rights. [Final editorial review](FINAL-EDITORIAL-REVIEW.md)
2. **Citation availability and redirects.** Two Apinazhi sources are unavailable from this connection. The National Library biography redirects to HTTP, and its 1984 review PDF gave inconsistent responses. Retest from a normal browser and use an approved, authoritative replacement if one is needed. The Iverieli catalogue pages that previously returned 410 responded with HTTP 200 in this run.
3. **Content clearance.** Approve release with the existing provisional English titles, unconfirmed book year and verification labels, or resolve the outstanding items in the [editorial and factual review](FINAL-EDITORIAL-REVIEW.md). The first release continues to use source-only Poems and Archive records where no authorised local material is available.
4. **Public deployment inventory.** Stage the current bilingual site in a public-only package. The development data script contains working records that do not render but remain readable from the script. Exclude working data, image masters, local reports, and prior portrait exports that the deployed site does not use. Verify the actual host settings and published file list only after release is approved. [Production deployment notes](PRODUCTION-DEPLOYMENT.md)
5. **Contact notice.** Approve release with contact details pending. Re-enable the draft only when ready to test and approve an actual public contact channel.

## Checks outside this run

- Live GitHub Pages delivery, response headers, indexing, social previews and field performance. Local repository-subpath emulation verifies URL structure.
- Safari and iOS. The Safari WebDriver session request timed out. Firefox was unavailable. Real devices, screen-reader spoken output and a full accessibility conformance audit were outside the local Chrome run.
- External-source content accuracy and the complete download of the inconsistent 1984 review PDF. The citation probe is a reachability check.
- Message delivery, authentic poem reading in the local reader and local archive file downloads. The Contact draft is intentionally inactive and the relevant published files are unavailable.

## Changed files

- `pages/contact.html` and `en/contact.html` preserve the draft in an inert template and show the availability notice in the existing layout. To restore the draft markup during a future activation, remove the surrounding `template` tags when a contact channel is ready.
- `FINAL-RELEASE-QA.md` records this audit.

## Lighthouse measurements

One run per route and profile using Lighthouse 12.8.2, a local gzip-enabled server and clean browser storage. The default simulated mobile profile used 412×823 CSS px at 1.75×, 150 ms RTT, 1.638 Mbps and 4× CPU slowdown. The desktop profile used 1350×940 CSS px, 40 ms RTT and 10.24 Mbps. These are lab snapshots.

Each cell shows **score / FCP (s) / LCP (s) / TBT (ms) / CLS / transfer (kB)**.

| Page | Georgian mobile | English mobile | Georgian desktop | English desktop |
| --- | --- | --- | --- | --- |
| Home | 93 / 1.67 / 3.02 / 0 / 0.000 / 317.4 | 96 / 1.35 / 2.70 / 0 / 0.000 / 256.4 | 100 / 0.36 / 0.56 / 0 / 0.002 / 281.1 | 100 / 0.26 / 0.53 / 0 / 0.000 / 178.3 |
| Biography | 92 / 1.81 / 3.16 / 0 / 0.000 / 346.8 | 95 / 1.65 / 2.85 / 0 / 0.000 / 285.7 | 100 / 0.41 / 0.57 / 0 / 0.000 / 283.4 | 100 / 0.36 / 0.48 / 0 / 0.000 / 180.5 |
| Books | 97 / 1.50 / 2.40 / 0 / 0.000 / 222.3 | 99 / 1.35 / 2.10 / 0 / 0.000 / 161.3 | 100 / 0.39 / 0.54 / 0 / 0.000 / 222.3 | 100 / 0.25 / 0.40 / 0 / 0.000 / 161.3 |
| Poems | 96 / 1.66 / 2.56 / 0 / 0.039 / 237.0 | 97 / 1.80 / 2.25 / 0 / 0.000 / 176.0 | 100 / 0.41 / 0.53 / 0 / 0.000 / 237.0 | 100 / 0.37 / 0.41 / 0 / 0.000 / 134.2 |
| Awards | 96 / 1.80 / 2.55 / 0 / 0.000 / 236.1 | 98 / 1.65 / 2.25 / 0 / 0.000 / 175.1 | 100 / 0.41 / 0.53 / 0 / 0.000 / 236.1 | 100 / 0.36 / 0.40 / 0 / 0.000 / 133.2 |
| Archive | 96 / 1.66 / 2.55 / 0 / 0.000 / 237.6 | 97 / 1.80 / 2.25 / 0 / 0.000 / 176.6 | 100 / 0.41 / 0.52 / 0 / 0.000 / 237.6 | 100 / 0.33 / 0.41 / 0 / 0.000 / 134.7 |
| Media | 93 / 1.65 / 3.15 / 0 / 0.000 / 336.4 | 95 / 1.65 / 2.85 / 0 / 0.000 / 275.3 | 100 / 0.40 / 0.64 / 0 / 0.000 / 336.4 | 100 / 0.37 / 0.41 / 0 / 0.000 / 233.5 |
| Press | 96 / 1.65 / 2.55 / 0 / 0.013 / 236.9 | 98 / 1.52 / 2.27 / 0 / 0.000 / 175.9 | 100 / 0.40 / 0.52 / 0 / 0.000 / 236.9 | 100 / 0.37 / 0.41 / 0 / 0.000 / 134.1 |
| Contact | 98 / 1.50 / 2.25 / 0 / 0.000 / 198.9 | 99 / 1.35 / 1.95 / 16 / 0.000 / 137.9 | 100 / 0.36 / 0.48 / 0 / 0.000 / 198.9 | 100 / 0.25 / 0.40 / 0 / 0.000 / 96.0 |

Mobile scores ranged from 92 to 99. Desktop scored 100 on all 18 routes. Across all profiles, maximum CLS was 0.039 and maximum TBT was 16 ms. 10 of the 18 mobile routes exceeded the earlier 2.5 s LCP target. The highest mobile LCP was 3.16 s.
