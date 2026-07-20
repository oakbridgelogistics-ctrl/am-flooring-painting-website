# AM Flooring Painting and More LLC — Website

A single-page marketing site for AM Flooring Painting and More LLC, serving the Las Vegas Valley (Las Vegas, North Las Vegas, Henderson, Boulder City).

## Project structure

```
am-project/
├── index.html        # All page markup/sections
├── css/
│   └── styles.css    # All styling (colors, type, layout, responsive rules)
├── js/
│   └── script.js     # Mobile nav toggle + estimate form handling (Formspree + mailto fallback)
├── assets/           # placeholder SVGs provided — replace with real photos in this folder
├── .github/workflows/deploy.yml  # GitHub Actions workflow to publish to GitHub Pages
├── .gitignore
└── README.md
```

## Running it locally

No build tools or dependencies required — it's plain HTML/CSS/JS.

**Easiest option:** just double-click `index.html` to open it in a browser.

**Recommended (for live-reload while editing in VS Code):**
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

## Working on this with Claude Code

Open this folder in VS Code, then run `claude` in the integrated terminal (or use the Claude Code extension). Good first prompts:

- "Replace the placeholder project photos in the Projects section with images from /assets — I've added them there."
- "Wire up the estimate form in js/script.js to submit to Formspree" (or whatever form backend you choose)
- "Add a real Google Map embed to the Service Areas section using our business address"
- "Create an About page as its own HTML file and link the nav to it"
  
### Formspree setup (quick)

- Sign up at https://formspree.io and create a form; you'll receive a form ID like `mxyzabkl`.
- In `index.html`, replace the placeholder `data-formspree-id="YOUR_FORM_ID"` on the `<form id="estimateForm">` element with your form ID.
- Optionally add an `_replyto` hidden field or rely on the `email` input.

The site JS will attempt to POST to Formspree and show the same "request received" message on success. If no Formspree ID is set, the script falls back to opening the visitor's mail client (`mailto:`) with the form contents.

### Deploying to GitHub Pages

1. Create a repository and push this folder to the `main` branch.
2. The included GitHub Actions workflow (`.github/workflows/deploy.yml`) will publish the repository root to GitHub Pages on pushes to `main`.
3. If you prefer to use the `gh-pages` branch or a custom build step, update the workflow accordingly.

Notes:
- The workflow uses the official Pages actions and requires no extra secrets for a basic publish. If you want a custom domain, add a `CNAME` file to the repo root.
- After the first push, GitHub Pages may take a minute to provision; visit the repository Settings → Pages to confirm the URL.

## Things still marked as placeholders

- **Projects section** — gallery cards are empty gradient blocks; swap in real before/after photos
- **Reviews section** — testimonials are placeholder text; replace with real client quotes
- **Estimate form** — currently shows a "request received" message but doesn't send anywhere. Needs a form backend (Formspree, Netlify Forms, a simple email API, etc.) before it will actually reach an inbox.
- **Logo** — currently a hand-coded SVG approximation of the house + "AM" mark. If you have the original vector logo file (AI/SVG/EPS), swap it in for pixel-perfect accuracy.

## Brand reference

See `AM-Flooring-Painting-Brand-Guide.md` (delivered alongside this project) for colors, type, and logo usage rules.
