# Cerashield Sverige

Swedish version of cerashield.net. Next.js (App Router) + TypeScript, no CMS: all copy lives in `/content`.

## Run

```
npm install
npm run dev        # http://localhost:3000
npm run build
```

Deploy: push to GitHub, import in Vercel, set `NEXT_PUBLIC_SITE_URL` to the Swedish domain.

## Before launch

1. `content/site.ts` > `sweden`: fill in the distributor's company, org.nr, address, phone and email. They then appear on the contact page and in the footer.
2. `npm run images`: downloads all 150 photos from the original site into `/public/img` and switches the site to the local copies. Until you run it, images load from the original site's image library.
3. Policy centre links point to head office's PDFs (Spanish/English). Replace with Swedish documents if the distributor trades under its own entity.

## Editing copy

- `content/pages-main.ts`: home, CS-metoden, team, careers, services, marble and stone
- `content/pages-services.ts`: the seven service pages
- `content/pages-projects.ts`: the six project case studies
- `content/pages-misc.ts`: products, 7 questions, news, contact, ISO, policy centre
- `content/site.ts`: navigation, footer, contact details

Each page is a list of blocks. In body text: a line starting with `• ` is a bullet, `## ` a subheading, `**bold**` and `[text](url)` work inline.

URLs are identical to cerashield.net (for example `/the-cs-way`, `/120m-my`), so links map one to one.
