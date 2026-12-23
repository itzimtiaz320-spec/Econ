# ECON website
Static site, no build step.

## Run locally
`npm run dev`, then open the address it prints.

## Deploy to Vercel
1. Upload this folder to a GitHub repository (or run `npx vercel` inside it).
2. In Vercel, import it with Framework Preset "Other". No build command. Output directory: `public`.

## Edit
- Pages: `public/*.html`
- Commands: `public/commands-data.js` as [category, usage, description, permission, aliases]
- Colours and layout: `public/style.css`
- Invite and support links: search the HTML files and replace.
