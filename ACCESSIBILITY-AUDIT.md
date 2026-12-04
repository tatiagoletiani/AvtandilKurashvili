# Avtandil Kurashvili website · Accessibility audit

## Scope and outcome

Reviewed Home, Biography, Books, Poems, Awards, Archive, Media, Press and Contact against applicable WCAG 2.2 AA criteria. Tested both light and night-reading modes. The changes preserve the site's palette, Georgian typography, covers, navigation structure, and default page-transition animations. The visible changes are stronger neutral borders and focus outlines, plus extra touch height for a few controls. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Findings and corrections

| Finding | Correction |
| --- | --- |
| Light-mode neutral control borders offered about 1.42:1 against the page and 1.52:1 against the input face. | Applied a stronger warm-neutral border to relevant buttons, inactive filters and fields. Existing fills, shadows, radii, dark-mode borders and decorative rules remain in use. |
| The reading-mode toggle's spoken name did not contain the exact words shown on desktop. Its compact mobile label also needed to remain discoverable by voice. | Included both the visible compact label and the appropriate day or night reading label in its accessible name. |
| Typographic book previews used a separate accessible name that differed from the words on the cover. | Let the visible author, title and year contribute to the button name and included a short Georgian screen-reader cue for opening the preview. Preview controls expose their dialog relationship. |
| Focus could land behind the sticky header. At the end of the document there may also be insufficient scroll space to clear the floating Back to Top button. | Reveal the focused control beneath the header. Scroll to clear the floating button when space allows and move the floating button temporarily when there is no scroll room. It remains reachable by keyboard. Timeline focus is shown around the full button. |
| The mobile menu's keyboard wrap excluded two available header controls. Dialog focus return was handled differently on different pages. | Include the brand and reading-mode control in the mobile menu's keyboard loop. Escape returns focus to the menu toggle. Book, gallery and poetry dialogs focus their close button on opening and return focus to the invoking control on close. Arrow keys move between items without scrolling when multiple items are present. |
| The Biography live region could announce the entire replaced list. Repeated source actions lost their context in a screen-reader link list. | Announce the Georgian biography result count in a dedicated status region. Keep collapsed details out of the focus and accessibility trees. Include record titles in source link names across the Biography, Archive, Media and Press listings. |
| Some bibliography links in expanded book details were about 40px high on mobile. Filters could remain compact on a wider touch screen. | Increase the affected book source links to 44px on mobile and coarse pointers. Keep the 44px height for filters and footer links on coarse pointers. Other compact desktop controls retain their existing sizes. |

All pages have a primary H1, a Georgian language declaration, a main landmark and labelled navigation. Search, filter and Contact fields have labels. Search empty states provide Georgian messages and existing result counters expose status semantics. Contact remains a draft-only interface with a visible sending-unavailable notice and no submission or success message.

## Contrast measurements

Ratios were calculated from rendered CSS colors using WCAG relative luminance. For gradients, the table uses the lightest stop against white text. Normal text was assessed at 4.5:1 and relevant control boundaries at 3:1. Touch checks distinguished WCAG 2.2 AA's 24 × 24 CSS-pixel minimum and exceptions from the preferred 44 × 44 target. [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

| Color pair | Light mode | Night-reading mode |
| --- | --- | --- |
| Headings and standard navigation | `#123C33` / `#F4EFE7` · **10.67:1** | `#F4EFE7` / `#071F19` · **15.05:1** |
| Regular body text | `#2B2926` / `#F4EFE7` · **12.67:1** | `#F4EFE7` / `#071F19` · **15.05:1** |
| Muted text and captions | `#625D55` / `#F4EFE7` · **5.70:1** | `#C3CDC5` / `#071F19` · **10.55:1** |
| Burgundy accents and focus ring | `#7C2438` / `#F4EFE7` · **8.47:1** | `#E1A5B7` / `#071F19` · **8.42:1** |
| Verified badge | `#123C33` / `#E8DED2` · **9.19:1** | `#F4EFE7` / `#123C33` · **10.67:1** |
| Needs-review badge | `#7C2438` / `#E8DED2` · **7.30:1** | `#E1A5B7` / `#123C33` · **5.97:1** |
| Green button, lightest gradient stop | `#FFFFFF` / `#245348` · **8.73:1** | `#FFFFFF` / `#245348` · **8.73:1** |
| Burgundy button or active filter, lightest gradient stop | `#FFFFFF` / `#8D3549` · **7.67:1** | `#FFFFFF` / `#8D3549` · **7.67:1** |
| Inactive filter text | `#123C33` / `#FCF9F3` · **11.62:1** | `#F4EFE7` / `#123C33` · **10.67:1** |
| Input text | `#123C33` / `#FAF7F0` · **11.41:1** | `#F4EFE7` / `#102B23` · **13.18:1** |
| Input placeholder | `#625D55` / `#FAF7F0` · **6.10:1** | `#C3CDC5` / `#102B23` · **9.24:1** |
| Neutral control edge against surrounding page | `#887A6C` / `#F4EFE7` · **3.64:1** | `#8E9D92` / `#071F19` · **6.06:1** |
| Neutral control edge against input fill | `#887A6C` / `#FAF7F0` · **3.89:1** | `#8E9D92` / `#102B23` · **5.31:1** |
| Neutral control edge against neutral filter fill | `#887A6C` / `#FCF9F3` · **3.96:1** | `#8E9D92` / `#123C33` · **4.30:1** |
| Active filter edge against surrounding page | `#712034` / `#F4EFE7` · **9.37:1** | `#B36174` / `#071F19` · **4.00:1** |

The three typographic cover palettes measured **10.67:1** (forest green), **8.47:1** (burgundy) and **8.97:1** (cream). Decorative separators and ornamental cover lines were assessed separately from interactive component boundaries. The dark-mode accent against the dark green panel measured **5.97:1**, including where it is used for compact source controls.

## Tests performed

- **Lighthouse 12.8.2 in Chrome 158.** Audited all nine pages with mobile and desktop profiles in light mode. All 18 final runs scored 100 with no failed Lighthouse accessibility audits.
- **axe-core.** Ran 36 final scans across the nine pages at 1440px and 390px in both themes, using WCAG 2.0, 2.1, 2.2 AA and relevant best-practice rules. The settled baseline flagged label/name mismatches in 20 of 36 scans. Final scans reported zero violations. Gradient and pseudo-element contrast checks required visual and computed-color inspection.
- **Keyboard.** Sent actual Tab, Shift+Tab, Enter, Space, Escape and arrow events in Chrome. Checked keyboard entry and visible focus across all nine pages in both themes at 1440px and 390px. Exercised skip-to-content, menu wrap and destination navigation, timeline filtering and expansion, a native Books dropdown, book details and cover preview, gallery focus return, archive search feedback and Contact field order. Confirmed keyboard focus beside Back to Top and below the sticky header.
- **Dialogs and announcements.** Checked Chrome's accessibility tree for landmarks, control names and an entry-specific Press source link. Tested the published single-photo gallery. Used temporary, test-server-only fixtures with two photos and two synthetic poems to exercise Previous/Next, arrow keys, focus return and preserved line breaks. The production catalogue and literary data were untouched.
- **Mobile and zoom.** Checked all nine pages in both themes at 320px and 390px for horizontal overflow and control sizes. The standard mobile buttons, preview controls, fields, timeline toggles and filter controls measured at least 44px at 390px. Checked all pages with Chrome's actual **200% browser zoom** in a 1280px wide window, yielding a 640 CSS-pixel viewport. Inspected screenshots of Books and Contact at 200% and Press at 320px.
- **Motion.** Tested a Press filter and keyboard navigation with reduced motion enabled. Chrome showed no filter animation or cross-page View Transition. With reduced motion off, the existing 220ms exit and 600ms entrance still ran for mobile navigation. The shared transition keyframes and reduced-motion CSS match the original.

## Files changed

- `index.html` and the eight HTML files under `pages/` for the toggle name and shared asset version updates. Biography also gained a status announcement, and Books, Media and Poems gained explicit dialog focus targets.
- `assets/css/styles.css` for component boundaries, focused timeline controls, touch targets and Back to Top clearance.
- `assets/js/main.js` for keyboard focus, menu traversal, dialog focus return and reading-mode naming.
- `assets/js/biography.js`, `archive.js`, `press.js`, `media.js`, `poems.js`, `book-cover.js` and `catalogue.js` under `assets/js/` for announcements, source names and dialog accessibility.
- `ACCESSIBILITY-AUDIT.md` for this report.

## Remaining limits

- These checks support a WCAG 2.2 AA target. They do not establish full conformance. Chrome's accessibility tree was inspected. VoiceOver, NVDA, TalkBack, speech control, and hardware assistive devices were outside the completed tests.
- External publications and archived scans are controlled by their publishers. Their PDFs and linked interfaces were outside this audit. Actual multi-item poetry-reader operation was verified with temporary data because the current site links to external poetry rather than serving local poem texts.
- The zoom, touch-target and keyboard checks used desktop Chrome and emulation. Native mobile screen-reader and touch behavior still need physical-device review.
