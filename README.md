# Veiled Sweets

Website for Veiled Sweets, a made-to-order bakery. Next.js (App Router) + TypeScript + Tailwind CSS v4.

See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel + domain setup.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## Editing content

Almost everything lives in **`src/config/site.ts`**:

- Brand name, domain, tagline, description
- Instagram handle/URL/DM link, Facebook Page and Messenger links
- Google Business Profile URL (optional; leave `undefined` to hide)
- Made-to-order badge, lead time, ordering note, steps and FAQs
- Featured treats and fallback gallery images

Values marked `TODO(placeholder)` must be replaced before launch.

### Homepage social showcase

The "Fresh from the oven" section keeps itself up to date from Instagram/Facebook.
Configure it in `siteConfig.socialFeed` or with env vars (see `.env.example`):

1. **Hosted widget** (Elfsight, Behold, SociableKit, Curator…): set
   `NEXT_PUBLIC_SOCIAL_WIDGET_SCRIPT_SRC` and `NEXT_PUBLIC_SOCIAL_WIDGET_CLASS`
   (plus `NEXT_PUBLIC_SOCIAL_WIDGET_ATTRIBUTES` if the widget needs data attributes).
2. **JSON feed** (e.g. a Behold JSON feed URL): set `NEXT_PUBLIC_SOCIAL_FEED_URL`.
3. **Nothing set**: shows Instagram/Facebook profile cards and the `galleryImages` grid.

Third-party scripts and feeds load only when a visitor scrolls near the section.
If they fail, are blocked, or take longer than `timeoutMs`, the fallback grid shows instead.
Env vars are baked in at build time, so redeploy after changing them.

### Swapping placeholder images for real photos

The images in `public/images/placeholders/` are simple illustrations drawn by
`scripts/generate-placeholders.py` (no stock or third-party photos). To use real
photos, drop them in `public/images/treats/` (JPG/WebP, portrait 4:5 works best)
and update the `image` / `src` paths in `site.ts`. Next.js optimizes them automatically.

## SEO

- Site-wide metadata (title, description, Open Graph, Twitter) is in `src/app/layout.tsx`, built from `siteConfig.seo`. Per-page metadata uses `pageMetadata()` in `src/lib/metadata.ts`.
- The share image is generated from config by `src/app/opengraph-image.tsx`.
- Bakery JSON-LD comes from `bakeryJsonLd()` in `src/lib/structuredData.ts`. It uses only config values: no address, ratings, prices or hours. `serviceArea` and `googleBusinessUrl` are included only when set.

## Site rules

- No physical street address anywhere on the site.
- "Made to Order" is highlighted throughout.
- Every order/contact button links to Instagram or Facebook. There are no forms.
