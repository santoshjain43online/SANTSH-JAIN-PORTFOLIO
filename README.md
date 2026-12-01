# SANTOSH JAIN — Portfolio

Architectural visualization & design portfolio. Plain HTML, CSS and JavaScript — no build step — ready for GitHub Pages.

## Structure

```
index.html               page structure and all written content
css/style.css            design system, layouts, responsive rules
js/config.js             ← EDIT THIS: contact, social links, résumé, YouTube walkthroughs, categories
js/portfolio-data.js     list of portfolio images (file, width, height) per category
js/main.js               rendering, archive viewer, lightbox, scroll animations
assets/images/<category> original images (untouched — also linked as "Original file" in the viewer)
assets/web/lg|sm/...     web-optimised JPEG copies (2200px / 960px) used on the site
assets/resume/           résumé PDF
```

## Common edits

- **Add a YouTube walkthrough** — add a line to `walkthroughs` in `js/config.js`:
  `{ id: "VIDEO_ID", title: "Project name", place: "City" }` (the id is the part after `watch?v=`). The thumbnail loads automatically.
- **Facebook link** — paste the URL into `social.facebook` in `js/config.js`. Until then the icon shows greyed-out.
- **Add a portfolio image** — copy it into `assets/images/<category>/`, then add a line to that category in `js/portfolio-data.js`, e.g. `["40-exterior-40.jpeg", 2880, 1603, true],` (`true` = use the original file because no web copy exists).
- **Change a category cover image or text** — `categories` in `js/config.js`.
- **Replace the résumé** — overwrite the PDF or change `resume` in `js/config.js`.

## Run locally

Open `index.html` directly in a browser, or (recommended, so everything behaves like the live site) start a small server in this folder:

```
python -m http.server 8000
```

then visit http://localhost:8000

## Publish on GitHub Pages

1. Commit and push to the `main` branch of the GitHub repository.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch `main`, folder `/ (root)`, Save.
3. The site appears at `https://<username>.github.io/<repository>/` after a minute or two.

All paths are relative, so the site works from the repository sub-path.

## Libraries (loaded from CDN)

- GSAP 3.12.5 + ScrollTrigger — scroll choreography (cdnjs)
- Lenis 1.1.13 — smooth scrolling (unpkg)
- Google Fonts — Archivo, Inter Tight

If the libraries cannot load, or a visitor has "reduce motion" switched on, the site falls back to a complete static layout.
