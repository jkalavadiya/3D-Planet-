# 3D Interactive Planet Animation

**Framework:** Vite + React
**Styling:** Tailwind CSS
**Goal:** Recreate the Figma design (3D Interactive Planet Animation) with pixel-accurate UI, smooth animations, responsive layout, and clean code.

---


---

## Project setup (quick)

```bash
# 1. clone the repo
git clone <your-repo-url>
cd <repo-folder>

# 2. install dependencies
npm install
# or
yarn

# 3. start dev server
npm run dev
# or
yarn dev
```

Open `http://localhost:5173` (Vite default) in your browser.

---

## Development

This project uses Vite + React + Tailwind. Tailwind is configured for JIT mode (default in newer versions)

### Recommended local workflow

1. Create feature branches for major changes: `feat/planet-animation`, `fix/responsive`, etc.
2. Keep components small and presentational (e.g. `Planet`, `PlanetControls`, `Navbar`, `SidePlanetList`).
3. Use Tailwind utility classes. Add a few design tokens (colors, spacing) in `tailwind.config.js` if needed.

---

## Scripts

```json
// package.json (scripts)
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint . --ext .ts,.tsx,.js,.jsx",
  "format": "prettier --write ."
}
```

---

## Tech / Libraries (suggested)

* `react` + `react-dom` (via Vite)
* `tailwindcss` + `postcss` + `autoprefixer`
* `framer-motion` (animations & transitions)
* Optional for 3D: `three`, `@react-three/fiber`, `@react-three/drei`
* Optional: `clsx` or `classnames` for conditional classes
* Dev: `eslint`, `prettier`

---

## Project structure (suggested)

```
src/
├─ assets/                # images, svgs, fonts
├─ components/            # shared small components (Button, Icon)
├─ features/              # feature folders (planet-dashboard)
│  ├─ planet/             # Planet components + hooks
│  └─ layout/             # Navbar, Sidebar
├─ pages/                 # If using simple router pages
├─ styles/                # global CSS & Tailwind entry
├─ App.jsx
├─ main.jsx
tailwind.config.js
postcss.config.js
vite.config.js
```

---

## Design & Implementation notes

* **Pixel accuracy:** Use the Figma layout as reference for spacing, type sizes and color palettes. If exact font weights or families are not available, pick close system fallbacks.
* **Typography:** Use `text-sm`, `text-base`, `text-lg` etc. in Tailwind. Add breakpoints in the design system for mobile (≤640px), tablet, desktop.
* **Colors:** Prefer adding custom colors to `tailwind.config.js` to keep consistency.
* **Icons:** Use SVG icons (Heroicons recommended) instead of raster images to keep sharpness.

---


## Assets

* Put all design assets under `src/assets/` and import them as modules.
* Optimize PNGs/JPEGs and use SVG for icons/ornaments.
* If using three.js textures, keep resolutions reasonable (512 or 1024) to avoid large bundle size.

---

## Responsive behavior

* Use Tailwind breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px).
* Collapse side panels on small screens and provide a toggle for planet details.
* Scale typography and spacing under `sm` to match Figma mobile frames.

---

