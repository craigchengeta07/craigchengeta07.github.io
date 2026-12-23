# Craig Rutendo Chengeta — Personal Portfolio

Static personal portfolio built with React, Vite, TypeScript, Tailwind CSS, and a lightweight Three.js hero backdrop.

## Updating Your Content

Almost everything on the site lives in **one file**:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

You can edit:
- **Headline & bio:** update `profile.headline`, `profile.shortBio`, and `profile.aboutParagraphs`
- **Profile photo:** drop an optimized image into `public/` (for example `public/photo.jpg`) and set `photo: '/photo.jpg'` inside `src/data/portfolio.ts`
- **Contact links:** fill in `contact.email`, `contact.linkedin`, and `contact.github` — the Contact section, Hero button, and nav link appear automatically once at least one link is set
- **Skills:** add grouped entries to `skills: [{ category: '...', items: [...] }]` — the Skills section and nav link appear automatically
- **Projects & achievements:** add, edit, or reorder cards and status labels (`'in-progress' | 'planned' | 'completed'`)
- **Accent color:** change `--color-accent` in [`src/index.css`](src/index.css)

Empty links and empty sections stay hidden automatically, and section numbers (`01`, `02`, …) adjust with no gaps.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build static files into dist/
npm run preview  # Preview the production build locally
```

## Publishing to GitHub Pages

This project includes `.github/workflows/deploy.yml` and `public/.nojekyll`, configured for `https://<username>.github.io/`.

1. Create a public repository named `<username>.github.io` on GitHub.
2. Push this project to the `main` branch.
3. In GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Every push to `main` rebuilds and deploys the site automatically.

> If you deploy to a project repository (`<username>.github.io/<repo-name>/`) instead, update `base` in `vite.config.ts` to `'/<repo-name>/'`.
