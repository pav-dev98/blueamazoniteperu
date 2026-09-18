# Blue Amazonite Peru

The source code for the Blue Amazonite Peru website: a focused B2B presentation of natural Peruvian amazonite in rough / unpolished form.

**Production URL:** [web.blueamazoniteperu.com](https://web.blueamazoniteperu.com)

## Purpose

This site is designed to help international wholesale and commercial buyers evaluate the material and begin a direct conversation. It deliberately avoids ecommerce checkout, unsupported marketing claims, stock photography, and unverified business information.

## Technology

- Next.js with the App Router
- TypeScript
- Tailwind CSS (available in the project)
- Purpose-built CSS for visual fidelity

## Local development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm start
```

## Project structure

```text
app/
  globals.css          Visual system and responsive styles
  layout.tsx           Site metadata and JSON-LD structured data
  page.tsx             Home route
  site-content.tsx     Page content and client-side interactions
  robots.ts            Generated /robots.txt route
  sitemap.ts           Generated /sitemap.xml route
public/
  images/              Original product photographs
  llms.txt             Guidance file for AI systems
```

## Content and images

The photographs under `public/images/` are real product photographs. Do not replace them with stock imagery or generated material photographs.

All product, origin, availability, pricing, logistics, certification, and business claims must be confirmed before they are added to the site or its structured data.

## Contact

The visible commercial contact channel is WhatsApp: [+56 9 2826 0797](https://wa.me/56928260797).

The enquiry form currently does not submit data to a backend or email recipient. Configure a verified recipient and an appropriate form-handling service before enabling form delivery.

## SEO

The canonical and indexable domain for this project is:

```text
https://web.blueamazoniteperu.com
```

The site includes:

- Next.js metadata for title, description, canonical, Open Graph, and Twitter cards
- JSON-LD for `Organization`, `WebSite`, and the confirmed `Product` details
- Generated `robots.txt` and `sitemap.xml`
- `llms.txt` for AI-search guidance

Keep absolute URLs in metadata, structured data, sitemap, robots, and `llms.txt` aligned with this domain.

## Deployment checklist

- Configure `web.blueamazoniteperu.com` as the production domain.
- Confirm HTTPS and that the canonical URL resolves to the deployed site.
- Check `/robots.txt`, `/sitemap.xml`, and `/llms.txt` after deployment.
- Validate JSON-LD against the published page.
- Confirm the WhatsApp contact link opens the intended account.
- Add a real form recipient only when the commercial workflow is ready.
