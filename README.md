# Bayan Library

Static site (Astro + Pagefind) for library.bayaninstitute.net.

## Write
- Khutbahs: add a `.md` file in `src/content/khutbahs/`
- Competition prep: add a `.md` file in `src/content/prep/`
- Set `draft: true` in the front matter to hide a page.

## Run
```
npm install
npm run dev      # local preview
npm run build    # builds to dist/ and indexes search
```

## Deploy (GitHub Pages)
Push to `main` and the workflow in `.github/workflows/deploy.yml` builds and publishes. In the repo: Settings > Pages > Source = GitHub Actions, then set the custom domain to `library.bayaninstitute.net` and tick Enforce HTTPS. DNS: add a CNAME record `library` pointing to `YOUR-USER.github.io`.
If you ever delete the project, delete the `library` DNS record too (prevents subdomain takeover).

## Safety rules
- No secrets, tokens or `.env` files in this repo.
- No names, photos or results of minors without parental consent.
- Cite sources; check licences before republishing third-party text.
- Keep Bayan app cookies host-only (no `Domain=.bayaninstitute.net`).
