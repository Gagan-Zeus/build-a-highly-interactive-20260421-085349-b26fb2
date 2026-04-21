# Future Tech Product Landing Page

## Overview

A React + Vite + Tailwind CSS landing page for a futuristic AI product, built for a cinematic, animation-first experience with smooth scrolling and scroll-driven storytelling.

### Highlights
- Fullscreen hero with animated headline, glow layers, and reveal motion
- Scroll story sections with parallax movement and sticky transitions
- Interactive feature cards with hover tilt, glow, and motion accents
- Vertical timeline + showcase area with floating mockups and animated transitions
- High-impact CTA with gradient effects and responsive layout
- Local-only frontend project (no backend, no environment variables)

### Animation & Performance Notes
- Framer Motion powers section transitions, scroll reveals, and hover animations
- Smooth-scrolling behavior is initialized globally for fluid navigation
- Motion is tuned for responsiveness and reduced jank on mobile devices
- Styling uses reusable Tailwind utility patterns for consistent glassmorphism/neon visuals

## Setup

Install dependencies:

```bash
npm install
```

## Run

Start local development:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Testing

Run non-interactive CI-friendly validation commands:

```bash
npm run lint
npm run build
```