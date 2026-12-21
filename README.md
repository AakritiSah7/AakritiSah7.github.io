# Aakriti Sah — Personal Portfolio

A responsive React + Vite portfolio for Aakriti Sah, a Mechanical Engineering student at NIT Patna exploring Python, problem-solving, Artificial Intelligence, and Machine Learning.

**Live website:** https://aakritisah7.github.io/

## What's included

- Minimal, responsive layout for desktop, tablet, and mobile
- Light and dark themes with preference persistence
- About, skills, selected projects, learning journey, and contact sections
- Four selected projects only, each linking to its repository and supplied commit
- Direct GitHub, LinkedIn, and email links
- Accessible navigation labels, keyboard-friendly controls, reduced-motion-friendly CSS, and SEO metadata
- No repository feed, contribution graph, follower counts, or fabricated statistics
- No runtime API calls: the portfolio does not depend on GitHub API availability to render

## Tech stack

- React 18
- Vite
- JavaScript
- CSS
- Lucide React icons

## Project structure

```text
aakriti-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or newer (Node.js LTS recommended)
- npm (included with Node.js)
- Git, if you plan to push changes to GitHub

Check that Node.js and npm are available:

```bash
node --version
npm --version
```

If either command is not recognised on Windows, install the LTS release of Node.js from https://nodejs.org/, keep the option to add Node.js to `PATH` enabled, close and reopen PowerShell, and run the version checks again.

## Run locally

Open PowerShell or a terminal in the project folder (`aakriti-portfolio`) and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173/.

If PowerShell blocks the npm script but Node.js is installed and on `PATH`, try the Windows command shim:

```powershell
npm.cmd install
npm.cmd run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production-ready website is generated in `dist/`. The preview command serves that build locally so you can check it before deployment.

## Deploy to GitHub Pages

This project is configured for a GitHub *user site* repository named exactly `AakritiSah7.github.io`. Vite's `base` is `/`, which is correct for the requested URL:

https://aakritisah7.github.io/

1. Sign in to the GitHub account **AakritiSah7**.
2. Create (or use) a public repository named exactly `AakritiSah7.github.io`.
3. Put the contents of this project folder in the repository root and push them to the `main` branch.
4. From the project folder, run:

   ```bash
   npm install
   npm run deploy
   ```

   The deploy script builds the site and publishes the contents of `dist/` to the `gh-pages` branch.
5. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `gh-pages` and `/ (root)`, then save.
6. Wait for the Pages deployment to finish. The first deployment or a configuration change can take a few minutes.

To deploy later changes, commit and push your source changes to `main`, then run `npm run deploy` again. If you are using PowerShell and `npm` is not recognised, first fix the Node.js `PATH` setup described above; `npm.cmd` is an alternative only when that command is available in your terminal.

## Deploy to Vercel (alternative)

1. Import `AakritiSah7.github.io` (or the repository containing this project) into Vercel.
2. Select **Vite** as the framework preset.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Deploy. No environment variables are required.

## Updating content

- Edit the `projects` array near the top of `src/main.jsx` to update project names, descriptions, icons, and links.
- Edit the `learning` array in the same file to update the **Currently learning** list.
- Edit `GITHUB`, `LINKEDIN`, and `EMAIL` constants near the top of `src/main.jsx` if your profile/contact links change.
- Edit `src/styles.css` to adjust the visual design.

Project descriptions are kept concise and conservative. Add technology labels or more detailed features only after confirming them in the relevant repository.

## Accuracy and privacy

The site displays only the four selected projects and the profile/contact links listed above. It intentionally does not show all public repositories, contribution activity, follower counts, or GitHub statistics. It does not fetch or publish data from other GitHub accounts.
