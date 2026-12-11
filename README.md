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

## Deploy (Cloudflare Pages or Netlify)
Build command `npm run build`, output directory `dist`, then add `library.bayaninstitute.net` as the custom domain.
If you ever delete the project, delete the `library` DNS record too (prevents subdomain takeover).

## Safety rules
- No secrets, tokens or `.env` files in this repo.
- No names, photos or results of minors without parental consent.
- Cite sources; check licences before republishing third-party text.
- Keep Bayan app cookies host-only (no `Domain=.bayaninstitute.net`).
