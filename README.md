# Avtandil Kurashvili — Georgian Author Website Starter

A responsive, multi-page static website starter for the Georgian writer Avtandil Kurashvili. The interface and website copy are entirely in Georgian. This README is in English for development use.

## Visual concept

The design follows a contemporary literary-house aesthetic: parchment and stone
surfaces, ink-blue structure, restrained terracotta and olive accents, Georgian
serif typography, asymmetric editorial grids, and accessible interaction. It is
intended to resemble a cultural institution or curated author archive rather
than a commercial product.

## Technology stack

- Semantic HTML5
- Modern responsive CSS
- Vanilla JavaScript
- Structured content in `data/content.js`
- No build tools or package installation required

This was chosen because you requested a beginner-friendly HTML/CSS/JavaScript starting point for Visual Studio Code and Codex. The project can later be migrated to React or Next.js.

## Pages

- `index.html` — home
- `pages/biography.html` — biography and timeline
- `pages/books.html` — filterable book catalogue
- `pages/poems.html` — accessible short-excerpt poetry reader
- `pages/awards.html` — awards and recognition
- `pages/archive.html` — PDF archive
- `pages/media.html` — gallery and lightbox
- `pages/press.html` — interviews, criticism, and press
- `pages/contact.html` — professional contact information and an offline message draft

## Folder structure

```text
avtandil-kurashvili-website/
├── index.html
├── README.md
├── data/
│   └── content.js
├── pages/
│   ├── biography.html
│   ├── books.html
│   ├── awards.html
│   ├── archive.html
│   ├── media.html
│   ├── press.html
│   └── contact.html
└── assets/
    ├── css/styles.css
    ├── js/
    │   ├── main.js
    │   ├── home.js
    │   ├── book-cover.js
    │   ├── biography.js
    │   ├── catalogue.js
    │   ├── poems.js
    │   ├── press.js
    │   ├── media.js
    │   ├── awards.js
    │   └── archive.js
    ├── images/
    │   ├── portrait-placeholder.svg
    │   └── favicon.svg
    └── documents/
```

## Run locally

### Recommended: VS Code Live Server

1. Extract the ZIP folder.
2. Open Visual Studio Code.
3. Choose **File → Open Folder** and select `avtandil-kurashvili-website`.
4. Install the VS Code extension **Live Server** by Ritwick Dey.
5. Right-click `index.html` and choose **Open with Live Server**.
6. Your browser should open a local address similar to `http://127.0.0.1:5500`.

### Alternative: Python local server

Open the Terminal in the project folder.

Run in Terminal:

```bash
python3 -m http.server 8000
```

Then open in your browser:

http://localhost:8000

## Replace text and structured content

All collection-driven content is stored in:

```text
data/content.js
```

Edit the collections named:

- `biography`
- `books`
- `poems`
- `awards`
- `press`
- `media`
- `archiveDocuments`
- `quotations`
- `statistics`

Each content entry includes `title`, `date`, `category`, `description`, `source`,
`sourceUrl`, and `verification`. Use one of these verification values:

- `verified`
- `needs-review`
- `placeholder`

Preserve quotation marks, commas, and braces. A JavaScript syntax error can stop
the corresponding collection from rendering. Placeholder and review-required
records may be labelled or kept out of the public view, depending on the collection.

## Replace the portrait and book covers

1. Add image files to `assets/images/`.
2. Prefer lowercase, hyphenated filenames, for example:
   - `avtandil-kurashvili-portrait.webp`
   - `sinatlis-napiri-cover.webp`
3. For a book, set its `cover` field in `data/content.js` to a path such as
   `assets/images/sinatlis-napiri-cover.webp`. The homepage, catalogue and cover
   preview use this image automatically. Leave the field empty to use the
   labelled typographic cover. Keep the book's `coverStyle` to retain its assigned color.
4. For a portrait, update the relevant image paths and Georgian `alt` text.

Recommended dimensions:

- Main portrait: 1200 × 1500 px, WebP or high-quality JPEG, under 350 KB where possible
- Book covers: 800 × 1200 px, WebP or JPEG, under 250 KB
- Gallery images: 1600 × 1200 px, WebP or JPEG, under 450 KB
- Open Graph sharing image: 1200 × 630 px
- Favicon: SVG or 512 × 512 PNG

Do not publish an image unless copyright and attribution are clear.

## Add PDF documents

1. Create `assets/documents/` if it does not exist. Add only PDF files you have permission to distribute publicly.
2. Use filenames such as:
   - `biography-ka.pdf`
   - `selected-poems-preview.pdf`
   - `interview-2024.pdf`
3. In the `archiveDocuments` collection in `data/content.js`, set `file` to the real relative path:

```js
file: "../assets/documents/biography-ka.pdf"
```

4. Add the actual file size, date, and source. Test the view and download links from the Archive page.
5. For a document hosted elsewhere, leave `file: ""` and put the publisher or archive URL in `sourceUrl`. The public page links to the source without offering a local download.
6. Keep both fields empty when material is unavailable.

Suggested PDF organization for future growth:

```text
assets/documents/
├── bibliography/
├── book-excerpts/
├── interviews/
├── manuscripts/
├── press/
├── speeches/
└── certificates/
```

When using subfolders, update the paths in `data/content.js`.

## Publish poems, awards, and photographs

- Keep unpublished or uncleared poem text outside the site assets. Browser-side data can be read even when an entry is hidden in the interface. To display an authorized poem, set `verification: "verified"`, set `publicationPermission: "granted"`, and add the approved text in `text` with its original line breaks. Keep the source and publication details with the entry.
- The Awards page displays supported entries with a `sourceUrl` or a `citation` containing `label` and `url`. The demonstration remains in the working data with `verification: "placeholder"`.
- Keep external photographs as source links by marking their rights as `external-copyright`. Use a local image for the gallery only when you can document its use and attribution.

## Contact page

The contact page provides an editable draft area. It has no submission or storage. Before enabling submissions, add approved public contact details, connect a delivery service, and verify that messages are delivered. Add spam protection and a privacy notice before taking public submissions.

## Publish online

Prepare a publish directory using the file inventory in `SECURITY-PRIVACY-AUDIT.md`. Keep local reports, original photo files and unpublished material outside the deployed directory and any public repository.

### GitHub Pages

1. Create a GitHub repository.
2. Upload only the reviewed publish files, preserving their folder structure.
3. Open repository **Settings → Pages**.
4. Select deployment from the main branch and root folder.
5. Save and wait for the public URL.

Because the project is static, it works well on GitHub Pages.

### Netlify

1. Sign in to Netlify.
2. Upload the reviewed publish directory or connect a repository with that directory configured for publishing.
3. No build command is needed.
4. Set the publish directory to the reviewed publish directory.

### Cloudflare Pages

1. Connect the GitHub repository.
2. Select no framework.
3. Leave the build command empty.
4. Set the output directory to the reviewed publish directory.

## SEO and accessibility checklist before launch

- Replace placeholder biography and catalogue data with verified information.
- Add a real canonical URL to every page.
- Add a 1200 × 630 social sharing image.
- Update Open Graph image paths after a domain is available.
- Add structured data using Schema.org `Person` and `Book` after facts are verified.
- Test keyboard navigation and visible focus states.
- Test contrast and text resizing.
- Compress all images.
- Add a privacy notice if analytics or contact submissions are enabled.
- Add source citations to archival and biographical entries.

## Font note

The site serves Noto Serif Georgian and Noto Sans Georgian from `assets/fonts/`. The WOFF2 files retain the original Google Fonts families and Unicode subsets. The matching SIL Open Font License is in `assets/fonts/OFL-Noto-Georgian.txt`.

## Verified-information policy

This starter deliberately avoids filling uncertain facts. Some basic career details are based on the Georgian National Parliamentary Library's public biographical entry, but all information should be rechecked against primary records before the website is described as official.
