# QEdit Pro — Official Landing Page

High-craft, SEO-prerendered landing page for **QEdit Pro** (`com.drkingbd.qeditpro`), built with **Vite 6 + React 19 + TypeScript + Tailwind CSS v4 + Radix UI + Lucide**.

## Highlights

- **Build-Time Static Prerendering (SSG)**: `npm run build` compiles the client bundle, builds the React SSR entry, and pre-renders complete semantic HTML for `/` and `/privacy/` directly into `dist/index.html` and `dist/privacy/index.html`—eliminating empty SPA shells for search crawlers and social bots.
- **Technical SEO & Structured Data**:
  - Route-specific `<title>`, `<meta description>`, canonical URLs, Open Graph, and Twitter Card (`summary_large_image`) with bespoke `1200×630` `public/og-image.png`.
  - JSON-LD `@graph` embedding `SoftwareApplication`, `FAQPage`, `WebSite`, and `Person` schemas.
  - `public/robots.txt`, `public/sitemap.xml`, and `public/site.webmanifest`.
- **Interactive QEdit Pro Experiences**:
  - Live **Android IDE Simulator** with 4 interactive tabs (`worker.ts`, `query.sql`, `deobf.js`, `.env`), live terminal output, and QEdit's real syntax theme tokens.
  - **Parametric Design Studio** reproducing QEdit's real 10 syntax themes, 4 bundled monospace fonts, corner-scale slider (`0.60×`–`1.35×`), density switcher, and JSON token export.
  - Accessible **Radix UI** Tabs, Accordion, Slider, and Privacy Policy Dialog + full Aurora Dark / Emerald Prism Light theme switch.
  - Verified signed APK download (`public/downloads/QEdit-Pro-v1.12.14-release.apk`) with SHA-256 verification.

## Commands

```bash
npm install
npm run dev        # Local Vite dev server
npm run typecheck  # TypeScript strict check
npm run build      # Client + SSR + Static SEO prerender into dist/
npm run preview    # Serve production dist/ locally on :4173
```
