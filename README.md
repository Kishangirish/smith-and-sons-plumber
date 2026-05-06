# Smith & Sons — Coventry Plumber

Two-page Astro marketing site for a fictional Coventry plumbing firm. Mobile-first, vanilla CSS, deploy-ready for Cloudflare Pages.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # preview the production build
```

Requires Node 20+ (see `.nvmrc`).

## Project structure

```
src/
├─ layouts/BaseLayout.astro
├─ components/
│  ├─ Header.astro      Footer.astro
│  ├─ Hero.astro        ServiceCard.astro
│  └─ ContactForm.astro MapEmbed.astro
├─ pages/
│  ├─ index.astro       Home
│  └─ contact.astro     Contact
└─ styles/global.css    Tokens, reset, utilities
public/
├─ favicon.svg
└─ robots.txt
```

## Deploying to Cloudflare Pages

### Option A — Connect a Git repo (recommended)

1. Push this project to GitHub / GitLab.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick the repo, then set:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION = 20`
4. Save and deploy. Future pushes auto-deploy.

### Option B — Direct upload via Wrangler

```bash
npm install -g wrangler         # one-time
npm run build
wrangler pages deploy dist      # follow the prompts
```

## Contact form

The form is **demo-only**: it validates client-side and shows a success panel; no email is sent. To wire it to a real backend:

- **Quickest:** sign up at [web3forms.com](https://web3forms.com), grab an access key, and replace the submit handler in [`src/components/ContactForm.astro`](src/components/ContactForm.astro) with a `fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })`.
- **More control:** add a Cloudflare Pages Function at `functions/api/contact.ts` that validates the payload and forwards via Resend, Postmark, etc. The static build coexists fine with `/functions/`.

A honeypot field is already in place for basic spam resistance.

## Customising

- Phone number, email, address, opening hours: search for `024 7612 3456` and `Far Gosford` and update in `Header.astro`, `Footer.astro`, `contact.astro`.
- Colours: edit the CSS custom properties at the top of `src/styles/global.css`.
- Map location: pass a different `query` prop to `<MapEmbed query="..." />` in `contact.astro`.
- Site URL: update `site` in `astro.config.mjs` once you have a real domain.

## Notes

This is a fictional company. Phone, email and address are placeholders. Gas Safe number is a placeholder.
