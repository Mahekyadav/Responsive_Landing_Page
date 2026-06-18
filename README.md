# Lumina — Responsive Landing Page

A modern, fully responsive landing page built with **pure HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no libraries, no CDN imports.

## Live Preview

Open `index.html` directly in any modern browser — no build step or server required.

## Features

### Navigation
- **Fixed navbar** visible across all sections
- **Glassmorphism effect** — background transitions from transparent to blurred dark on scroll
- **Animated underline** on nav link hover (slides in from left)
- **Active section highlighting** — nav link updates automatically as you scroll
- **Smooth scroll** to sections on link click

### Sections
| Section | Content |
|---|---|
| **Hero** | Headline, subheading, two CTA buttons, animated gradient orbs |
| **About** | Team story, stats (150+ projects, 50+ clients, 7 years), feature cards |
| **Services** | 6-card grid — UI/UX, Web Dev, Mobile, Brand, Analytics, Security |
| **Contact** | Contact info + form with submit feedback |

### Mobile & Responsive
- **Hamburger menu** — CSS + JS slide-in panel, closes on outside click / Escape key
- Breakpoints: **Desktop** (3-col) → **Tablet ≤ 1024px** (2-col) → **Mobile ≤ 768px** (1-col)

### Polish
- **Scroll-to-top button** — appears after 300 px, smooth animated in/out
- **CSS custom properties** — full color scheme via `:root` variables, easy to retheme
- **IntersectionObserver** entrance animations — staggered fade-up on every section
- Animated background orbs in the Hero section

## Project Structure

```
├── index.html   # Markup — 4 sections + navbar + footer
├── style.css    # All styles (variables, layout, animations, responsive)
└── script.js    # Hamburger, scroll effects, active nav, reveal animations
```

## Tech Stack

- HTML5 (semantic elements, ARIA attributes)
- CSS3 (custom properties, Grid, Flexbox, `@keyframes`, `backdrop-filter`)
- Vanilla JavaScript ES2020+ (`IntersectionObserver`, `classList`, passive event listeners)

## Color Scheme

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#0a0a0f` | Page background |
| `--bg-secondary` | `#111118` | Alternate section background |
| `--accent-primary` | `#7c3aed` | Purple — buttons, active states |
| `--accent-secondary` | `#06b6d4` | Cyan — badges, tags, gradient end |
| `--text-primary` | `#f1f5f9` | Headings, body copy |
| `--text-secondary` | `#94a3b8` | Subtext, descriptions |

To retheme, change only the values inside `:root { }` in `style.css`.

## Getting Started

```bash
# Clone the repo
git clone https://github.com/Mahekyadav/Responsive_Landing_Page.git

# Open in browser
cd Responsive_Landing_Page
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

## Browser Support

Chrome 90+, Firefox 88+, Edge 90+, Safari 14+  
(uses `backdrop-filter`, `IntersectionObserver`, and CSS custom properties)

---

Built with pure HTML · CSS · JS — no dependencies.
