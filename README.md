# Nosheen Fatima — Portfolio

Personal portfolio site. Front-end AI Engineer Intern @ FlyRank AI · BS Computer Science
student @ Lahore Garrison University.

**Live:** https://nosheen1266.github.io/portfolio/

## Stack

Plain HTML, CSS and JavaScript — no framework, no build step, no dependencies.
It's a single page that's easy to read, easy to edit, and deploys straight to
GitHub Pages.

```
portfolio/
├── index.html      # markup + content
├── css/
│   └── style.css   # all styling (CSS variables at the top for quick theming)
├── js/
│   └── main.js      # scroll-spine nav, reveal-on-scroll, typed role text, project accordion
└── README.md
```

## Run it locally

No install needed — just open the file:

```bash
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

Or serve it properly (recommended, so relative paths behave exactly like production):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this folder to a repo named `portfolio` on your account:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/nosheen1266/portfolio.git
   git push -u origin main
   ```

2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
3. Your site goes live at `https://nosheen1266.github.io/portfolio/` within a minute or two.

## Editing content

Everything text-based lives in `index.html`, in order: hero, about, experience, skills,
projects, certificates, education, contact. Each `<section>` has a `data-index` and
`data-label` — the scroll-spine on the left builds itself from those automatically, so
adding or removing a `<section>` updates the nav with no extra JS changes needed.

Colors, fonts and spacing are all CSS custom properties at the top of `css/style.css`
under `:root` — change a value once, it updates everywhere.

## License

MIT — see [LICENSE](LICENSE).
