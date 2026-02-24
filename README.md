# ✦ Quantum Horizon

> A cinematic, 4K-resolution, Awwwards-level website featuring immersive WebGL animations, GPU-accelerated motion design, and ultra-premium interaction design.

**🚀 [Live Demo](https://quantum-horizon-hrczb7kqi-deep24s-projects-3dbea643.vercel.app)**


![Quantum Horizon](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite)
![Three.js](https://img.shields.io/badge/Three.js-r160-000000?style=flat&logo=three.js)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=flat&logo=tailwindcss)

---

## ✨ Features

### WebGL & 3D
- **Fullscreen WebGL Universe** — Particle galaxies, volumetric lighting, animated mesh gradients
- **Custom GLSL Shaders** — fBm noise, wave displacement, additive blending
- **3D Object Rotation** — Torus knot + Icosahedron synced to scroll via React Three Fiber
- **Mouse-Reactive Lighting** — Dynamic point lights follow cursor position
- **Depth-Based Parallax** — Multi-layer depth composition

### Animation & Motion
- **Framer Motion** — Page transitions, spring physics modals, staggered reveals
- **GSAP ScrollTrigger** — Pinned scenes, horizontal scroll, scrub-based animation
- **Lenis Smooth Scrolling** — Butter-smooth scrolling with exponential easing
- **Split Text Reveals** — Character-by-character animation with 3D rotation
- **Blur-to-Sharp Intro** — Cinematic loading transition
- **Animated SVG Path Drawing** — Scroll-triggered stroke animation

### UI Components
- **Custom Animated Cursor** — Spring physics, state-driven sizing, trailing ring
- **Magnetic CTA Buttons** — Mouse-following displacement with ripple click effects
- **Glassmorphism Cards** — 3D tilt hover physics with dynamic glow spot
- **Animated Counters** — easeOutQuart counting with viewport detection
- **Neon Glow Borders** — Animated gradient borders with CSS masking
- **Command Palette** — ⌘K overlay with fuzzy search and keyboard navigation
- **Theme Toggle** — Animated dark/light switching with spring physics
- **Scroll Progress Bar** — Gradient neon indicator at viewport top
- **Spring Physics Modal** — Animated overlay with backdrop blur
- **Skeleton Loading** — Shimmer animation fallbacks

### Performance
- **Code Splitting** — Lazy-loaded sections with React Suspense
- **Optimized Three.js** — DPR capping, additive blending, buffer attributes
- **GSAP Cleanup** — Proper ScrollTrigger disposal on unmount
- **60fps Target** — Performance-optimized render loops
- **Mobile Responsive** — Graceful animation degradation on touch devices
- **Reduced Motion** — Respects `prefers-reduced-motion` media query

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/DEEP248/Quantum.git quantum-horizon
cd quantum-horizon

# Install dependencies
npm install

# Start development server
npm run dev
```

The dev server runs at **http://localhost:5173**

### Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Project Architecture

```
src/
├── App.jsx                         # Main app orchestrator
├── main.jsx                        # React 18 entry point
├── index.css                       # Global styles + Tailwind layers
│
├── store/
│   └── useStore.js                 # Zustand global state
│
├── hooks/
│   ├── useLenis.js                 # Smooth scroll integration
│   └── useMousePosition.js         # Mouse tracking (pixel + normalized)
│
├── utils/
│   └── animations.js               # GSAP/ScrollTrigger utilities
│
├── components/
│   ├── canvas/
│   │   ├── Scene.jsx               # Three.js canvas orchestrator
│   │   ├── Particles.jsx           # Galaxy particle system (GLSL)
│   │   ├── MeshGradient.jsx        # Animated gradient plane (GLSL)
│   │   └── FloatingObject.jsx      # 3D objects with scroll sync
│   │
│   ├── ui/
│   │   ├── CustomCursor.jsx        # Animated cursor with states
│   │   ├── MagneticButton.jsx      # Magnetic CTA with ripple
│   │   ├── GlassCard.jsx           # 3D tilt glassmorphism card
│   │   ├── SplitText.jsx           # Text splitting animation
│   │   ├── AnimatedCounter.jsx     # Number counting animation
│   │   ├── ScrollProgress.jsx      # Scroll progress indicator
│   │   ├── ThemeToggle.jsx         # Dark/light toggle
│   │   ├── CommandPalette.jsx      # ⌘K command overlay
│   │   ├── Modal.jsx               # Spring physics modal
│   │   ├── Skeleton.jsx            # Loading skeletons
│   │   └── SVGPathDraw.jsx         # Animated SVG paths
│   │
│   └── sections/
│       ├── Hero.jsx                # Fullscreen hero with WebGL
│       ├── About.jsx               # Pinned scroll about section
│       ├── Features.jsx            # Feature cards grid
│       ├── Showcase.jsx            # Horizontal scroll showcase
│       ├── Stats.jsx               # Animated counter stats
│       ├── Testimonials.jsx        # Testimonial cards
│       └── Footer.jsx              # Footer with CTA band
│
├── tailwind.config.js              # Custom theme configuration
├── postcss.config.js               # PostCSS + Tailwind
└── vite.config.js                  # Vite with code splitting
```

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `neon-violet` | `#b44aff` | Primary accent |
| `neon-blue` | `#00d4ff` | Secondary accent |
| `neon-pink` | `#ff2d95` | Tertiary accent |
| `neon-green` | `#00ff88` | Status indicators |
| `surface-dark` | `#06060e` | Background |

### Typography
- **Display:** Outfit (headings)
- **Body:** Inter (paragraphs)
- **Mono:** JetBrains Mono (labels, code)

### Interaction Patterns
- **Magnetic buttons** — Mouse-following displacement (strength: 0.4)
- **3D tilt cards** — ±8° rotation with spring physics
- **Custom cursor** — 4 states: default (20px), hover (60px), click (12px), text (80px)

---

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/DEEP248/Quantum)

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Vercel Configuration (auto-detected)
- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js Version:** 18.x

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘K` / `Ctrl+K` | Open command palette |
| `↑↓` | Navigate commands |
| `↵` | Execute command |
| `Esc` | Close overlay |

---

## 📋 Browser Support

- Chrome 90+ ✅
- Firefox 90+ ✅
- Safari 15+ ✅
- Edge 90+ ✅

WebGL 2.0 required for Three.js features.

---

## 📄 License

MIT © 2026 Quantum Horizon
