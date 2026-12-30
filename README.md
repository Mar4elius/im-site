# imarchenko.com

Personal site for Igor Marchenko — a single-page, recruiter-friendly homepage built with [Astro](https://astro.build) and Tailwind CSS.

## Stack

- Astro 7 (static output, no runtime JavaScript)
- Tailwind CSS 4
- Self-hosted variable fonts: Newsreader (display) + Inter (body)
- Netlify for hosting

## Local development

Requires Node.js `>=22.23.4` (Node 24 recommended; see `.nvmrc`).

```bash
npm install
npm run dev      # start local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run check    # Astro + TypeScript diagnostics
```

## Editing content

All page copy and links live in **`src/data/site.ts`**:

- `profile` — name, role, company, location, email, availability, hero intro, résumé URL
- `socials` — LinkedIn and GitHub links
- `glanceItems` — the three-column strip under the hero
- `about` — heading, paragraphs, skill groups
- `experience` — heading, current role, summary, highlights, earlier-experience note
- `contact` — closing paragraph

### Placeholder content to replace before launch

The current build uses realistic placeholder copy so the layout can be reviewed. Look for `PLACEHOLDER` comments in `src/data/site.ts`.

- [ ] Review/confirm email, LinkedIn, GitHub, location
- [ ] Replace `availability`, `intro`, `seoDescription` if needed
- [ ] Replace `glanceItems` focus area
- [ ] Replace About heading and paragraphs with real copy
- [ ] Replace skills with the real list
- [ ] Replace Jobber role dates, summary, highlights, and earlier-experience note
- [ ] Replace Contact body; remove "open to new opportunities" language if you prefer to stay discreet
- [ ] Replace `src/assets/portrait.jpg` with a high-resolution square headshot (800×800 or larger recommended)
- [ ] Replace `public/resume.pdf` (currently a placeholder PDF)
- [ ] Replace `public/og-image.png` (1200×630) if final copy, portrait, availability, or email changes
- [ ] Update/remove the placeholder redirects in `netlify.toml` if old URLs are no longer needed

### Other assets

- `src/assets/portrait.jpg` — hero portrait. After replacing it, update the `widths`/`sizes` values in `src/components/Hero.astro` to generate additional image sizes.
- `public/resume.pdf` — résumé download. Any PDF placed here is linked from the header, hero, and Experience section.
- `public/og-image.png` — social sharing image (1200×630).
- `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png` — "IM" monogram icons.

## Project structure

```text
public/                 static assets, robots.txt, résumé, OG image, icons
src/
  assets/portrait.jpg   hero portrait (optimized by Astro)
  components/           Header, Hero, About, Experience, Contact, Footer, Icon
  data/site.ts          all editable site content
  layouts/BaseLayout.astro  HTML head, SEO/Open Graph, JSON-LD, shared layout
  pages/index.astro     single-page homepage
  pages/404.astro       not-found page
  styles/global.css     Tailwind import, design tokens, shared component styles
netlify.toml            Netlify build, headers, legacy-URL redirects
astro.config.mjs        site URL, sitemap, Tailwind integration
```

## Deployment

Hosted on **Netlify** with configuration in `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Node: `24`

Legacy Gatsby URLs redirect to the new sections:

- `/my-code/` → `/#experience`
- `/about-me/` → `/#about`

If the Netlify dashboard has different build settings, align them with `netlify.toml`. The static `dist/` output can also be deployed to Cloudflare Workers/Pages or any static host if hosting changes later.
