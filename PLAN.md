# Devs Accessories — Single-Product Website Plan

## Goal
A fast, mobile-first landing page for the Dual-Color Clip-On Laptop Stand.
No cart, no payment gateway — every "Buy" action opens a WhatsApp chat with a
prefilled order message. Domain: devsaccessories.com (confirmed available as of
2026-07-29, ~$10–12/yr).

## 1. Site type & tech stack
- **Static single-page site** — no backend, no database. Cheapest, fastest,
  nothing to maintain or secure.
- **Stack:** Astro (or plain HTML) + Tailwind CSS. Static output only.
- Repo structure:
  ```
  devsaccessories-site/
  ├── src/
  │   ├── pages/index.astro          # single landing page
  │   ├── components/                # Hero, Features, Gallery, FAQ, WhatsAppCTA...
  │   └── config.ts                  # WhatsApp number, price, constants (no hardcoding in components)
  ├── public/
  │   ├── images/  (webp, compressed)
  │   └── videos/  (mp4, trimmed + compressed)
  └── ...
  ```

## 2. Page sections (top to bottom)
1. **Hero** — product name, one-line value prop ("The 12-inch perfect angle,
   anywhere"), hero image (silver render on laptop), primary CTA:
   **"Order on WhatsApp"**.
2. **Problem/benefit strip** — neck strain, overheating, bad typing angle.
3. **Features grid** — from the existing banner: ergonomic clip-on design,
   12in/30.48cm viewing angle, reduces neck strain, prevents overheating,
   adjustable high/low gear positions, compact & tool-free installation.
4. **Color picker** — Silver / Black cards; selecting a color changes the
   prefilled WhatsApp message.
5. **How it works** — short install video (trimmed from IMG_0603/0607 footage,
   15–30s loop, muted autoplay) + 3-step install graphic.
6. **Gallery** — real photos (IMG_0605, WhatsApp shots) + supplier renders.
7. **Portability clip** — laptop_stand.mp4 segment (fits in sleeve).
8. **Price + offer block** — price, "sold as a pair", delivery note, second CTA.
9. **FAQ** — fits which laptops, adhesive/clip mechanism, weight limit,
   delivery areas, returns.
10. **Footer** — WhatsApp, Instagram/TikTok if any, email, copyright.
11. **Floating WhatsApp button** — sticky bottom-right on mobile, always visible.

## 3. WhatsApp integration (primary contact channel)
- **Use WhatsApp Business app** (free) on the business number:
  - Business profile: name, logo, catalog with the one product (both colors),
    quick replies for price/delivery, away message.
- **Deep links** on every CTA:
  `https://wa.me/<COUNTRYCODE+NUMBER>?text=<url-encoded prefilled message>`
  Example prefilled text:
  "Hi Devs Accessories! I'd like to order the Clip-On Laptop Stand — Color:
  Silver, Qty: 1. Please share price & delivery details."
- Color/quantity selected on the page is injected into the message client-side.
- All CTAs get `utm`-style tags in the message (e.g. "[via website]") so you
  know the lead source.
- Fallback: `mailto:` link + phone number in footer for non-WhatsApp users.

## 4. Asset preparation (from ~/Downloads/DevsAccessories)
- Convert HEIC/AVIF/PNG/JPEG → **WebP**, max ~1600px wide, target <200KB each.
- Trim videos to short loops (ffmpeg — needs `brew install ffmpeg`):
  - Install demo: best 15–30s from IMG_0603/IMG_0607, 720p, H.264, muted.
  - Portability: 8–10s from laptop_stand.mp4.
  - Poster frames extracted for each video.
- Keep total page weight under ~2–3MB for fast mobile load (buyers are on phones).

## 5. Domain & hosting
- **Register devsaccessories.com** at Cloudflare Registrar (at-cost, ~$10/yr)
  or Namecheap.
- **Host on Cloudflare Pages** (free tier: unlimited bandwidth, global CDN,
  auto-HTTPS). Alternatives: Netlify / Vercel free tiers — any works; Cloudflare
  chosen so DNS + registrar + hosting live in one dashboard.
- Flow: GitHub repo → Cloudflare Pages connected → every `git push` auto-deploys.
- DNS: apex `devsaccessories.com` + `www` → Pages; redirect www → apex.
- **Total running cost: ~$10–12/year (domain only).**

## 6. SEO / sharing / measurement
- Title/meta description, Open Graph + Twitter card (hero image) so WhatsApp
  shares show a rich preview.
- `Product` JSON-LD structured data (name, image, price, availability).
- Cloudflare Web Analytics (free, no cookies) + click tracking on WhatsApp CTAs.
- favicon + app icons from the Devs Accessories logo.

## 7. Execution order
1. Register domain (user action — needs payment card).
2. Confirm WhatsApp Business number + price point (user input).
3. Prep assets (convert/compress images, trim videos).
4. Build site (Astro + Tailwind, sections above, config-driven constants).
5. Local review (`/run` dev server, user checks on phone via LAN).
6. Create GitHub repo, push.
7. Connect Cloudflare Pages, deploy, attach custom domain, verify HTTPS.
8. Post-launch: set OG preview test, Lighthouse pass (target 90+ mobile),
   share wa.me catalog link on socials.

## Open inputs needed from user
- WhatsApp Business number (with country code) to use in wa.me links.
- Price (and currency) + delivery scope (city/country?).
- Logo file if one exists beyond the banner text.
- Preferred registrar/payment method for the domain.
