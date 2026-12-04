# Avtandil Kurashvili website · Performance audit

## Results

The mobile homepage Lighthouse score rose from **84 to 97**. Median LCP fell from **3.60 s to 2.55 s**, FCP from **3.20 s to 1.35 s**, and transferred bytes from **342.2 kB to 255.1 kB**. The desktop homepage scored **99 → 100**, with LCP **0.81 s → 0.52 s**.

All final pages scored at least **97 on mobile** and **100 on desktop**. Home and Media each measured about **2.55 s** mobile LCP, slightly above the 2.5 s target. The other seven mobile pages reached 2.5 s or less in their runs. Final CLS was at most **0.002**, and measured TBT was **0 ms** before and after. Some individual mobile pages had higher LCP than their faster baseline run. The tables retain those regressions.

## Measurement method

- Lighthouse **12.8.2**, Chrome **158**, local gzip-enabled HTTP server under the GitHub Pages repository path. The before suite ran against an untouched copy before the website edits. The final suite repeated the same configuration. Both used Lighthouse simulated throttling and its standard mobile and desktop profiles. The mobile profile used a 412 × 823 viewport, 1.75 device scale, 150 ms RTT, 1,638.4 Kbps throughput and 4× CPU slowdown. Desktop used 1350 × 940, 1× device scale, 40 ms RTT and 10,240 Kbps.
- Each phase contains 22 navigation runs. The homepage values are per-metric medians of three runs per profile. Each other page has one run per profile per phase. These are controlled local measurements. Hosting, mobile hardware and network conditions can produce different results.
- Transfer values use decimal kB and Lighthouse total transferred bytes. Resource times below use the original trace and are distinct from Lighthouse's simulated paint metrics. The baseline fetched the existing fonts from Google. The final runs fetched the same binaries locally.

### Mobile

| Page | Score | LCP (s) | FCP (s) | CLS | TBT (ms) | Transferred (kB) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 84 → 97 | 3.60 → 2.55 | 3.20 → 1.35 | 0.026 → 0.000 | 0 → 0 | 342.2 → 255.1 |
| Biography | 85 → 97 | 3.36 → 2.40 | 3.36 → 1.65 | 0.002 → 0.000 | 0 → 0 | 226.6 → 226.9 |
| Books | 100 → 99 | 1.40 → 2.11 | 1.40 → 1.51 | 0.001 → 0.000 | 0 → 0 | 210.8 → 210.9 |
| Poems | 85 → 97 | 3.36 → 2.40 | 3.36 → 1.50 | 0.007 → 0.000 | 0 → 0 | 225.9 → 226.1 |
| Awards | 85 → 97 | 3.35 → 2.40 | 3.35 → 1.50 | 0.016 → 0.000 | 0 → 0 | 225.2 → 225.3 |
| Archive | 96 → 97 | 2.30 → 2.40 | 2.30 → 1.50 | 0.006 → 0.000 | 0 → 0 | 226.7 → 226.9 |
| Media | 85 → 97 | 3.28 → 2.55 | 3.20 → 1.50 | 0.065 → 0.000 | 0 → 0 | 371.7 → 257.8 |
| Press | 100 → 97 | 1.39 → 2.40 | 1.39 → 1.50 | 0.003 → 0.000 | 0 → 0 | 226.2 → 226.3 |
| Contact | 100 → 99 | 1.39 → 1.95 | 1.39 → 1.35 | 0.001 → 0.000 | 0 → 0 | 190.0 → 189.8 |

### Desktop

| Page | Score | LCP (s) | FCP (s) | CLS | TBT (ms) | Transferred (kB) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 99 → 100 | 0.81 → 0.52 | 0.81 → 0.32 | 0.003 → 0.000 | 0 → 0 | 342.3 → 227.9 |
| Biography | 98 → 100 | 0.85 → 0.52 | 0.85 → 0.40 | 0.006 → 0.000 | 0 → 0 | 226.7 → 226.9 |
| Books | 100 → 100 | 0.69 → 0.48 | 0.69 → 0.32 | 0.002 → 0.000 | 0 → 0 | 146.9 → 210.9 |
| Poems | 99 → 100 | 0.81 → 0.52 | 0.81 → 0.36 | 0.003 → 0.000 | 0 → 0 | 225.9 → 226.1 |
| Awards | 99 → 100 | 0.81 → 0.52 | 0.81 → 0.36 | 0.004 → 0.000 | 0 → 0 | 225.2 → 225.3 |
| Archive | 99 → 100 | 0.82 → 0.52 | 0.82 → 0.36 | 0.009 → 0.000 | 0 → 0 | 226.7 → 226.9 |
| Media | 99 → 100 | 0.83 → 0.52 | 0.40 → 0.36 | 0.009 → 0.000 | 0 → 0 | 371.7 → 257.8 |
| Press | 100 → 100 | 0.81 → 0.52 | 0.40 → 0.36 | 0.016 → 0.000 | 0 → 0 | 226.2 → 226.3 |
| Contact | 99 → 100 | 0.77 → 0.44 | 0.77 → 0.32 | 0.004 → 0.000 | 0 → 0 | 190.0 → 189.8 |

### Homepage resource timings

Timings use the recorded Chrome request-to-completion intervals. The font row shows the slowest font request in each run, and its payload sums all font requests. Lighthouse uses the trace to simulate FCP and LCP separately.

| Resource | Mobile time (ms) | Desktop time (ms) | Mobile transfer (kB) | Desktop transfer (kB) |
| --- | ---: | ---: | ---: | ---: |
| Shared stylesheet | 1.3 → 1.3 | 1.2 → 1.8 | 12.2 → 13.2 | 12.2 → 13.2 |
| Google Fonts stylesheet | 39.8 → absent | 39.0 → absent | 2.0 → absent | 1.9 → absent |
| Font binaries | 23.9 → 2.7 | 15.8 → 2.0 | 167.9 → 168.5 | 167.9 → 168.5 |
| Homepage portrait | 3.0 → 2.6 | 1.8 → 1.9 | 144.8 → 57.7 | 144.8 → 30.4 |
| First-paint / fragment script | 1.3 → 1.6 | 0.9 → 1.2 | 0.8 → 0.8 | 0.8 → 0.8 |

## Images

| Asset | Result |
| --- | --- |
| Homepage portrait | Added 320, 480, 640 and 960 px WebP versions and aligned responsive `sizes` to the existing CSS. The portrait retains high fetch priority and loads eagerly. The JPEG sources remain available as fallbacks. |
| Media thumbnail | Uses a responsive 320 or 640 px WebP selected for the existing gallery column. The image retains lazy loading, correct intrinsic dimensions and JPEG fallback. |
| Full Media lightbox | Continues to request the 1440 × 1438 original only when needed. A high-quality full-resolution WebP encode was larger than the existing JPEG. The original framing is retained and dimensions are set before rendering. |
| Other images | Source JPEGs, existing SVGs and the social preview are byte-for-byte unchanged. No authentic book-cover files are configured in the catalogue. The existing typographic covers require no image download. |

| WebP width | File size | Encoding quality assessment |
| --- | ---: | --- |
| 320 | 30.2 kB | 41.93 dB PSNR against the resized source |
| 480 | 57.5 kB | 41.77 dB PSNR against the resized source |
| 640 | 96.7 kB | 42.43 dB PSNR against the same-size source |
| 960 | 226.9 kB | 42.61 dB PSNR against the resized source |

The source JPEGs are 144.6 kB at 640 px and 271.6 kB at 1440 px. In the mobile Lighthouse run, the selected home image fell from 144.8 kB to 57.7 kB on the wire. Media page transfer fell from 371.7 kB to 257.8 kB. The WebP figures above compare lossy derivatives to the matching resolution of the original source. Both source files remain in the project.

## Fonts, CSS and JavaScript

- **Fonts.** First-party WOFF2 hosting removes the external stylesheet and font connection setup. The files are the same binaries requested by the existing Noto Sans Georgian and Noto Serif Georgian setup. The shared CSS keeps the original Unicode ranges and weight coverage. The Georgian subsets are discovered early through preloads, and other subsets load when required. The SIL Open Font License is included.
- **CSS.** Removed obsolete quotation, legacy and homepage media-preview rules after checking the markup and renderers for references. The shared dialog styles were retained. Excluding the new font definitions, shared CSS fell from 61.1 kB to about 57.3 kB uncompressed. The native transition CSS section is byte-for-byte identical to the baseline. Height reservation for the Media lightbox respects its existing image width and maximum height.
- **JavaScript.** Scroll processing reads position and layout before writes, skips the height calculation at the top, and updates the progress transform and focusability only when needed. Header sizing uses the observer's measured size when available and avoids redundant writes. Biography expansion and gallery previews use container-level click handlers across rerenders. The only synchronous head script now needed for these interactions is the small reading-mode initializer. The existing fragment handler loads deferred. Page transitions, local animation timings, filter logic and content remain in place.

## Files changed

- `index.html` and eight files under `pages/` for the local font preloads, critical reading-mode setup and asset revisions. The homepage also gained responsive portrait sources.
- `assets/css/styles.css` for font declarations, obsolete rules and intrinsic lightbox sizing.
- `assets/js/main.js`, `assets/js/motion.js`, `assets/js/biography.js` and `assets/js/media.js`.
- `data/content.js` for portrait dimensions and thumbnail candidates.
- `assets/fonts/` for ten WOFF2 files and their license. `assets/images/` for four WebP portrait derivatives.
- `README.md` for the local font note and `PERFORMANCE-AUDIT.md` for this report.

## Design and interaction verification

- Compared the first viewport of all nine pages in Chrome at 390px and 1440px with both original Noto families loaded. Seven pages were pixel-identical at both widths. The changed pixels on Home and Media were confined to the re-encoded photographs. Header, heading, portrait, gallery and opened lightbox geometry matched the baseline.
- Exercised biography filters and timeline expansion, book search and reset, book details and cover preview, archive search and reset, gallery filtering and lightbox, Press filtering, Poems source links, the Awards record, the Contact draft, reading-mode toggling, scroll progress and Back to Top at both widths.
- Compared Chrome's rendered navigation keyframes, easing and durations before and after for a mobile-menu tap and a desktop link. Both matched the baseline. The mobile menu was closed on arrival. Reduced motion was enabled during the layout and interaction checks.
- Chrome reported no JavaScript exceptions or failed local resource loads in the completed suite, and Lighthouse recorded no failed or incomplete page-resource requests. Existing SEO metadata and original images were checked against the baseline. Third-party publication links and field analytics were outside these tests.

## Remaining limits

- Home and Media missed the mobile LCP target by approximately 0.05 s in this local suite. Keep the approved image quality and retest on the published host and real mobile hardware before interpreting that margin.
- The full-resolution portrait still transfers around 272 kB when first opened in the lightbox. It is an on-demand image. Text-heavy pages still load the relevant Noto font subsets.
- This audit measures lab navigation performance. Real-user INP and on-device frame pacing require field or device measurements beyond this local test. No files were uploaded to GitHub.
