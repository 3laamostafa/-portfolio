# Alaa Mostafa Zedan — Portfolio v2

Dark cinematic identity in Sonora's spirit, with its own signature motion:
an architecture node-network canvas (nodes link like services, brighten and
connect around the cursor, request pulses travel the lines) in the hero and
contact. GSAP + ScrollTrigger side entrances, Lenis smooth scroll, film
grain, Fraunces + Inter. Alaa's personal geometric logo in nav, footer and
favicon.

## Run locally

```powershell
cd alaa-portfolio-v2
npm install
npm run dev
```

Then open http://localhost:5173/

## Structure (flat, simple)

- `src/App.tsx` — all sections + motion setup
- `src/data.ts` — all content (edit here; verified against the Full-Stack .NET CV)
- `src/components/NodeCanvas.tsx` — architecture node-network canvas (hero + contact)
- `src/index.css` — buttons, chips, cards, marquee, grain
- `public/` — portrait (unaltered), logo, CV PDF, project images

## Content rules applied

- No skill ratings/percentages; skills shown as chips. Docker listed only under
  "Also familiar with" (fundamentals).
- No UI/UX or "Performance & UX" claims.
- Smart University tags are backend only (no Bootstrap); Event Management has
  no JavaScript tag and no GitHub button (no public repo).
- Sonora and COFFEE included as live personal projects.
- React/TypeScript are build tools here, not listed as CV skills.
- Motion always runs; gentler under `prefers-reduced-motion`, never frozen.
- `overflow-x: clip` on html/body/#root so side entrances never pan on mobile.

Stack: Vite + React + TypeScript + Tailwind + GSAP + Lenis.
