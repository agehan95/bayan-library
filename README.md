# Bayan Learn

Open learning site (Astro + Starlight) for learn.bayaninstitute.net. Menu, mobile menu and search come with Starlight.

## Write
- Add a `.md` file under `src/content/docs/<section>/`.
- A section appears on the site once it has a page without `draft: true`.
- `npm run dev` shows drafts too; the published build never does.
- A new section: add a folder and one line in `sections.mjs`.
- Record `sources`, `reviewedBy` and `reviewedOn` in the front matter.

## Run
```
npm install
npm run dev
npm run build
```

## Deploy (GitHub Pages)
Push to `main` and `.github/workflows/deploy.yml` builds and publishes. In the repo: Settings > Pages > Source = GitHub Actions, set the custom domain to `learn.bayaninstitute.net` and tick Enforce HTTPS. DNS: CNAME record `learn` pointing to `YOUR-USER.github.io`.
If you ever remove the site, remove that DNS record too.

## Safety rules
- No secrets, tokens or `.env` files.
- No teacher answer keys, private event notes or unreleased competition questions. Drafts here are readable on GitHub.
- No names, photos or results of minors without parental consent.
- Check licences before republishing third-party text.
