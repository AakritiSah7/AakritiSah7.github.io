# Aakriti Sah — Personal Portfolio

A responsive React + Vite portfolio for Aakriti Sah, a Mechanical Engineering student at NIT Patna exploring Python, problem-solving, AI/ML, and open-source development.

## Features

- Responsive, mobile-first layout
- Light and dark themes with `localStorage` persistence
- Project cards linking to the supplied GitHub repositories and commits
- Public GitHub profile/repository data loaded from GitHub's public REST API
- Contribution graph image from the third-party `ghchart.rshah.org` service
- Accessible navigation labels, reduced-motion support, SEO and social metadata
- Loading and error states for GitHub API requests

## Requirements

- Node.js 18+ (recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local development URL, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

1. Create a public repository named **AakritiSah7.github.io** under the GitHub account `AakritiSah7` (or change the `base` value in `vite.config.js` to match your repository name).
2. Push this project to that repository.
3. In `vite.config.js`, the configured base path is `/AakritiSah7.github.io/`. For a user/organization repository named `AakritiSah7.github.io`, change the base to `/` (recommended).
4. Install dependencies and deploy:

```bash
npm install
npm run deploy
```

5. In GitHub, open **Settings → Pages** and choose the `gh-pages` branch as the deployment source if it is not selected automatically.

Alternatively, use GitHub Actions to build `dist/` and publish it to GitHub Pages. For a repository named `AakritiSah7.github.io`, set Vite's `base: '/'`.

## Deploy to Vercel

1. Import the repository into Vercel.
2. Select **Vite** as the framework preset.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy. No environment variables are required.

## Updating content

- Edit the project list and learning list near the top of `src/main.jsx`.
- Edit profile links in the `GITHUB` and `LINKEDIN` constants.
- The GitHub API section automatically reads public repositories and basic public profile counts. GitHub may apply unauthenticated API rate limits; if the API is unavailable, the page displays a fallback link.
- The contribution chart is a third-party image endpoint. If it is unavailable, a fallback link to GitHub is displayed.

## Accuracy notes

Project descriptions are intentionally conservative because the website is not configured to read project source code or README contents. Technologies and feature lists should be expanded only after checking the corresponding repositories. The supplied commit links are preserved on each project card.

## Project structure

```text
aakriti-portfolio/
├── public/
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## License

Personal portfolio starter. Add a license if you intend to distribute or reuse the source publicly.


## Recommended website address

For a short public URL, create a GitHub repository named exactly `AakritiSah7.github.io` and publish this site with GitHub Pages. The resulting address will be `https://aakritisah7.github.io` (subject to GitHub Pages setup and account availability). The browser tab title is set to **Aakriti Sah | Portfolio**, with a custom teal `a.` favicon.
