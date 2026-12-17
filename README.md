# Eano

Marketing site for Eano, a solar and storage company covering home backup, commercial rooftops, off grid mini grids and utility scale plants. Five pages: Home, Solutions, Products, Platform and Company. The copy is set in Finland (Helsinki, Tampere, Rovaniemi, Lapland).

Design, 3D renders and build by Onyebuchi Omoigberale.

## Stack

- Astro 5, static output
- GSAP and ScrollTrigger for the scroll scenes
- three.js for the drag to rotate product models (Eano Cell, Hub and Node)
- Client First class naming (`padding-global`, `container-large`, `heading-style-h2` and so on)
- Open Sans for headings, Poppins for body, both self hosted through Fontsource
- Lucide icons stored as raw SVG in `src/icons`
- Every image, loop and 3D model was rendered in Blender (Cycles) for this project. No stock photos.

## Run it

PowerShell, inside this folder:

```powershell
npm install
npm run dev
```

Open http://localhost:4321. `npm run build` writes the production site to `dist`.

## What happens on the home page

1. Hero: a 12 second flight over a solar field at dusk that plays to the last row of panels and restarts. Headline and the "What do you need to power?" search sit together at the bottom (centred on phones).
2. Statements: the section pins while three lines play in turn, and each line brings in its own background render (panel close up, the Node on site, the Hub status ring).
3. Product index, segment slider, hardware cards with live 3D models, project carousel, commitments and the contact band.

## Switching the hero

`src/data/site.ts` holds `HERO_VERSION`. `'v1'` is the live hero. `'v2'` is a scroll story hero (chrome EANO letters flight, wordmark reveal, amber stamp) kept in `src/components/HeroStory.astro`. Change the value and rebuild.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/styles/global.css` | Colour tokens (cream, navy, amber), type scale, Client First utilities, buttons, motion easing |
| `src/data/content.ts` | Product, segment, project and commitment copy |
| `src/data/site.ts` | Hero version switch |
| `src/components` | One file per section |
| `src/scripts/motion.ts` | Video loops, pinned statements, pill expand, reveals |
| `src/scripts/model3d.ts` | three.js loader for the product models: lazy mount, drag and arrow key rotation |
| `public/media` | Stills (jpg), loops (mp4 with jpg posters) |
| `public/media/models` | GLB models for Cell, Hub and Node |
| `public/media/seq` | Frame sequences for the v2 hero letters flight (desktop and mobile sizes) |

## Accessibility and performance

- Hover effects only run on devices with a fine pointer. Buttons give press feedback on touch.
- `prefers-reduced-motion` turns off pinning, wipes and autoplay loops.
- Tap targets are at least 44px. Checked at 320, 390, 768, 1024 and 1440px wide with no sideways scroll.
- Videos and 3D models load only when they come into view.

## Content note

Specs, project figures, the company story, address and phone number are placeholder content until Eano supplies real details.
