# Bite Motion

A responsive, scroll-driven food campaign landing page built around the idea **“When food meets motion.”** Features custom generated food imagery, layered motion, reveal-on-scroll content, interactive menu cards, and mobile navigation.

## Run locally

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```

Then open http://localhost:8000. The page is plain HTML, CSS, and JavaScript; no build step is needed. Google Fonts are loaded from the web when available, with system sans-serif fallbacks.

## Project files

- `index.html` — page structure and content
- `styles.css` — responsive visual system and animations
- `script.js` — scroll motion, reveal effects, menu toggle, and add-to-bag feedback
- `public/images/` — generated campaign food imagery
