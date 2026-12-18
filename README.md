# Linh Nguyen Van — Portfolio

Professional portfolio built with **HTML5**, **modular SCSS** (7-1 style architecture), **vanilla JavaScript**, and a **basic verification harness**.

## Project Structure

```text
portfolio/
├── index.html                  # Semantic HTML5 portfolio
├── package.json                # Build & verification scripts
├── scripts/
│   └── verify.mjs              # Deterministic harness verification script
├── src/
│   └── scss/
│       ├── abstracts/          # Design tokens, CSS custom properties, mixins
│       ├── base/               # Reset and typography
│       ├── components/         # Buttons, badges, cards, SDLC harness diagram
│       ├── layout/             # Container, grid, header, footer
│       ├── sections/           # Hero, experience, projects, skills, education, contact
│       └── main.scss           # Sass entry point
└── assets/
    ├── css/main.css            # Compiled & compressed CSS (+ source map)
    └── js/main.js              # Theme toggle, project filters, mobile nav, email copy
```

## Harness Commands

```bash
# Install dependencies
npm install

# Compile SCSS and run all verification checks
npm run build

# Watch SCSS changes during development
npm run watch:css

# Run verification harness only
npm run verify
```

## Publish to GitHub Pages (Static HTML)

Because `assets/css/main.css` is pre-compiled and `.nojekyll` is included, you can publish directly to GitHub Pages in two ways:

### Option 1: Direct Branch Deploy (Fastest)
1. Push this repository to GitHub (`main` branch).
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.

### Option 2: Automated GitHub Actions Deploy
1. Push this repository to GitHub (`main` branch).
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` will automatically run `npm run build` (compiling SCSS + running `scripts/verify.mjs`) and deploy the static HTML site via `.github/workflows/deploy.yml`.

