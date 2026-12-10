# Deploying Veiled Sweets

The site is a static Next.js app. It deploys to Vercel with no special settings and no required environment variables.

## 1. Import the GitHub repo into Vercel

1. Sign in at [vercel.com](https://vercel.com) with the GitHub account that owns `noordigitalwny-netizen/veiledsweets`.
2. Click **Add New… → Project**, find **veiledsweets** and click **Import**. If it isn't listed, click **Adjust GitHub App Permissions** and grant Vercel access to the repo.
3. Leave the defaults Vercel detects:
   - Framework preset: **Next.js**
   - Build command: `npm run build`
   - Output: default (`.next`)
   - Node.js: 20.9 or newer (Vercel's default is fine)
4. **Environment variables (optional).** Only needed for the live social feed on the homepage. Copy the names from `.env.example`, such as `NEXT_PUBLIC_SOCIAL_FEED_URL`. Leave them out and the site shows the built-in photo grid.
5. Click **Deploy**. You'll get a `*.vercel.app` preview URL in a minute or two.

After that, every push to `main` deploys to production automatically, and other branches get preview URLs.

> If you add or change a `NEXT_PUBLIC_…` variable later, redeploy (**Deployments → ⋯ → Redeploy**). These values are baked in at build time.

## 2. Connect veiledsweets.com from Namecheap

### In Vercel

1. Open the project → **Settings → Domains**.
2. Add `www.veiledsweets.com`, then add `veiledsweets.com`.
3. When Vercel asks, choose to **redirect `veiledsweets.com` → `www.veiledsweets.com`**. The site's canonical URL is `https://www.veiledsweets.com`, so www should be the main address.
4. Vercel now shows the exact DNS records each domain needs. **Copy the values from that screen.** Vercel assigns them per project, so values from another project or an old guide can show up as "Invalid Configuration".

### In Namecheap

1. **Domain List → veiledsweets.com → Manage → Advanced DNS.**
2. Under **Host Records**, delete any existing records for `@` and `www` that would conflict. That includes Namecheap's default **URL Redirect Record** and **CNAME** to `parkingpage.namecheap.com`.
3. Add the two records Vercel showed you:

   | Type         | Host  | Value                                                                                      | TTL       |
   |--------------|-------|--------------------------------------------------------------------------------------------|-----------|
   | A Record     | `@`   | The IP from Vercel, e.g. `76.76.21.21` or `216.198.79.1`                                   | Automatic |
   | CNAME Record | `www` | The target from Vercel, e.g. `xxxxxxxxxxxx.vercel-dns-017.com.` (project-specific)         | Automatic |

4. Save each record with the green ✓.
5. Leave the nameservers on **Namecheap BasicDNS**. Don't switch them to Vercel unless you want Vercel to manage all DNS, including email records.

### SSL

There's nothing to buy or upload. Once DNS points to Vercel, Vercel issues and renews free SSL certificates automatically, usually within minutes. DNS changes can take up to 24–48 hours to spread. The Domains page shows **Valid Configuration** for both domains when everything is done.

If you've added **CAA** records in Namecheap, add one that allows Vercel's certificate issuer: Type `CAA`, Host `@`, Value `0 issue "letsencrypt.org"`. If you have no CAA records, you don't need one.

### Check it

- `https://veiledsweets.com` should redirect to `https://www.veiledsweets.com`.
- The padlock shows a valid certificate on both.

## 3. Update the social and Google links

All business links live in **`src/config/site.ts`**. Search for `TODO(placeholder)`.

| What                     | Where in `siteConfig`                                         |
|--------------------------|---------------------------------------------------------------|
| Instagram handle and URL | `instagram.handle`, `instagram.url`                           |
| Instagram DM link        | `instagram.dmUrl`: `https://ig.me/m/<handle>`                 |
| Facebook Page            | `facebook.pageUrl`                                            |
| Facebook Messenger link  | `facebook.messengerUrl`: `https://m.me/<page-username>`       |
| Google Business Profile  | `googleBusinessUrl`: paste the profile's share link. Leave `undefined` to hide it |
| Area served (optional)   | `serviceArea`, e.g. a city or region. Never a street address  |
| Lead time / ordering copy| `ordering.leadTime`, `ordering.note`, `ordering.faqs`         |

Edit the file on GitHub (pencil icon) or locally, then commit to `main`, and Vercel redeploys automatically. Every order button, the footer, the share image and the search-engine data update from these values.

## Production checklist

- [ ] Real Instagram, Facebook and (optional) Google links in `site.ts`
- [ ] Lead times and "From $…" price hints confirmed (or removed) in `site.ts`
- [ ] Real photos in `public/images/treats/` replacing the placeholder illustrations
- [ ] Both domains show **Valid Configuration** in Vercel
- [ ] Optional: social feed env vars set in Vercel, then redeploy
