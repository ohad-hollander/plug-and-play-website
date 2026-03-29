# Plug & Play — Website Design Spec
**Version:** 1.0
**Date:** 2026-03-29
**Status:** Approved

---

## 1. Project Overview

A 6-page static website for the Israeli rock band **Plug & Play**. Built with HTML5 + Custom CSS Variables + Vanilla JS — no frameworks. Full Hebrew RTL layout. Hosted on Netlify.

**Goals:**
- Official digital presence for the band
- Venue/booker landing page with booking form
- Fan-facing music and gallery showcase
- Easy content management by 2 non-developer admins

---

## 2. Visual Design

### Design Direction: Dark Industrial + Cream

Heavy dark background with cream text and gold accent. Subtle vertical line texture on hero. Oswald Bold headings. No gradients, no border-radius > 8px.

### Color Palette

| CSS Variable | Value | Usage |
|---|---|---|
| `--color-primary` | `#1a1a1a` | Main background |
| `--color-secondary` | `#2a2a2a` | Section backgrounds |
| `--color-gray-mid` | `#888780` | Secondary text, borders |
| `--color-gray-light` | `#F4F0E6` | Text, cream elements |
| `--color-white` | `#F4F0E6` | Body text (cream, not pure white) |
| `--color-accent` | `#F5C518` | Gold — CTA, hover, dividers, highlights |
| `--color-accent-dark` | `#C9A000` | Hover on accent elements |
| `--color-footer` | `#111111` | Footer background |

### Typography

| Element | Font | Desktop | Mobile | Weight |
|---|---|---|---|---|
| Hero Title | Oswald | 96px | 48px | 700 |
| Page H1 | Oswald | 48px | 32px | 600 |
| Section H2 | Oswald | 36px | 24px | 600 |
| Card H3 | Arial | 20px | 18px | 600 |
| Body | Arial | 16px | 16px | 400 |
| Label tag | Oswald | 10px | 10px | 700 |
| Button | Oswald | 15px | 15px | 600 |

Google Fonts: `Oswald` (400, 500, 600, 700) — preconnect + display=swap.

### Hero Texture
Subtle repeating vertical lines: `repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(245,197,24,0.03) 60px, rgba(245,197,24,0.03) 61px)`

### Component States

| Component | Default | Hover | Focus | Active | Disabled |
|---|---|---|---|---|---|
| Primary button | bg:`#F4F0E6`, color:`#111` | bg:`#F5C518` | outline:2px `#F5C518` | scale(0.97) | opacity:0.4 |
| Secondary button | border:`#F5C518`, color:`#F5C518` | bg:`#F5C518`, color:`#111` | outline:2px `#F5C518` | scale(0.97) | opacity:0.4 |
| Nav link | `#F4F0E6` | `#F5C518` | underline | — | — |
| Text input | border:`#333` | border:`#F4F0E6` | border:`#F5C518` | — | bg:`#2a2a2a` |
| Input error | border:`#E24B4A` + message | — | — | — | — |
| Member card | shadow:none | translateY(-4px) | outline:2px `#F5C518` | — | — |

All transitions: `0.2s ease-in-out`

---

## 3. Site Structure — 6 Pages

### Page 1 — Home (`index.html`)
1. **Sticky nav** — transparent → `#1a1a1a` after 80px scroll, logo center-right, links center, CTA button left
2. **Hero section** — 100vh, `#1a1a1a` bg with texture, hero image with `brightness(0.55)` filter, PLUG & PLAY title, gold divider, subtitle in gold, 2 CTA buttons, animated scroll arrow
3. **Shows strip** — `#2a2a2a` bg, border-top cream, 2 upcoming shows (date + venue + city + tickets button), link to all shows
4. **Video preview** — 3-column grid, 16:9 YouTube embeds (lazy), link to music page
5. **Footer** — 3 columns: logo+description | nav | socials, `#111` bg, cream text

### Page 2 — About (`about.html`)
1. **Band story** — 2–3 paragraphs + photo, placeholder text `[INSERT BAND STORY HERE]`
2. **Member cards grid** — CSS Grid `repeat(auto-fill, minmax(200px, 1fr))`, circular photos 240×240, hover translateY(-4px)

**Members:**
| # | Name | Instrument |
|---|---|---|
| 1 | עופר בן יהודה | שירה |
| 2 | אייל שמחה | גיטרה |
| 3 | אוהד הולנדר | קלידים |
| 4 | נחמן לשם | בס |
| 5 | ליאור הדד | תופים |

### Page 3 — Music (`music.html`)
1. **Video grid** — 2 columns desktop / 1 mobile, 16:9 ratio, lazy loading, title + description below each
2. **Channel banner** — link to YouTube channel (placeholder `@plugandplayband`)

Placeholders: `VIDEO_ID_1`, `VIDEO_ID_2`, `VIDEO_ID_3`

### Page 4 — Gallery (`gallery.html` + `js/gallery.js`)
1. **Filter bar** — 4 buttons: הכל / הופעות / חזרות / אחר
   - Active: bg `#1a1a1a`, color `#F4F0E6`
   - Default: transparent, border `#F4F0E6`
   - Hover: bg `#2a2a2a`, transition 0.15s
2. **Masonry grid** — CSS columns: 3 desktop / 2 tablet / 1 mobile, hover overlay `rgba(0,0,0,0.5)` + magnify icon
3. **Lightbox** — GLightbox CDN, ESC to close, arrow navigation
4. **Data** — JS array in `gallery.js`, 12 placeholder images `photo-show-001..012.jpg`

### Page 5 — Shows (`shows.html` + `js/shows.js`)
1. **Upcoming shows** — rendered from JS array, date Oswald Bold 24px gold, venue + city + time
2. **Past shows accordion** — closed by default, opacity 0.6, no tickets button
3. **Tickets button** — only rendered if `ticketsUrl` is set in the data

### Page 6 — Contact (`contact.html`)
**Booking form fields:**

| Field | Type | Required | Validation |
|---|---|---|---|
| שם מלא | text | ✓ | min 2 chars |
| טלפון | tel | ✓ | Israeli number |
| אימייל | email | ✓ | standard regex |
| שם האירוע | text | ✓ | min 3 chars |
| תאריך מבוקש | date | ✓ | not in past |
| סוג האירוע | select | ✓ | בר/מועדון/חתונה/פרטי/אחר |
| גודל קהל | select | — | — |
| הודעה נוספת | textarea | — | — |

**Form states:** default → sending (disabled + spinner) → success (green `#EAF3DE`) → error (red `#FCEBEB`)
**Service:** Formspree.io — placeholder `action='https://formspree.io/f/FORM_ID_HERE'`

---

## 4. Technical Spec

### Stack
- HTML5 Semantic
- Custom CSS Variables (no frameworks)
- Vanilla ES6+
- Google Fonts: Oswald
- Font Awesome 6 (CDN)
- GLightbox 3.x (CDN)
- Formspree.io
- Netlify hosting

### File Structure
```
plug-and-play-website/
├── index.html
├── about.html
├── music.html
├── gallery.html
├── shows.html
├── contact.html
├── CLAUDE.md
├── css/
│   ├── style.css         ← CSS variables + base reset
│   ├── components.css    ← navbar, buttons, cards, forms
│   ├── pages.css         ← page-specific styles
│   └── responsive.css    ← mobile breakpoints
├── js/
│   ├── main.js           ← navbar scroll + shared utils
│   ├── gallery.js        ← image array + filter + lightbox init
│   └── shows.js          ← shows array + render functions
└── assets/
    ├── images/
    │   ├── hero-main.jpg
    │   ├── about-band.jpg
    │   ├── members/      ← photo-member-1..5.jpg
    │   └── gallery/      ← photo-show-001..012.jpg
    └── logo.svg
```

### CSS Variables (`style.css`)
```css
:root {
  --color-primary:     #1a1a1a;
  --color-secondary:   #2a2a2a;
  --color-gray-mid:    #888780;
  --color-gray-light:  #F4F0E6;
  --color-white:       #F4F0E6;
  --color-accent:      #F5C518;
  --color-accent-dark: #C9A000;
  --color-footer:      #111111;
  --font-heading: 'Oswald', sans-serif;
  --font-body:    'Arial', sans-serif;
  --spacing-xs:  8px;  --spacing-sm:  16px;
  --spacing-md:  24px; --spacing-lg:  48px;
  --spacing-xl:  96px; --spacing-xxl: 160px;
  --max-width:      1200px;
  --border-radius:  4px;
  --transition:     0.2s ease-in-out;
}
html { direction: rtl; }
body { font-family: var(--font-body); color: var(--color-white); background: var(--color-primary); }
```

### Responsive Breakpoints
| Name | min-width | Key changes |
|---|---|---|
| Mobile | 0 | Single column, hamburger menu |
| Mobile L | 480px | More padding |
| Tablet | 768px | 2-column grids, show nav links |
| Desktop | 992px | 3-column grids, full features |
| Wide | 1200px | max-width cap |

### Accessibility
- `lang="he"` + `dir="rtl"` on every page
- `alt` text on every `<img>`
- `aria-label` on icon-only buttons
- `focus-visible` outline: 2px solid `#F5C518`
- WCAG AA contrast on all text

### Performance
- Images: WebP, max 200KB gallery, max 500KB hero
- `loading="lazy"` on all non-above-fold images and iframes
- Google Fonts: preconnect + display=swap
- Target: Lighthouse Performance > 85

---

## 5. Content Management

### Adding a Show (`js/shows.js`)
```js
{
  date: '2026-04-15',           // YYYY-MM-DD
  dateDisplay: '15 אפריל 2026',
  venue: 'Barby Club',
  city: 'תל אביב',
  time: '21:00',
  ticketsUrl: '',               // empty = button hidden
}
```

### Adding a Gallery Photo (`js/gallery.js`)
Save image to `assets/images/gallery/` then add:
```js
{ src: "assets/images/gallery/photo-show-015.jpg", category: "shows", alt: "תיאור התמונה" }
```

### Replacing a YouTube Video (`music.html`)
Replace `VIDEO_ID_HERE` with the video ID from `youtube.com/watch?v=VIDEO_ID`

---

## 6. CLAUDE.md (to be created at project root)

```markdown
# Plug & Play Website — Claude Code Instructions

## Project
Hebrew RTL rock band website. Stack: HTML5 + Custom CSS Variables + Vanilla JS. No frameworks.

## Rules (ALWAYS FOLLOW)
- ALL HTML: lang="he", direction: rtl
- ALWAYS use CSS variables — never hardcode colors or spacing
- Mobile-first: write mobile CSS first, desktop with min-width
- ALWAYS include all component states: hover, focus, active, disabled
- Images: always include alt text (empty string for decorative)
- No jQuery. No CSS frameworks. No gradients. No border-radius > 8px.

## Design
- Background: #1a1a1a (not black)
- Accent: #F5C518 (gold — not red)
- Text: #F4F0E6 (cream — not pure white)
- Headings: Oswald font
- Hero texture: repeating vertical lines (see style.css)

## File Structure
- css/style.css — CSS variables only, no rules
- css/components.css — navbar, buttons, cards, forms
- css/pages.css — page-specific styles
- css/responsive.css — breakpoints (480, 768, 992, 1200px)
- js/gallery.js — image array + render + filter + lightbox
- js/shows.js — shows array + render function

## Placeholders
- Text: [INSERT CONTENT HERE]
- Image: src="assets/images/placeholder.jpg"
- YouTube: src="https://www.youtube.com/embed/VIDEO_ID_HERE"
- Form: action="https://formspree.io/f/FORM_ID_HERE"

## Build Order
1. css/style.css → css/components.css → css/responsive.css
2. index.html → about.html → music.html
3. gallery.html + js/gallery.js
4. shows.html + js/shows.js
5. contact.html → css/pages.css → js/main.js
```

---

## 7. Build Order

1. `css/style.css` — variables + base reset
2. `css/components.css` — navbar, buttons, cards, forms, footer
3. `css/responsive.css` — all 5 breakpoints
4. `index.html` — all 5 sections
5. `about.html`
6. `music.html`
7. `gallery.html` + `js/gallery.js`
8. `shows.html` + `js/shows.js`
9. `contact.html` + `css/pages.css` + `js/main.js`
10. `CLAUDE.md`
