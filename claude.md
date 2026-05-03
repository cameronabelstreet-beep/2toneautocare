# CLAUDE.md — 2 Tone Autocare & Detailing

## Project overview
Premium mobile auto detailing website for 2 Tone Autocare & Detailing, serving the Greater Toronto Area. One-page HTML/CSS/JS site. Hosted on Vercel. All browser-ready files live in `/site/`. Images in `site/assets/images/`. Fonts in `site/assets/fonts/`.

## Stack
- Plain HTML / CSS / JS — no framework, no build step
- GSAP + ScrollTrigger for all scroll animations and parallax
- 21st.dev animation components in `/references/animations/` — each folder has a `.tsx` source and `source.txt` with implementation notes. Read `source.txt` before integrating any component.
- Fonts: Aileron (self-hosted, all weights) from `site/assets/fonts/aileron/` via @font-face. DM Sans (Google Fonts CDN) for body/UI copy.
- Vercel: Root Directory blank · Output Directory = `site`
- GitHub → Vercel auto-deploy on push to main

## FIRST STEP — scan assets before writing any code
Before planning or building any section, run:
```
ls site/assets/images/
```
Catalogue every image file found. Use real filenames in all `<img src="">` references. Only fall back to an external stock URL if a section has no suitable local image — and flag it with `<!-- STOCK: replace with client asset -->`.

## Brand tokens
```css
:root {
  --color-primary:      #0f1f3d;
  --color-secondary:    #1D3D8F;
  --color-accent:       #3D6EEE;
  --color-accent-hover: #2a4db5;
  --color-surface:      #f4f6fa;
  --color-surface-dark: #060e1f;
  --color-text:         #0f1f3d;
  --color-text-muted:   #5a6a85;
  --color-text-inv:     #ffffff;
  --color-text-inv-muted: rgba(255,255,255,0.55);
  --color-border-light: #e2e7f0;
  --color-border-dark:  rgba(255,255,255,0.10);
  --font-display: 'Aileron', sans-serif;
  --font-body:    'DM Sans', sans-serif;
}
```

## Typography
**Aileron** — self-hosted. Load all available weights via @font-face from `site/assets/fonts/aileron/`.
Use for: H1, H2, H3, wordmark, section titles, stat numbers.

**DM Sans** — Google Fonts CDN:
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
```
Use for: body copy, nav links, labels, form fields, captions, eyebrows, button text.

### Type scale
| Level | Font | Size | Weight |
|-------|------|------|--------|
| Hero H1 | Aileron | 64–72px | 700 |
| Section H2 | Aileron | 36–42px | 500 |
| Card H3 | Aileron | 20–24px | 500 |
| Eyebrow | DM Sans | 11px | 500, uppercase, ls 0.08em |
| Body | DM Sans | 15–16px | 400, lh 1.65 |
| UI small | DM Sans | 12–13px | 400 |
| Button | DM Sans | 13–14px | 500 |

## Animation components — `/references/animations/`
Always read `source.txt` in each folder before implementing.

| Folder | Section | Role |
|--------|---------|------|
| `parallax-hero/` | Hero | Full-bleed background parallax on scroll |
| `silver-hero-background/` | Hero | Ambient dark texture behind copy |
| `parallax-services/` | Services | Cards stagger vertically on scroll |
| `before-and-after-slider/` | Portfolio | Drag-reveal slider |
| `feature-carousel/` | Testimonials | Featured card + side stack |
| `text-appear-on-scroll/` | How It Works + global | Staggered fade-up on scroll |
| `glass-cta/` | CTA | Glassmorphism card wrapper |
| `NEW-CTA-form/` | CTA | Form component |
| `glass-button/` | Global | Primary CTA buttons |
| `testimonials-slider/` | Testimonials | Fallback slider |

## Site sections (order is fixed)
1. Nav
2. Hero
3. Services
4. How It Works
5. Portfolio / Before & After
6. Testimonials
7. About
8. CTA / Booking Form
9. Footer

## Critical constraints — never change
- All form inputs use `type="text"` with `inputmode` attributes (Chrome autofill fix). Do NOT revert to `type="email"` or `type="tel"`.
- Plain JS only — no React, Vue, or other frameworks.
- `/references/` folder is read-only.
- All deployed files must be inside `/site/`.
- Vercel output directory = `site`.

## Swap flags
- `<!-- SWAP: [filename] -->` — images awaiting client assets
- `<!-- SWAP: contact-phone/email/instagram -->` — contact details
- `<!-- SWAP: form-action -->` — form submission endpoint
- `<!-- STOCK: replace with client asset -->` — external stock fallback

## Contact placeholders
- Phone: (647) 555-0188
- Email: hello@2toneautocare.ca
- Instagram: @2toneautocare

## Deployment
```
git add .
git commit -m "message"
git push origin main
```