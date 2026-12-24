# Developer Portfolio Starter

A minimal, responsive React + Vite portfolio with project detail pages and a persistent light/dark theme toggle.

## Run locally

1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.
4. Run `npm run build` to create the production site in `dist/`.

## Edit your portfolio

- Homepage sections: `src/pages/Home.jsx`.
- Project case study layout: `src/pages/Project.jsx`.
- Project data: one file per project in `src/data/projects/`. Register new projects in `src/data/projects/index.js`.
- Shared UI: `src/components/`.
- Visual styles are grouped by responsibility in `src/styles/`.
- Replace `public/Adil_Resume.pdf` with your final resume PDF and keep the filename `Adil_Resume.pdf` so the download buttons work.
- Each project slug creates a route at `/projects/<slug>`.

## Publish with GitHub + Netlify

1. Create a GitHub repository and push this folder.
2. In Netlify choose **Add new site → Import an existing project** and connect the repository.
3. Build command: `npm run build`; publish directory: `dist`.
4. Every push to the connected branch triggers a new deployment.

This is a static site; no server, database or paid domain is needed for the first version. Netlify provides a free `*.netlify.app` address.

## Before publishing

Replace the placeholder contact email and social links, add your real resume, and review project descriptions for confidential Wells Fargo information. Do not publish internal URLs, customer data, credentials, proprietary diagrams or restricted architecture details.
