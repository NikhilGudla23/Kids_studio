# Dreamland Kids Studio — Website (Kukatpally KPHB)

Frontend-only React 18 + Vite + TypeScript + Tailwind CSS website for **Dreamland Kids Studio, Kukatpally KPHB, Hyderabad**.

Parents can browse themes, compare the two transparent packages, pick a preferred date and 3-hour slot, and send a pre-filled booking enquiry directly on WhatsApp.

---

## Quick start (requires Node.js 18+)

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Type-check and build production bundle into /dist
npm run preview   # Preview the built site locally
npm run lint      # Check ESLint rules
```

### Deploy

- **Netlify:** Connect the repo. `netlify.toml` already configures the build command (`npm run build`), publish directory (`dist`), and SPA fallback redirect.
- **Vercel:** Connect the repo with Vite preset (`dist` output). Add a `vercel.json` rewrite of `/(.*)` to `/index.html` if needed.

---

## Where to edit business facts (single source of truth)

Every business detail lives in `src/data/` — never hard-coded inside components:

| File | What to edit |
|---|---|
| `src/data/studio.ts` | Studio name spelling, phone/WhatsApp, address, PIN code, opening hours, Google rating, facilities, accessibility |
| `src/data/packages.ts` | Indoor Studio (₹4,999*) and Outdoor Shoot (₹6,500*) prices, highlights, comparison table rows |
| `src/data/slots.ts` | Morning / Afternoon / Evening 3-hour slots, photography types, child age options |
| `src/data/services.ts` | The 6 alternating service sections |
| `src/data/testimonials.ts` | Supplied Google review highlight themes (no fabricated names or quotes) |
| `src/data/faqs.ts` | Confirmed FAQs + items marked `confirmed: false` awaiting studio confirmation |
| `src/data/portfolio.ts` | Gallery manifest, shoot-type filters, theme tags, consent flags |

---

## Replacing placeholder photos with real studio exports

1. Obtain original high-resolution exports from the studio camera/phone folder (do **not** use compressed Instagram screenshots or hotlinked Instagram URLs).
2. Crop or retouch out any children's names (chalkboards, collage titles).
3. Confirm written **parental consent** for each photo.
4. Export 3 WebP sizes per photo into `public/images/portfolio/`:
   - `{type}-{theme}-{nn}-400.webp`
   - `{type}-{theme}-{nn}-800.webp`
   - `{type}-{theme}-{nn}-1600.webp`
5. In `src/data/portfolio.ts`, set `hasRealImage: true` and `consent: true` (items with `consent: false` never render). Adjust `focus` (e.g., `"50% 30%"`) so faces are never cropped.

---

## Replacing the logo

`src/assets/logo-badge.jpg` is the supplied low-resolution screenshot. When the studio provides a transparent PNG (`>= 1200px`) or SVG, replace `src/assets/logo-badge.jpg` (or update the two imports in `Footer.tsx`, `About.tsx`, and `PortfolioTile.tsx`).

---

## Plugging in a backend API later

All WhatsApp URL construction is isolated in **`src/services/whatsapp.ts`**.
Right now, `submitBooking(draft)` builds the encoded `https://wa.me/918688864443?text=...` URL. Later, replace its body to `POST` to your API and keep the WhatsApp URL as a fallback.

---

## SEO & prerendering note

This build ships per-page `<title>`, `<meta name="description">`, canonical URLs, Open Graph tags, `LocalBusiness` (`Photographer`) JSON-LD in `src/lib/seo.ts`, `public/robots.txt`, and `public/sitemap.xml`.

Because plain Vite SPAs render client-side, for maximum Google crawlability in Hyderabad local search, either:
- Add a post-build prerender step (e.g., `vite-react-ssg` or Playwright prerender script) for `/`, `/portfolio`, `/services`, `/packages`, `/about`, `/book`, and `/contact`, **or**
- Migrate the `src/pages/` routes to Next.js static export (`output: 'export'`) or Astro later.

Also update `STUDIO.siteUrl` in `src/data/studio.ts` and the URLs in `public/sitemap.xml` and `public/robots.txt` to your real domain before launch.

---

## Open questions to confirm with the studio (TODOs)

1. Official PIN code: `500085` or `500072`?
2. Is the 1-hour gap between Afternoon (ends 4 PM) and Evening (starts 5 PM) intentional? Are shoots offered from 8 PM to 10 PM?
3. Exact session duration, number of outfit changes, and turnaround time for edited photos, frame, and reel.
4. Can parents and siblings join the shoot? Any add-on fees for extra children or themes?
5. Written parental consent for each photo published on the site.
6. High-resolution transparent PNG or SVG logo.
7. Owner/photographer name and short story (for `About.tsx`).
8. Preferred spelling: **Dreamland Kids Studio** (logo), **Dream land kids Studio** (Instagram), or **Dream Land Kids Studio**.
9. From Instagram promo poster (Section 17.5): confirm **Private Room**, exact distance from **KPHB Metro Station**, whether **Makeup** is offered as a service, and permission to embed **Pre-Birthday Cinematic Teaser / Cake Smash Reels**.
