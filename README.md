<div align="center">

<img src="docs/banner.svg" alt="KALA, a Neo-Brutalist portfolio template" width="100%" />

<br />

![License: MIT](https://img.shields.io/badge/LICENSE-MIT-c6f24e?style=for-the-badge&labelColor=000000)
![Dependencies: 0](https://img.shields.io/badge/DEPENDENCIES-0-7b4df5?style=for-the-badge&labelColor=000000)
![Build step: none](https://img.shields.io/badge/BUILD_STEP-NONE-ff7f9e?style=for-the-badge&labelColor=000000)

**A bold, hard-edged developer portfolio you can fork, edit in one file and deploy anywhere.**

[Features](#-features) · [Screenshots](#-screenshots) · [Quick start](#-quick-start) · [Customize](#-customization-guide) · [Deploy](#-deployment) · [Contribute](#-contributing)

</div>

---

## ▌Overview

KALA is a four-page, static portfolio site built in the **Neo-Brutalist** style: thick black borders, hard offset shadows, grid backgrounds and a flat lime, purple, pink and off-white palette.

It is plain HTML, CSS and JavaScript. There is **no framework, no package manager and no build step**. All of the site's content (name, links, skills, projects, certifications, experience) lives in a single file, [`js/data.js`](js/data.js), and the pages render themselves from it.

> [!NOTE]
> This repository ships with its author's own content (name, photo, resume, project and certification entries) so you can see a finished site. Replace all of it with yours; see [Before you publish your own](#-before-you-publish-your-own).

## ▌Features

| | |
|---|---|
| **One content file** | Edit `js/data.js` and the home, projects and certifications pages all update. |
| **Home page** | Hero with a typed code card, skills row, featured-projects carousel, certifications panel, experience timeline and call to action. |
| **Projects page** | Category filters, text search, and `?tag=` links from the skills row. Every card opens a details dialog. |
| **Certifications page** | Category and skill filters, three sort orders, bookmarks (saved in the browser), details dialogs, animated stats and a learning-journey chart, all computed from your data. |
| **Blog page** | A simple page with an empty state and a topics list, driven by `data.blog`. |
| **Contact dialog** | A form that composes an email to you with `mailto:`. There is no backend, and nothing is sent anywhere else. |
| **Original artwork** | Six inline SVG illustrations for project cards, drawn in the same style as the site. |
| **Responsive** | The layout is restructured for tablet and phone (full-screen mobile menu, stacked sections, swipeable carousel), not just shrunk. |
| **Motion that respects users** | Scroll reveals, a progress bar, page-wipe transitions and press-down button shadows. All of it is switched off under `prefers-reduced-motion`. |
| **Accessible basics** | Skip link, visible focus rings, keyboard-operable carousel, dialogs and filters, labelled controls. |
| **Fast and private** | Self-hosted fonts, no third-party requests, no analytics, no cookies. The only browser storage is the saved-certifications list. |

## ▌Screenshots

<table>
  <tr>
    <td width="68%" align="center"><b>Home</b><br /><img src="docs/screenshots/home-desktop.png" alt="Home page on desktop" /></td>
    <td width="32%" align="center"><b>Home (phone)</b><br /><img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" /></td>
  </tr>
  <tr>
    <td align="center"><b>Certifications</b><br /><img src="docs/screenshots/certifications-desktop.png" alt="Certifications page on desktop" /></td>
    <td align="center"><b>Projects</b><br /><img src="docs/screenshots/projects-desktop.png" alt="Projects page on desktop" /></td>
  </tr>
</table>

## ▌Tech stack

| Layer | What is used |
|---|---|
| Markup | HTML5 (`<dialog>` for popups) |
| Styling | Hand-written CSS with custom properties, grid and flexbox |
| Behavior | Vanilla JavaScript as classic scripts (no modules, no transpiling), `IntersectionObserver` for reveals |
| Fonts | [Archivo Black](https://fonts.google.com/specimen/Archivo+Black) and [Space Mono](https://fonts.google.com/specimen/Space+Mono), self-hosted as `.woff2` in `assets/fonts/` |
| Icons and art | Inline SVG, defined in `js/ui.js` |
| Tooling | None. No `package.json`, bundler or dependencies. |

## ▌Project structure

```text
.
├── index.html            Home page
├── projects.html         All projects (filters + search)
├── certifications.html   Certifications (filters, sort, chart)
├── blog.html             Blog page
├── css/
│   └── style.css         The whole design system and responsive rules
├── js/
│   ├── data.js           ALL site content: edit this first
│   ├── ui.js             Shared header/footer, icons, artwork, dialogs, scroll effects
│   ├── home.js           Home page: hero, skills, carousel, tiles, timeline
│   ├── projects.js       Projects page
│   └── certs.js          Certifications page
├── assets/
│   ├── Rishaan-Kala-Resume.pdf   Target of the "Download resume" buttons
│   ├── favicon.svg
│   ├── fonts/            Self-hosted .woff2 files
│   └── img/profile.webp  Hero portrait
├── docs/                 README banner and screenshots
├── LICENSE
└── README.md
```

## ▌Quick start

You need nothing installed except a browser, plus anything that can serve a folder over HTTP.

```bash
git clone <your-repo-url>
cd <repo-folder>

# serve the folder, then open http://localhost:8000
python3 -m http.server 8000
```

Any static file server works. Serve the folder over HTTP instead of double-clicking `index.html`: opening it from `file://` runs the site, but browsers may refuse to load the preloaded fonts that way.

## ▌Customization guide

### 1. Your content: `js/data.js`

| Key | What it controls |
|---|---|
| `person` | `name` (footer), `first` (hero badge), `brand` (logo text), `tagline` (hero paragraph), `email`, `github`, `linkedin`, `site`. The last four feed the social icons and the contact dialog. `role` and `location` are stored for your reference but are not displayed anywhere. |
| `skills` | The six skills in the home-page row. Each links to `projects.html?tag=<id>`. Supported `icon` values: `react`, `ts`, `node`, `tailwind`, `python`, `git`. |
| `projects` | `id`, `title`, `summary`, `description`, `category`, `tags`, `links` (`[{ label, href }]`), plus `art` and `color` (below). Use `links: []` for a project with no public link. |
| `certifications` | `id`, `issuer`, `title`, `date` (`"YYYY-MM"`), `category`, `description`, `tags`, `color`, `url`. If `url` is set, the details dialog shows a "Verify credential" button. |
| `experience` | `role`, `org`, `period`, `summary`, rendered as the home-page timeline. An empty list leaves that block empty. |
| `blog` | `topics` (strings) and `posts` (`[{ title, summary, href }]`). With no posts, the page shows its empty state. |
| `sampleNotice` | `true` shows a black "sample content" strip on the home and certifications pages. Set it to `false` once the content is yours. |

Project card options:

- `art`: `gauge`, `branch`, `radar`, `terminal`, `weave` or `search` (the illustration)
- `color`: `lime`, `pink` or `purple` (the frame behind it)

Certification notes:

- `color` takes `lime`, `pink` or `purple`.
- The sidebar's category list is fixed in `js/certs.js` (`Web Development`, `Frontend`, `Backend`, `Database`, `Tools & Platforms`). Certifications always appear under **All**, and appear under a category only when their `category` matches one of these names.

### 2. Colors and spacing: `css/style.css`

The palette lives in `:root` at the top of the file:

```css
--bg:     #f5f3ee;   /* off-white page */
--lime:   #c6f24e;
--purple: #7b4df5;
--pink:   #ff7f9e;
--bw:     3px;       /* border width */
--sh:     6px 6px 0 var(--ink);   /* hard shadow */
```

### 3. Things that live outside `data.js`

| Want to change | Where |
|---|---|
| Hero headline ("Software Developer") | `index.html`, the `<h1 id="hero-title">` |
| Hero code card text | `lines` array in `js/home.js` |
| Hero portrait | Replace `assets/img/profile.webp` (the image is referenced in `heroArt()` in `js/ui.js`) |
| Resume | Replace `assets/Rishaan-Kala-Resume.pdf`, or change the `href` of the two resume links in `index.html` |
| Navigation items | `NAV` array in `js/ui.js` |
| Page titles, descriptions and social-preview tags | The `<head>` of each `.html` file |
| Favicon | `assets/favicon.svg` |
| Footer name | Built from `person.name` |

### 🔒 Before you publish your own

- [ ] Replace everything in `person`, `skills`, `projects`, `certifications`, `experience` and `blog`, then set `sampleNotice` to `false`
- [ ] Replace or remove `assets/img/profile.webp` and `assets/Rishaan-Kala-Resume.pdf`, and update the resume links in `index.html`
- [ ] Update the hero headline in `index.html` and the `<title>` and description tags in all four HTML files
- [ ] Update the copyright holder in `LICENSE`

## ▌Deployment

The site is fully static. There is no build command, and the publish directory is the repository root.

- **GitHub Pages**: push to GitHub, then open *Settings → Pages*, choose *Deploy from a branch*, and select your branch and the `/ (root)` folder.
- **Netlify**: import the repository, leave the build command empty and set the publish directory to `/` (the root).
- **Vercel**: import the repository and deploy it as a static site: *Framework preset: Other*, no build command.
- **Anywhere else**: upload the folder contents to any static host or web server.

All links and asset paths are relative, so the site also works from a subfolder.

## ▌Contributing

Contributions are welcome: bug fixes, accessibility improvements, new artwork options and documentation.

1. **Open an issue first** for anything bigger than a small fix, so we can agree on the direction.
2. Fork the repo and create a branch from `main`.
3. Make your change, keeping to these ground rules:
   - Keep it **dependency-free**: no frameworks, bundlers or runtime libraries.
   - Stay inside the **Neo-Brutalist look**: thick borders, hard shadows, the existing palette.
   - Keep content in `js/data.js` and structure in the HTML files.
   - Respect `prefers-reduced-motion` for any new animation.
4. Test it by hand at roughly **1280 px, 820 px and 390 px** wide: check that nothing scrolls sideways and the browser console shows no errors. Try every interactive element you touched.
5. Open a pull request that describes what changed and why. Add screenshots for visual changes.

## ▌License

The code and design in this repository are released under the [MIT License](LICENSE).

- The bundled fonts are Archivo Black and Space Mono, both distributed under the [SIL Open Font License 1.1](https://openfontlicense.org/).
- The personal content shipped as sample material (portrait, resume, name, links, project and certification entries) belongs to its author and is not part of the template. Please do not reuse it as your own; replace it.

<div align="center">

<br />

**Built bold. Fork it, make it yours.**

</div>
