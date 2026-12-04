# Avtandil Kurashvili website · SEO audit

## Scope and changes

The SEO updates are local. The publication target is the [AvtandilKurashvili GitHub Pages project](https://tatiagoletiani.github.io/AvtandilKurashvili/). The work uses the findings of the [literary content audit](LITERARY-CONTENT-AUDIT.md) to avoid treating uncertain records as verified facts.

| Files | Changes |
| --- | --- |
| `index.html` and the eight HTML files under `pages/` | Page-specific Georgian titles and descriptions, consistent Open Graph and X card tags, static JSON-LD and canonical Home link targets. Biography, Books, Awards, Archive, Media and Press also have short record lists for visitors or crawlers without JavaScript. |
| `assets/js/main.js` | Recognizes the directory URL and its `index.html` alias as Home when setting the active navigation item. The transition implementation and animation settings are untouched. |
| `assets/images/social-preview.png` | New original 1200 × 630 text-only sharing card with the archive name in Georgian. |
| `sitemap.xml` | Verified the nine existing canonical URLs and arranged them in navigation order. |
| `SEO-AUDIT.md` | Records the implementation, checks, limitations and Search Console steps. |

## Final Georgian titles and descriptions

| Page | Title | Meta description |
| --- | --- | --- |
| მთავარი | ავთანდილ ყურაშვილი — ბიოგრაფია, წიგნები და ლექსები | გაეცანით ავთანდილ ყურაშვილის ბიოგრაფიასა და წიგნებს, იპოვეთ გამოქვეყნებული ლექსების ბმულები და ნახეთ მისი ცხოვრებისა და შემოქმედების საარქივო მასალები. |
| ბიოგრაფია | ავთანდილ ყურაშვილის ბიოგრაფია და ქრონოლოგია | ავთანდილ ყურაშვილის ბიოგრაფიული ქრონოლოგია მოიცავს ცნობებს განათლების, პირველი პუბლიკაციებისა და ჟურნალ „განთიადში“ მუშაობის შესახებ. |
| წიგნები | ავთანდილ ყურაშვილის წიგნები — გამოცემების კატალოგი | მოძებნეთ ავთანდილ ყურაშვილის პოეტური კრებულები და რომანი „ცდომილთა დღესასწაული“. კატალოგში მითითებულია ბიბლიოგრაფიული წყაროები და დასაზუსტებელი ცნობები. |
| ლექსები | ავთანდილ ყურაშვილის ლექსები — გამოქვეყნებული ტექსტები | ავთანდილ ყურაშვილის ლექსების წასაკითხად იხილეთ ბმულები ჟურნალ „აფინაჟისა“ და „ლიტკლუბის“ გვერდებზე, სადაც მისი პოეზიაა გამოქვეყნებული. |
| ჯილდოები | ავთანდილ ყურაშვილის ჯილდოები და საპატიო წოდებები | იხილეთ წყარო, რომელშიც ავთანდილ ყურაშვილი ქუთაისის საპატიო მოქალაქედ არის მოხსენიებული, და გაიგეთ, რომელი ცნობებია ჯერ კიდევ დასადასტურებელი. |
| არქივი | ავთანდილ ყურაშვილის არქივი — საგაზეთო წყაროები | მოძებნეთ ავთანდილ ყურაშვილის შემოქმედებასთან დაკავშირებული საგაზეთო მასალები. ჩანაწერებში მითითებულია გამოცემის თარიღი, ნომერი და ციფრული წყარო. |
| მედია | ავთანდილ ყურაშვილის პორტრეტი და ფოტოარქივი | ნახეთ ავთანდილ ყურაშვილის პორტრეტი და გაეცანით ფოტოარქივის ჩანაწერებს ლიტერატურული საღამოების, საჯარო გამოსვლებისა და კულტურული ღონისძიებების შესახებ. |
| პრესა | ავთანდილ ყურაშვილი პრესაში — სტატიები და რეცენზია | გაეცანით ავთანდილ ყურაშვილის საგაზეთო სტატიებს, რეცენზიას კრებულზე „სიზმარ-ბალადა“, ავტორის გვერდებსა და საიუბილეო საღამოს ფოტოარქივის ჩანაწერს. |
| კონტაქტი | კონტაქტი და თანამშრომლობა — ავთანდილ ყურაშვილის არქივი | გაეცანით თანამშრომლობის გვერდს და მოამზადეთ შეტყობინების მონახაზი. საჯარო საკონტაქტო მონაცემები ჯერ არ გამოქვეყნებულა და საიტიდან შეტყობინება არ იგზავნება. |

## Canonical URLs, sitemap and crawl access

- The preferred homepage is [the repository directory URL](https://tatiagoletiani.github.io/AvtandilKurashvili/). The direct `index.html` URL remains usable and declares that same canonical. Home links in the brand, header and footer now resolve to the directory URL. The eight internal pages each declare their full HTTPS `/AvtandilKurashvili/pages/<page>.html` URL as canonical. The site uses relative internal links so it can also run at `http://localhost:8000/`. The canonical, Open Graph and sitemap targets all use the published address. [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- The [published sitemap location](https://tatiagoletiani.github.io/AvtandilKurashvili/sitemap.xml) takes the nine public canonical pages from the [local sitemap](sitemap.xml). The sitemap excludes the `index.html` alias, development files, documents and localhost URLs. No unsupported modification dates were added. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- No page source contains a `noindex` directive. The GitHub Pages project publishes under `/AvtandilKurashvili/`. Google reads the applicable file at `https://tatiagoletiani.github.io/robots.txt`, so a `robots.txt` inside this project would have no effect on that host. This repository does not control the host-root file. If you also manage the host-root Pages site, check that its rules allow this project and its CSS and JavaScript. Add this project's sitemap URL to that file only if you control it and want automatic sitemap discovery. Search Console submission works independently. [GitHub Pages hosting model](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Google robots.txt rules](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)
- A read-only fetch of the live homepage and host-root robots file was inconclusive from this environment. Host-level directives, response headers, Google-selected canonicals and current index coverage still need checking against the live deployment. Validation of the updated files used a local server.

## Semantics and JavaScript discoverability

- Reviewed all nine pages for `lang="ka"`, one primary H1 inside the main landmark, labelled navigation, heading order, semantic collections, and useful link text and image alternatives. The existing document outline and article structure met this scope. The homepage portrait has descriptive alt text. The Media lightbox fills the image source and alternative from the active record when opened. These visible components were retained.
- Some record lists originally existed only after JavaScript populated them. Six pages now include a `noscript` list of public titles and available source links. The homepage already has static featured titles, while Poems already has static publication links. Search, filters, full record details and dialogs continue to use the existing renderers. Update the fallback titles and links alongside future catalogue changes. Search systems can still differ in how they process the JavaScript-rendered detail. [Google JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## Social previews and search terminology

Open Graph and X card metadata use each page's title and description, a canonical published URL through `og:url`, the archive's site name through `og:site_name`, and the same original text-only preview image with Georgian alt text. The literary audit found no documented reuse permission for the portrait, so social metadata references the new card. The portrait already shown on the homepage and Media page remains in place. Social networks can retain cached previews after deployment. [Open Graph protocol](https://ogp.me/)

The Georgian name is used naturally in metadata for the relevant pages. JSON-LD includes the transliterated name “Avtandil Kurashvili,” the English archive name, and English aliases for the Georgian literature and poetry topics where relevant. These describe the Georgian site for automated consumers. English translations and separate English URLs are absent, so no alternate-language links were added. Google currently supports a separate site name at domain and subdomain level rather than for a project subdirectory. [Google site-name guidelines](https://developers.google.com/search/docs/appearance/site-names)

## Structured data

| Page | JSON-LD |
| --- | --- |
| Homepage | `WebSite` and `Person`. The latter uses the Georgian name, the Romanized variant and the National Library biography identity reference. |
| Biography | `AboutPage` with that person as its main entity and a `BreadcrumbList`. |
| Books | `CollectionPage`, `BreadcrumbList`, and an `ItemList` of four `Book` items with catalogue titles, genres and authorship. The documented jubilee edition names „პეგასი“ as publisher. |
| Poems, Awards, Archive, Media and Press | `CollectionPage` and `BreadcrumbList`. |
| Contact | `ContactPage` and `BreadcrumbList`. |

Book edition dates are omitted because the catalogue includes conflicting and unresolved dates and some entries describe a work across multiple editions. The graph contains no invented contact data, award claims, offers, or authorization claims. `ProfilePage` was evaluated. `AboutPage` describes this archive's biography without depending on Google's affiliation requirement for profile-page eligibility. The markup describes page content and hierarchy. Rich results are determined by the search engine. [Schema.org Book](https://schema.org/Book), [Google breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [Google profile-page eligibility](https://developers.google.com/search/docs/appearance/structured-data/profile-page)

## Checks run locally

Static checks parsed all nine HTML files, nine JSON-LD blocks and the sitemap. They confirmed unique titles and descriptions, one H1 and main element per page, Georgian language declarations, image alt attributes, matching canonical and Open Graph URLs, valid internal paths and fragment targets, and a 1200 × 630 sharing image. A comparison of the pre-edit and final body markup confirmed the same visible text and elements outside the no-JavaScript fallbacks, with Home URLs normalized.

Chrome screenshots of the first viewport matched pixel for pixel on all nine pages at 390px and 1440px under the same test settings. Chrome also followed the canonical Home links from both local URL layouts, kept the active Home state on the direct alias, and used the existing exit and entrance when tapping Home from the mobile menu. All six record lists rendered with JavaScript disabled. The preview PNG and sitemap returned HTTP 200 on the local repository-path simulation.

## Google Search Console after you publish

1. Add a **URL-prefix** property for `https://tatiagoletiani.github.io/AvtandilKurashvili/`, including the trailing slash. Verify ownership using the file or meta tag provided by Search Console. Publish only the verification token assigned to your property. [Ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Open the **Sitemaps** report and submit `https://tatiagoletiani.github.io/AvtandilKurashvili/sitemap.xml`. Check fetch status and the number of discovered pages. [Submitting a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. Use **URL Inspection** on the homepage, Biography, Books and Poems. Run a live test, then check rendered text, whether indexing is allowed and the canonical Google selects once indexed. Inspect the `index.html` alias to confirm Google sees the directory URL as the intended canonical. Request indexing for key pages after the live checks pass. [URL Inspection](https://support.google.com/webmasters/answer/12482179)
4. Monitor **Page indexing** for affected URLs and **Performance** for Georgian and Romanized author queries. Check sharing previews independently after publication. Search Console verification, sitemap submission and indexing requests are still pending. [Search Console overview](https://support.google.com/webmasters/answer/10267942)
