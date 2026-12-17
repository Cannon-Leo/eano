# Eano website (Astro)

Built with Astro, Client-First class naming, GSAP scroll effects and Lucide icons (src/icons, from lucide.dev).

## Run it (PowerShell, inside this folder)

```powershell
npm install
npm run dev
```

Then open http://localhost:4321. Build for production with `npm run build` (output in `dist`).

## Where things live

- `src/styles/global.css`: colour tokens, type, Client-First utilities and buttons
- `src/data/content.ts`: all copy. Bracketed values are placeholders for facts Eano must supply.
- `src/components`: one file per section
- `src/scripts/motion.ts`: video loops, hero expand, statements, pill expand, index preview
- `public/media`: renders (jpg), motion loops and 360° turntables (mp4 with jpg posters)
