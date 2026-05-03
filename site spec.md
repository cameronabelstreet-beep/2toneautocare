# SITE_SPEC.md — 2 Tone Autocare & Detailing
## Section-by-section build specification

Read `CLAUDE.md` first. Scan `site/assets/images/` before writing any image references.

---

## PLAN MODE INSTRUCTIONS
When entering plan mode, for each section below produce:
1. **Layout description** — exact structure, columns, alignment, dimensions
2. **Images** — list every image slot, the local filename you'll use from `site/assets/images/`, and a fallback stock URL if none fits
3. **Animation** — which component from `/references/animations/` applies, how it behaves, what GSAP settings to use
4. **Parallax** — whether GSAP ScrollTrigger parallax applies, scrub value, direction
5. **Copy** — exact placeholder text for every text node
6. **Open questions** — anything that needs confirmation before coding

Do not write any code during plan mode. Output the plan as a structured document, section by section.

---

## Section 1 — Nav

**Layout:** Fixed. Full width. Height 60px. `z-index: 1000`.
**Background:** Transparent at page top. Transitions to `#0f1f3d` at 95% opacity + `backdrop-filter: blur(14px)` after 60px scroll. Transition: 0.3s ease.
**Left:** Wordmark "2 TONE AUTOCARE & DETAILING" — Aileron 600, 13px, white, ls 0.05em. Placeholder for logo SVG (`<!-- SWAP: logo.svg -->`).
**Centre:** Nav links — Services · How It Works · Our Work · About. DM Sans 400, 13px, rgba(255,255,255,0.7). Hover: white. Active: white.
**Right:** "Book a Detail" — glass-button component. Accent blue fill on dark bg. Smooth scroll to `#cta`.
**Mobile ≤768px:** Hamburger. Full-screen overlay, `#0f1f3d` bg, links stacked vertically.
**Animation:** None. JS scroll listener handles bg opacity transition.

---

## Section 2 — Hero (Drivehub-style)

**Reference:** https://drivehub-template.framer.website/
**Animation components:** `parallax-hero/` + `silver-hero-background/`

**Layout:** 100vh minimum. Full-bleed — the car image fills the ENTIRE viewport edge to edge, no split columns. The image IS the background. Nav sits transparently over the top. Copy sits in the bottom-left quadrant over the image.

**Background layers (bottom to top):**
1. Full-bleed car image — `object-fit: cover`, `object-position: center right`, fills 100% width and height. Use best available dark car image from `site/assets/images/`.
2. Dark gradient overlay — `linear-gradient(to right, rgba(8,14,28,0.85) 0%, rgba(8,14,28,0.5) 50%, rgba(8,14,28,0.15) 100%)`. Ensures copy is legible on left while car shows clearly on right.
3. Silver-hero-background component — subtle noise/texture layer at very low opacity over everything.

**Parallax:** `parallax-hero` component on the car image only. GSAP ScrollTrigger scrub: 1. Image moves at 0.4x scroll speed (translateY from 0 to -15% as user scrolls down). Creates depth effect identical to Drivehub.

**Copy block** — positioned `absolute`, bottom 15%, left 8%, max-width 560px:
- Utility line (top): "(647) 555-0188 · hello@2toneautocare.ca · Greater Toronto Area" — DM Sans 400, 12px, rgba(255,255,255,0.5), ls 0.04em. Same as Drivehub utility bar but placed above headline.
- H1: "Your vehicle, meticulously restored." — Aileron 700, 68px, white, line-height 1.05. Drivehub-scale large headline.
- Subhead: "Premium mobile detailing brought directly to your driveway. Serving the GTA." — DM Sans 400, 17px, rgba(255,255,255,0.6), line-height 1.6, margin-top 16px.
- Button row (margin-top 28px): Primary "Book a Detail" (glass-button, accent blue) + Ghost "View Our Work" (border rgba(255,255,255,0.3), transparent bg).

**Stats strip** — directly below hero (not inside it). Full width, bg `#1D3D8F`, height 52px, flex row, centred, gap 48px:
- "500+ Vehicles Detailed" · "5.0★ Google Rating" · "Mobile — We Come To You" · "Same-Day Booking Available"
- Label: DM Sans 400, 11px, rgba(255,255,255,0.55). Value: DM Sans 600, 11px, white.

**Image priority for hero:** Look for the darkest, most dramatic car photo in `site/assets/images/`. Ideal: black or dark car, studio/garage lighting, car facing slightly left. If none available, use: `https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1800` `<!-- STOCK -->`.

---

## Section 3 — Services

**Animation component:** `parallax-services/`
**Background:** White (`#ffffff`)
**Padding:** 100px 80px

**Header:**
- Eyebrow: "What we do" — DM Sans 500, 11px, uppercase, ls 0.1em, `#3D6EEE`
- H2: "Six things we do exceptionally well." — Aileron 500, 40px, `#0f1f3d`

**Grid:** `display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 48px`

**Each card:**
- Background: `#f4f6fa`
- Border: `0.5px solid #e2e7f0`
- Border-radius: 12px
- Padding: 28px
- Image: width 100%, height 180px, object-fit cover, border-radius 8px, margin-bottom 20px
- Number: DM Sans 500, 11px, `#3D6EEE`, ls 0.06em — "01" etc.
- Name: Aileron 500, 20px, `#0f1f3d`, margin-bottom 6px
- Description: DM Sans 400, 14px, `#5a6a85`, line-height 1.55

**Services + image assignments** (Claude Code assigns from scanned image list):
| # | Name | Description | Image slot |
|---|------|-------------|------------|
| 01 | Exterior Detail | Full wash, clay bar, iron decontamination & hand-applied wax. | Best exterior wash shot |
| 02 | Interior Detail | Deep vacuum, steam clean, leather conditioning & odour elimination. | Best interior shot |
| 03 | Paint Correction | Multi-stage machine polish removing swirls, scratches & water spots. | Paint/polish close-up |
| 04 | Ceramic Coating | Professional-grade nano-ceramic protection lasting 2–5 years. | Glossy paint detail |
| 05 | Full Detail Package | Complete interior + exterior + paint enhancement in one session. | Full car glamour shot |
| 06 | Maintenance Plan | Scheduled recurring visits to keep your vehicle show-ready year-round. | Detailer at work |

**Parallax:** `parallax-services`. Odd cards (1,3,5): `gsap.from(el, { y: 40 })` on scroll entry. Even cards (2,4,6): `gsap.from(el, { y: -40 })`. ScrollTrigger scrub: 1.5.

---

## Section 4 — How It Works

**Animation component:** `text-appear-on-scroll/`
**Background:** `#0f1f3d`
**Padding:** 100px 80px

**Header:**
- Eyebrow: "The process" — DM Sans 500, 11px, uppercase, `#3D6EEE`
- H2: "Three steps. Zero hassle." — Aileron 500, 40px, white

**Layout:** 3-column grid. `grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 56px`

**Each step:**
- Image: full column width, height 220px, object-fit cover, border-radius 10px, margin-bottom 28px
- Number: Aileron 700, 36px, `#3D6EEE`, margin-bottom 8px
- Title: Aileron 500, 22px, white
- Description: DM Sans 400, 14px, rgba(255,255,255,0.5), line-height 1.6

**Steps + image assignments:**
| # | Title | Description | Image |
|---|-------|-------------|-------|
| 01 | Book Online | Fill out the quick form with your vehicle type, service, and preferred date. Confirmed within 2 hours. | Phone/laptop booking shot |
| 02 | We Come To You | Our detailer arrives fully equipped at your home, office, or anywhere in the GTA. | Detailer arriving / equipment |
| 03 | Drive Away Impressed | Inspect your vehicle and drive away knowing every surface has been perfected. | Clean car result shot |

**Animation:** `text-appear-on-scroll`. Each step: `gsap.from(el, { opacity: 0, y: 30, duration: 0.7 })`. Stagger: 0.2s. ScrollTrigger start: "top 75%".

---

## Section 5 — Portfolio / Before & After

**Animation component:** `before-and-after-slider/`
**Background:** `#f4f6fa`
**Padding:** 100px 80px

**Header:**
- Eyebrow: "Real results" — DM Sans 500, 11px, uppercase, `#3D6EEE`
- H2: "The 2 Tone difference." — Aileron 500, 40px, `#0f1f3d`

**Grid:** 3 cards. `grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 48px`

**Each card:**
- Border-radius: 12px, overflow hidden
- Border: `0.5px solid #e2e7f0`
- Before/after slider: drag handle in centre, left = before, right = after
- Label strip below: DM Sans 400, 13px, `#5a6a85`, padding 10px 16px, bg white

**Cards:**
| Card | Label | Before image | After image |
|------|-------|-------------|-------------|
| 1 | Paint Correction | Scratched/swirled paint | Mirror-finish paint |
| 2 | Interior Detail | Dirty interior | Clean interior |
| 3 | Full Detail | Dirty full car | Clean glamour |

Claude Code: assign best matching images from `site/assets/images/`. Use before/after pairs where available. If no clear before/after pairs exist, use two different shots (dirty vs clean) per card.

---

## Section 6 — Testimonials

**Animation component:** `feature-carousel/`
**Background:** white (`#ffffff`)
**Padding:** 100px 80px

**Layout:** Match The Cleaning Foundation testimonials exactly — one large featured card left (~55% width), two smaller cards stacked right (~42% width). Clicking a smaller card promotes it to featured.

**Header:**
- Eyebrow: "Client reviews" — DM Sans 500, 11px, uppercase, `#3D6EEE`
- H2: "From vehicles across the GTA." — Aileron 500, 40px, `#0f1f3d`

**Card content:**
- Stars: ★★★★★ in `#3D6EEE`, font-size 14px
- Quote: DM Sans 400 italic, 15–16px, `#5a6a85`, line-height 1.7
- Avatar: 40px circle, object-fit cover (`<!-- SWAP: avatar-[n].jpg -->`)
- Name: DM Sans 500, 14px, `#0f1f3d`
- Location: DM Sans 400, 12px, `#5a6a85`

**Testimonials:**
1. Marcus T., North York — "Booked 2 Tone for my M4 before a car show. The paint correction was flawless — I had strangers asking who did the work."
2. Priya S., Mississauga — "They showed up on time, worked quietly in my driveway, and left my SUV looking better than the day I bought it."
3. Daniel R., Scarborough — "The ceramic coating is holding up beautifully 8 months later. Worth every penny for the protection alone."

---

## Section 7 — About

**Background:** `#0f1f3d`
**Padding:** 100px 80px
**Layout:** 50/50 split. Image left. Content right. Align items: centre.

**Left:** Image, full column width, height 500px, object-fit cover, border-radius 12px. Best "detailer at work" or professional automotive shot from assets. `<!-- SWAP: about.jpg -->`

**Right:**
- Eyebrow: "About us" — DM Sans 500, 11px, uppercase, `#3D6EEE`
- H2: "Precision is our standard." — Aileron 500, 38px, white, line-height 1.15
- Body: DM Sans 400, 15px, rgba(255,255,255,0.55), line-height 1.7, margin-top 20px
- Body copy: "2 Tone Autocare & Detailing was built on a simple belief: every vehicle deserves to be treated like a showpiece. Based in the Greater Toronto Area, we bring professional-grade detailing tools and techniques directly to your location — no drop-off, no waiting rooms, no shortcuts. We work with enthusiasts, daily drivers, and fleet owners who share one thing in common: they care about their vehicles."
- Stats (margin-top 32px): 3 stats, each with `border-left: 2px solid #3D6EEE`, padding-left 12px
  - 500+ / Vehicles detailed
  - 5.0★ / Google rating
  - GTA / Service area

**Animation:** `text-appear-on-scroll` on the right column. Fade up on scroll entry.

---

## Section 8 — CTA / Booking Form

**Animation components:** `glass-cta/` + `NEW-CTA-form/`
**Background:** `linear-gradient(135deg, #0a1628 0%, #0f1f3d 50%, #1D3D8F 100%)`
**Padding:** 100px 80px
**Layout:** Centred. Max-width 580px for form card.

**Header (centred):**
- H2: "Ready to book your detail?" — Aileron 500, 42px, white
- Subhead: "Fill out the form and we'll confirm within 2 hours." — DM Sans 400, 16px, rgba(255,255,255,0.5), margin-top 12px

**Glass form card (glass-cta wrapper):**
- Background: rgba(255,255,255,0.06)
- Border: 0.5px solid rgba(255,255,255,0.12)
- Border-radius: 16px
- Padding: 36px
- Backdrop-filter: blur(12px)
- Display: grid, grid-template-columns: 1fr 1fr, gap: 14px, margin-top: 36px

**Form fields — ALL type="text" with inputmode (DO NOT CHANGE):**
```html
<input type="text" placeholder="Full Name" autocomplete="off">
<input type="text" inputmode="tel" placeholder="Phone Number">
<input type="text" inputmode="email" placeholder="Email Address" style="grid-column:1/-1">
<input type="text" placeholder="Vehicle Make & Model">
<select name="service">
  <option>Exterior Detail</option>
  <option>Interior Detail</option>
  <option>Paint Correction</option>
  <option>Ceramic Coating</option>
  <option>Full Detail Package</option>
  <option>Maintenance Plan</option>
  <option>Not sure yet</option>
</select>
<input type="text" inputmode="none" placeholder="Preferred Date" style="grid-column:1/-1">
<textarea placeholder="Anything else we should know?" style="grid-column:1/-1; height:90px;"></textarea>
<button type="submit" style="grid-column:1/-1">Request My Booking →</button>
```

**Submit button:** bg `#3D6EEE`, white text, DM Sans 500 14px, height 50px, border-radius 8px, full width. Hover: `#2a4db5`.
**Form action:** `<!-- SWAP: form-action → Formspree/EmailJS in V1.2 -->`

---

## Section 9 — Footer

**Background:** `#060e1f`
**Padding:** 48px 80px 28px

**Top row:** 3-column grid.
- Col 1 (left): Wordmark "2 TONE AUTOCARE & DETAILING" — Aileron 600, 14px, white. Below: "Premium Mobile Detailing · Greater Toronto Area" — DM Sans 400, 12px, rgba(255,255,255,0.4)
- Col 2 (centre): Nav links stacked or in a row — Services · How It Works · Our Work · Book Now. DM Sans 400, 13px, rgba(255,255,255,0.5). Hover: white.
- Col 3 (right): Contact. DM Sans 400, 13px, rgba(255,255,255,0.5). Right-aligned.
  - (647) 555-0188 `<!-- SWAP: contact-phone -->`
  - hello@2toneautocare.ca `<!-- SWAP: contact-email -->`
  - @2toneautocare `<!-- SWAP: contact-instagram -->`

**Bottom bar:** `border-top: 0.5px solid rgba(255,255,255,0.08)`, margin-top 32px, padding-top 20px.
- Left: "© 2026 2 Tone Autocare & Detailing. All rights reserved."
- Right: "Built in Toronto." (optional)
- DM Sans 400, 12px, rgba(255,255,255,0.25)

---

## Mobile breakpoints

| Breakpoint | Changes |
|------------|---------|
| ≤ 1024px | Services grid: 2 columns |
| ≤ 768px | All grids → 1 column. Nav → hamburger. Hero copy: bottom padding reduced, font-size 48px |
| ≤ 480px | Hero H1: 36px. Section padding: 60px 20px. Stats bar: 2×2 grid |