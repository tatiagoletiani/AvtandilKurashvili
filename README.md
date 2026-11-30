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
- `pages/contact.html` — professional contact form demo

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
    │   ├── biography.js
    │   ├── catalogue.js
    │   ├── poems.js
    │   ├── press.js
    │   ├── media.js
    │   ├── awards.js
    │   └── archive.js
    ├── images/
    │   ├── portrait-placeholder.svg
    │   ├── book-placeholder.svg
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
records are visibly labelled by the interface.

## Replace the portrait and book covers

1. Add image files to `assets/images/`.
2. Prefer lowercase, hyphenated filenames, for example:
   - `avtandil-kurashvili-portrait.webp`
   - `sinatlis-napiri-cover.webp`
3. Replace the relevant `src` path in HTML or `data/content.js`.
4. Always update the Georgian `alt` text.

Recommended dimensions:

- Main portrait: 1200 × 1500 px, WebP or high-quality JPEG, under 350 KB where possible
- Book covers: 800 × 1200 px, WebP or JPEG, under 250 KB
- Gallery images: 1600 × 1200 px, WebP or JPEG, under 450 KB
- Open Graph sharing image: 1200 × 630 px
- Favicon: SVG or 512 × 512 PNG

Do not publish an image unless copyright and attribution are clear.

## Add PDF documents

1. Place authorized PDF files inside `assets/documents/`.
2. Use filenames such as:
   - `biography-ka.pdf`
   - `selected-poems-preview.pdf`
   - `interview-2024.pdf`
3. In `data/content.js`, replace `file: "#"` with a relative path such as:

```js
file: "../assets/documents/biography-ka.pdf"
```

4. Add the actual file size and date.
5. Confirm that download rights permit public distribution.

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

## Contact form

The included contact form is a front-end demonstration. It does not send email. For production, connect it to one of these options:

- Formspree
- Netlify Forms
- Cloudflare Pages Functions
- A custom server-side endpoint

Add spam protection and a privacy notice before enabling submissions.

## Publish online

### GitHub Pages

1. Create a GitHub repository.
2. Upload all project files while preserving the folder structure.
3. Open repository **Settings → Pages**.
4. Select deployment from the main branch and root folder.
5. Save and wait for the public URL.

Because the project is static, it works well on GitHub Pages.

### Netlify

1. Sign in to Netlify.
2. Drag the whole project folder into the deployment area, or connect the GitHub repository.
3. No build command is needed.
4. Set the publish directory to the project root.

### Cloudflare Pages

1. Connect the GitHub repository.
2. Select no framework.
3. Leave the build command empty.
4. Set the output directory to `/` or the repository root as supported by the interface.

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

The CSS loads Noto Serif Georgian and Noto Sans Georgian from Google Fonts. If the site must work without third-party requests, download properly licensed webfont files yourself and host them locally. Do not copy unlicensed font files.

## Verified-information policy

This starter deliberately avoids filling uncertain facts. Some basic career details are based on the Georgian National Parliamentary Library's public biographical entry, but all information should be rechecked against primary records before the website is described as official.
