# CodingPoint — EdTech Platform Website

A modern, production-ready React + Vite website for **CodingPoint**, an EdTech platform offering IT training, certifications, and placement support.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **React** | 18.2 | UI library |
| **Vite** | 5.2 | Build tool & dev server |
| **ESLint** | 8.57 | Linting |
| **Google Fonts** | — | DM Sans + Space Grotesk |

---

## Project Structure

```
codingpoint/
├── public/
│   └── favicon.svg              # SVG favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Fixed navigation bar
│   │   ├── Hero.jsx             # Hero section with dashboard card
│   │   ├── Companies.jsx        # Hiring partner logos strip
│   │   ├── Stats.jsx            # Animated count-up statistics
│   │   ├── Courses.jsx          # Filterable courses grid
│   │   ├── Features.jsx         # Why CodingPoint — features & benefits
│   │   ├── Testimonials.jsx     # Student testimonial cards
│   │   ├── Placement.jsx        # Placement guarantee section
│   │   ├── Corporate.jsx        # Corporate training section
│   │   ├── CTA.jsx              # Final call-to-action section
│   │   └── Footer.jsx           # Site footer with links
│   ├── data/
│   │   └── siteData.js          # All static content / data constants
│   ├── hooks/
│   │   ├── useCountUp.js        # Animated number count-up hook
│   │   ├── useScrollY.js        # Scroll position tracker hook
│   │   └── useIntersectionObserver.js  # Viewport entry detector hook
│   ├── styles/
│   │   └── index.css            # Global styles, utility classes, responsive breakpoints
│   ├── App.jsx                  # Root component — composes all sections
│   └── main.jsx                 # React DOM entry point
├── index.html                   # HTML shell
├── vite.config.js               # Vite configuration
├── package.json                 # Dependencies & scripts
└── .gitignore
```

---

## Getting Started

### Prerequisites
- Node.js **18+**
- npm **9+** (or yarn / pnpm)

### Installation

```bash
# 1. Navigate into the project folder
cd codingpoint

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Dev server | `npm run dev` | Start Vite dev server with HMR |
| Build | `npm run build` | Production build to `dist/` |
| Preview | `npm run preview` | Preview production build locally |
| Lint | `npm run lint` | Run ESLint checks |

---

## Sections

| Section | Component | Description |
|---------|-----------|-------------|
| Navigation | `Navbar.jsx` | Fixed top nav, transparent → frosted glass on scroll |
| Hero | `Hero.jsx` | Headline, CTA buttons, animated dashboard mockup |
| Companies | `Companies.jsx` | Hiring partner logos strip |
| Stats | `Stats.jsx` | Animated count-up numbers on scroll-into-view |
| Courses | `Courses.jsx` | Filterable grid — All / Development / Data / Cloud / Design |
| Features | `Features.jsx` | Why CodingPoint — benefits list + feature card grid |
| Testimonials | `Testimonials.jsx` | 3-column graduate testimonial cards |
| Placement | `Placement.jsx` | Placement guarantee + salary statistics |
| Corporate | `Corporate.jsx` | Enterprise & corporate training plans |
| CTA | `CTA.jsx` | Final enrollment call-to-action |
| Footer | `Footer.jsx` | 4-column footer with links and social |

---

## Custom Hooks

| Hook | File | Purpose |
|------|------|---------|
| `useCountUp` | `hooks/useCountUp.js` | Animates a number from 0 → target over a duration |
| `useScrollY` | `hooks/useScrollY.js` | Tracks `window.scrollY` reactively |
| `useIntersectionObserver` | `hooks/useIntersectionObserver.js` | Fires once when an element enters the viewport |

---

## Design System

- **Primary accent:** `#00ff88` (electric green)
- **Background:** `#080c14` (deep dark)
- **Surface:** `#0f172a` / `#0a0f1a`
- **Border:** `#1e293b`
- **Display font:** Space Grotesk (500, 700, 800)
- **Body font:** DM Sans (300, 400, 500, 600)

---

## Customization

All content is centralized in `src/data/siteData.js` — edit courses, stats, testimonials, company names, and more from one place without touching component files.

---

## License

MIT — free to use, modify, and distribute.
