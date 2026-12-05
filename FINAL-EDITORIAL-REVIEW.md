# Avtandil Kurashvili literary archive · Version 1.0 editorial review

5 December 2026

**Release decision.** The Georgian and English copy has been reviewed locally. Before publication, confirm reuse rights and attribution for the approved sofa portrait, recheck source links with previously reported availability problems, and decide whether the draft-only Contact page is acceptable for Version 1.0.

## Corrections by page

| Page | Corrections and editorial decisions |
| --- | --- |
| Home · მთავარი | Simplified edition notes such as “The full bibliographic description still needs to be verified” to “Edition details are unconfirmed.” English featured-book labels now read “Provisional translation.” Georgian titles, concept-cover labels and verification badges were retained. |
| Biography · ბიოგრაფია | Smoothed the Georgian introduction and corrected the punctuation of the equivalent English list of works. Simplified the notice about unconfirmed details and changed “Gantiadi journal — Executive secretary” to “Executive secretary at Gantiadi.” The seven events, dates, source labels and verification statuses remain as recorded. |
| Books · წიგნები | Made the decade-filter instructions consistent across both languages. Standardised “Publication year unconfirmed” in English and kept the Georgian uncertainty wording. Omitted empty translation and recognition rows from public bibliographic details. The working values remain in the data, and documented details still display. The source and publisher fields remain in place. English titles are labelled as provisional translations, with the original Georgian titles in the expandable details. The dated 2003 anniversary edition and the unconfirmed year of *The Shore of Light* were retained. |
| Poems · ლექსები | Replaced the longer availability note with a direct route to the linked publications and refined the English search description. Both original source destinations remain. No poem text was copied, translated or added. |
| Awards · ჯილდოები | Clarified that the honorary-citizen title appears in a photo archive caption and that the date and wording of the official decision remain unconfirmed. The distinction, citation and existing verification status are preserved. |
| Archive · არქივი | Clarified that the two records point to original sources and that the Archive does not currently host downloads. Refined the English descriptions of the article and review, preserving the original titles and source citations. |
| Media · მედია | Clarified how readers can enlarge a local gallery photograph or follow a cited archival source. Made the portrait’s outstanding photographer, provenance and permissions checks more concise. The library photograph is described as a group photograph, avoiding unconfirmed claims about who held which role. Other caption edits preserve the named people and venues. |
| Press · პრესა | Changed the heading from “Press and interviews” to “Press archive” and from „პრესა და ინტერვიუები“ to „პრესის არქივი“. The sole working interview remains unpublished. Clarified the source-link notice and the descriptions of the recollection and anniversary photo record. Both dated newspaper articles, the review, the event, the author page and the online collection retained their categories and citations. |
| Contact · კონტაქტი | Reviewed the Georgian and English text and the existing draft notice. Both page files and their functionality were preserved. The current page does not send or store a message through the site. |

Original Georgian literary and publication titles, name attribution in cited sources, record dates, verification values and source destinations were preserved. English dates use day–month–year, and Georgian uses the existing Georgian long-date form. Provisional English renderings remain identified in context. The source-file titles and unverified dates have not been treated as verified publication details. See [Translation review](TRANSLATION-REVIEW.md).

## Unresolved factual questions

| Topic | What remains to verify |
| --- | --- |
| Biography | Confirm the 1943 birth year from a primary record, the two education records and qualifications, the first publication in „ქუთაისი“, and the starting dates and titles of the roles at „განთიადი“. Obtain exact citations for the two education entries, which still display general source labels. |
| Books | Reconcile the 1974 bibliographic evidence and the dictionary’s 1976 date for „სინათლის ნაპირი“. It remains undated in the public catalogue and cover. Check the printed title form and imprint of „რკინის ყვავილები“, the edition represented by „ცდომილთა დღესასწაული“ and its working 1990 value, and whether a separate 2023 edition of „სიკვდილი სინათლეა“ exists. The documented 2003 anniversary edition remains distinct. |
| Awards | Obtain the municipal decision or certificate confirming the exact title, date, and wording of the Kutaisi honorary citizenship. A cited photo caption is the current evidence. Other award leads from archival captions need their own primary sources before any addition. |
| Press and Archive | Check source availability, the original issue or pages for „სიტყვით გამარჯვებული“, and the printed headline, byline and page range of the „სიზმარ-ბალადა“ review. Obtain a dated original interview source and the relevant permissions before publishing the hidden interview. |
| Media and Poems | Establish the photographer, origin, capture details and permitted credit for the approved sofa portrait. Confirm names, venue forms and photo credits against the original records before adding or republishing images. The poetry links point to external originals. Locally hosted verse requires edition and page citations plus permission or another documented reuse basis. |

The older [literary content audit](LITERARY-CONTENT-AUDIT.md) records the supporting source leads. This local editorial pass used that evidence and the website copy. It did not independently verify historical claims or make requests to external citation hosts.

## Owner decisions before release

1. **Approve portrait reuse and credit.** Approval of the crop and monochrome treatment is separate from permission to publish the underlying photograph. Confirm the photographer or rights holder, approved credit, and reuse permission for the Georgian and English pages and the Media copy.
2. **Approve provisional English titles and name forms.** Review the descriptive translations in [Translation review](TRANSLATION-REVIEW.md), especially *The Feast of the Errant*, *Victory through Words* and *Dream Ballad*. Confirm registered or historically appropriate English forms of people, publications and institutions where possible. Retain the provisional labels until official titles can be documented. Any claim of institutional endorsement or official status requires explicit approval.
3. **Approve the release scope for incomplete records.** Decide whether to launch with the present source-only Poetry and Archive pages and the pending labels on dates and distinctions. Keep the existing uncertainty labels until the underlying evidence is available.
4. **Decide on Contact separately.** Approve either the current draft-only page for the first release or a verified public contact channel and its privacy and delivery arrangements. No contact service was activated.
5. **Clear the remaining technical release checks before upload.** Recheck the exact publisher and archive URLs. The earlier QA recorded HTTP 402 on two Apinazhi links and HTTP 410 on seven NPLG/Iverieli links. Before any release, stage a reviewed public-only data export since working data remains readable in the development JS file, and include only authorised materials. [Final regression report](FINAL-REGRESSION-REPORT.md) · [Production deployment notes](PRODUCTION-DEPLOYMENT.md)

## Local verification and file scope

- Read rendered main content, selected accessibility labels, metadata, open book details and expanded timeline entries on all 18 language routes. Compared source URLs before and after the edit. The rendered citation destinations matched exactly, and neither edition’s Contact copy changed. Checked the visible text for working-record, temporary-title and test markers.
- Chrome rendered all 18 routes at 320, 390, 768, 1025 and 1440px in both reading modes. Checked for document overflow, overlapping header controls, unintended Georgian text in the English interface, local resource failures and script exceptions.
- Exercised corresponding-page language switching, reading-mode persistence, retained filters, book and archive searches, previews, gallery controls, browser history and draft-field validation in Chrome at 390px and 1440px in both modes.
- Checked all 18 canonical URLs, reciprocal language alternates, local assets, CSP hashes and sitemap entries. No design, portrait, crop, stylesheet, navigation, animation or contact files were changed. Revised static copy lives in Home and seven internal page pairs. Dynamic copy lives in `data/content.js` and `data/content.en.js`. The presentation-only text changes are in `assets/js/catalogue.js` and `assets/js/localization.js`.
- All work remains local. No production package was created and no files were deployed.
