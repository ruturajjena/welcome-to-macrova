# macrova.in

The marketing site for Macrova. Next.js 14 (App Router), TypeScript, Framer Motion, Lenis and Tailwind utilities.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where things are

| To change | Edit |
| --- | --- |
| Any copy, link, meal, exercise, language or colour | `config/theme.ts` |
| Layout and styling | `app/globals.css` |
| A section | `components/<Section>.tsx`, ordered in `app/page.tsx` |
| Title, description, structured data | `theme.seo`, `app/layout.tsx` |
| Support and privacy pages | `public/support/index.html`, `public/privacy/index.html` |
| Facts for AI search | `public/llms.txt` |

`/downloads` sends phones to their own store. The QR code and links already in use depend on it.

## Images

Media lives in `public/assets/v3/`. Files under `/assets/` are cached for a year, so give a changed file a new name or folder.

- `screens/`: app screenshots, 900 px wide, without a status bar (the site draws it)
- `plates/`: food cut-outs with transparent backgrounds
- `moves/`: exercise demos from the app, on the same background colour as the section

The muscle model is derived from BodyParts3D (CC BY 4.0), so the credit in the footer must stay.

## Motion

Every section respects `prefers-reduced-motion`: pinned scenes become plain lists and videos wait for a tap.
