# Isaiah Solomon — Personal Site

Personal website for **Isaiah "Sai" Solomon** — finance student, two-time founder, and stablecoin &
fintech researcher (SDR @ Jeeves). A single-page, editorial "Midas" (navy + gold) site.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS 3](https://tailwindcss.com/)
- Fonts: Instrument Serif (display) · Inter (body) · JetBrains Mono (labels) via `next/font`
- Motion: pure CSS + a small IntersectionObserver hook (masked hero reveal, scroll fade-ups). No
  animation libraries. Fully respects `prefers-reduced-motion`.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure

- `app/` — layout, page composition, global styles, favicon
- `components/` — section components (Hero, Stats, About, Focus, Experience, Research, Education, Contact, …)
- `lib/content.ts` — single source of truth for all site copy and data
- `public/isaiah.jpg` — portrait
- `Design.md` — brand spec / design system the site is built from

## Deploy

Deployed on [Vercel](https://vercel.com/). Pushes to `main` deploy automatically.
