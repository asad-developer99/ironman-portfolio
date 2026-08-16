# Mark LXXXV — Stark Industries Portfolio

> Arc reactor online. J.A.R.V.I.S. standing by.

A cinematic, Iron Man–themed scroll experience built with vanilla HTML, CSS, and JavaScript. The page renders a canvas-driven frame sequence (169 frames) tied to scroll position, layered with HUD-style telemetry, dialogue cards, and a "systems nominal" stats panel — evoking the feel of a Stark Industries interface.

**Live demo:** [ironman-portfolio-theta.vercel.app](https://ironman-portfolio-theta.vercel.app)

---

## Overview

This is a fan-made, single-page portfolio/landing experience inspired by the Iron Man films. Scrolling drives two canvas-based image sequences (`frames/` and `frames2/`) frame-by-frame to simulate suit-up and cinematic playback effects, synced with fading text, HUD corner brackets, a progress bar, and Tony Stark dialogue cards pulled from the MCU.

## Features

- **Scroll-scrubbed canvas animation** — two independent frame sequences rendered to `<canvas>`, driven by scroll progress rather than autoplay
- **Smooth scrolling** via [Lenis](https://github.com/darkroomengineering/lenis)
- **HUD-style overlays** — corner brackets, telemetry readouts, arc reactor power display, live sequence counter
- **Dialogue cards** — MCU quotes with speaker/film captions, separate desktop and mobile layouts
- **Systems panel** — animated stat rows (suit integrity, arc output, flight ceiling, response time)
- **Responsive corner badge** — auto-hides on scroll, reappears on idle, respects `prefers-reduced-motion`
- **Loading overlays** with per-section progress fill
- Zero build tooling — plain HTML/CSS/JS, deployable as a static site

## Tech Stack

| Layer | Technology |
|---|---|
| Markup / Structure | HTML5 |
| Styling | CSS3 (`style.css`) |
| Interactivity | Vanilla JavaScript (`main.js`) |
| Smooth scroll | [Lenis](https://unpkg.com/lenis) (CDN) |
| Fonts | Geist & Geist Mono (Google Fonts) |
| Hosting | [Vercel](https://vercel.com) |

## Project Structure

```
ironman-portfolio/
├── frames/       # Image sequence for the hero canvas animation
├── frames2/       # Image sequence for the cinematic reveal canvas animation
├── index.html     # Markup, inline critical CSS, and section content
├── style.css      # Global styles
├── main.js        # Canvas frame rendering, scroll-linked animation logic
├── LICENSE        # MIT License
└── README.md
```

## Getting Started

No build step is required — this is a static site.

```bash
# Clone the repository
git clone https://github.com/asad-developer99/ironman-portfolio.git
cd ironman-portfolio

# Serve locally (any static server works)
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000` (or the port your server prints) in a browser.

## Deployment

The project is deployed on Vercel as a static site with zero configuration — pushing to `main` is enough, since there's no build step.

## Disclaimer

This is a **non-commercial fan project**. Iron Man, Tony Stark, Stark Industries, and all related characters, quotes, and imagery are the property of Marvel Studios / Disney. This project is a personal design/animation exercise and is not affiliated with or endorsed by Marvel.

## License

Released under the [MIT License](LICENSE).

---

Built by [Asad Mujtaba](https://github.com/asad-developer99)
