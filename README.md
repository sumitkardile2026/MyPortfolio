# Sumit Kardile — Portfolio

React + Vite + Tailwind CSS + Framer Motion.

## Run it

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build in /dist
```

## Before you deploy

1. Put your resume at `public/resume.pdf`
2. Edit all text, projects and links in `src/data.js` (add GitHub / live URLs to projects as you have them)

## Deploy to Vercel

Push to GitHub → import the repo on vercel.com → Framework: Vite → Deploy.

## Animations used

- Preloader with curtain exit (AnimatePresence)
- Scroll progress bar (useScroll + useSpring)
- Cursor-following glow
- Navbar: hides on scroll down, active-section pill slides between links (layoutId)
- Hero: word-by-word masked reveal, rotating roles, parallax on scroll, magnetic buttons, animated code editor that types out your profile
- About: words light up as you scroll, animated number counters
- Skills: staggered cards, spring-in chips, 3D tilt + spotlight, infinite marquee
- Projects: 3D tilt cards with cursor spotlight
- Journey: timeline line that draws as you scroll
- Respects the visitor's "reduce motion" OS setting
