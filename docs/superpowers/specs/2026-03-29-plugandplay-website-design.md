# Plug & Play — Website Design Spec
**Version:** 1.2
**Date:** 2026-03-29
**Status:** Approved

---

## 1. Project Overview

A static website (6 pages + 404) for the Israeli rock band **Plug & Play**. Built with HTML5 + Custom CSS Variables + Vanilla JS — no frameworks. Full Hebrew RTL layout. Hosted on Netlify.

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
| `--color-cream` | `#F4F0E6` | All text and cream UI elements (replaces both --color-white and --color-gray-light) |
| `--color-accent` | `#F5C518` | Gold — CTA, hover, dividers, highlights |
| `--color-accent-dark` | `#C9A000` | Hover on accent elements |
| `--color-footer` | `#111111` | Footer background |
| `--color-error` | `#E24B4A` | Input error border, error message bg-tint |
| `--color-success-bg` | `#EAF3DE` | Form success message background |
| `--color-error-bg` | `#FCEBEB` | Form error message background |

> Note: Use `--color-cream` everywhere. Do not use `--color-white` or `--color-gray-light` — they are removed.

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

| Component | Default | Hover | Focus | Active | Disabled | Current/Active page |
|---|---|---|---|---|---|---|
| Primary button | bg:`#F4F0E6`, color:`#111` | bg:`#F5C518` | outline:2px `#F5C518` | scale(0.97) | opacity:0.4 | — |
| Secondary button | border:`#F5C518`, color:`#F5C518` | bg:`#F5C518`, color:`#111` | outline:2px `#F5C518` | scale(0.97) | opacity:0.4 | — |
| Nav link | `#F4F0E6` | `#F5C518` | underline | — | — | color:`#F5C518`, font-weight:700 |
| Text input | border:`#333` | border:`#F4F0E6` | border:`#F5C518` | — | bg:`#2a2a2a` | — |
| Input error | border:`#E24B4A` + error message below | — | — | — | — | — |
| Member card | shadow:none | translateY(-4px), shadow | outline:2px `#F5C518` | — | — | — |

All transitions: `0.2s ease-in-out`

### Scroll Arrow Animation (Hero)
```css
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}
.scroll-arrow { animation: bounce 1.2s ease-in-out infinite; }
```

### Nav Scroll Behavior
JS adds class `.scrolled` to `<nav>` when `window.scrollY > 80`. CSS:
```css
nav { background: transparent; transition: background-color 0.3s ease; }
nav.scrolled { background: #1a1a1a; }
```
Reverts to transparent when scroll returns to < 80px.

---

## 3. Site Structure — 6 Pages + 404

### Page 1 — Home (`index.html`)
1. **Sticky nav** — transparent → `#1a1a1a` after 80px scroll (see Nav Scroll Behavior above). Logo right, links center, CTA button left. Active page link: gold + bold. Mobile: hamburger → slide-in drawer 250ms.
2. **Hero section** — 100vh, `#1a1a1a` bg with texture overlay, `hero-main.webp` (fallback `.jpg`) with `brightness(0.55)` filter, bg-color fallback `#1a1a1a`. PLUG & PLAY title, gold divider bar, subtitle in gold, 2 CTA buttons, animated scroll arrow.
3. **Shows strip** — `#2a2a2a` bg, border-top `#F4F0E6`, 2 upcoming shows pulled from `shows.js` array (first 2 where `date >= today`). Each: date bold gold + venue + city + tickets button (only if `ticketsUrl` set). Link to `/shows.html`.
4. **Video preview** — 3-column grid, 16:9 YouTube embeds from `videos` array in `music.js` (first 3 entries), `loading="lazy"`, link to `/music.html`.
5. **Footer** — 3 columns: logo+description | nav links | social icons. `#111` bg, cream text. Social links: placeholder `href="#"` — **TODO before launch: replace with real social URLs**.

### Page 2 — About (`about.html`)
1. **Band story** — 2–3 paragraphs + `about-band.webp` (fallback `.jpg`). Placeholder: `[INSERT BAND STORY HERE]`
2. **Member cards grid** — CSS Grid `repeat(auto-fill, minmax(200px, 1fr))`, circular photos 240×240 (see member data below), hover translateY(-4px). Missing photo fallback: CSS placeholder circle with initial letter.

**Members data (hardcoded in `about.html`):**
```js
const members = [
  { name: 'עופר בן יהודה', role: 'שירה',   photo: 'assets/images/members/ofer-ben-yehuda.webp' },
  { name: 'אייל שמחה',     role: 'גיטרה',  photo: 'assets/images/members/eyal-simha.webp' },
  { name: 'אוהד הולנדר',   role: 'קלידים', photo: 'assets/images/members/ohad-hollander.webp' },
  { name: 'נחמן לשם',      role: 'בס',     photo: 'assets/images/members/nahman-leshem.webp' },
  { name: 'ליאור הדד',     role: 'תופים',  photo: 'assets/images/members/lior-hadad.webp' },
];
```
Each card shows: circular photo, name, role. No bio or social links in v1.

**Missing photo fallback:** Use `onerror` on the `<img>`: if photo fails to load, hide the `<img>` and show a CSS circle `<div>` with the member's first letter (Oswald font, `--color-accent` background, `--color-primary` text).

### Page 3 — Music (`music.html` + `js/music.js`)
1. **Video grid** — 2 columns desktop / 1 mobile, 16:9 ratio, lazy loading (iframe `loading="lazy"`), title + description below each. Videos rendered from `music.js` array.
2. **Channel banner** — a styled `<div>` containing band name + tagline + a `<a class="btn-primary">` button with text "[לערוץ המלא ←]", `href="https://youtube.com/@plugandplayband"`, `target="_blank"`, `rel="noopener"`. Placeholder URL until real channel is created.

**`js/music.js` data structure:**
```js
const videos = [
  { id: 'VIDEO_ID_HERE', title: 'שם הסרטון', description: 'תיאור קצר' },
  { id: 'VIDEO_ID_HERE', title: 'שם הסרטון', description: 'תיאור קצר' },
  { id: 'VIDEO_ID_HERE', title: 'שם הסרטון', description: 'תיאור קצר' },
];
```
Both `index.html` and `music.html` include `<script src="js/music.js">`. `index.html` uses `videos.slice(0, 3)` for the 3-video preview grid. `music.html` renders all entries.

### Page 4 — Gallery (`gallery.html` + `js/gallery.js`)
1. **Filter bar** — 4 buttons: `הכל` / `הופעות` / `חזרות` / `אחר`. Category values in data must exactly match these labels.
   - Active: bg `#1a1a1a`, color `#F4F0E6`, border `#F4F0E6`
   - Default: transparent, border `#F4F0E6`
   - Hover: bg `#2a2a2a`, transition 0.15s
2. **Masonry grid** — CSS `columns` property (cross-browser safe, no JS library): `columns: 3` desktop / `columns: 2` tablet / `columns: 1` mobile. `break-inside: avoid` on each item. Hover: overlay `rgba(0,0,0,0.5)` + Font Awesome magnify icon.
3. **Lightbox** — GLightbox 3.5.0 from CDN. Config:
   ```js
   const lightbox = GLightbox({ touchNavigation: true, loop: true, closeButton: true });
   ```
   Gallery `<a>` tags get `data-gallery="band-gallery"`. The `alt` text flows through as lightbox caption.
4. **Data** — `js/gallery.js` array. The JS array is the source of truth. The 12 placeholder filenames below are examples — the array must contain exactly the items you want to display:

**`js/gallery.js` data structure:**
```js
const galleryItems = [
  { src: 'assets/images/gallery/photo-show-001.webp', alt: 'הופעה — תיאור', category: 'הופעות' },
  { src: 'assets/images/gallery/photo-show-002.webp', alt: 'הופעה — תיאור', category: 'הופעות' },
  // ... 12 total, mix of הופעות / חזרות / אחר
];
```

### Page 5 — Shows (`shows.html` + `js/shows.js`)
**"Today" definition:** `const today = new Date().toISOString().split('T')[0]` — YYYY-MM-DD string comparison. Shows with `date === today` are considered upcoming.

1. **Upcoming shows** — all items where `date >= today`, sorted ascending. Date: Oswald Bold 24px gold. Venue, city, time in body font. If no upcoming shows: show message "אין הופעות קרובות כרגע".
2. **Past shows accordion** — all items where `date < today`, sorted descending. All items start closed. Clicking a header toggles it open/closed (can also close the open one by clicking again — each item is independent). Animation: `max-height 0.3s ease` (0 → auto via JS-set px value). opacity:0.6. No tickets button. If no past shows: hide the section entirely.
3. **Tickets button** — rendered only if `ticketsUrl !== ''`.

**`js/shows.js` data structure:**
```js
const shows = [
  {
    date: '2026-04-15',            // YYYY-MM-DD — used for past/future logic
    dateDisplay: '15 אפריל 2026', // shown in UI
    venue: 'Barby Club',
    city: 'תל אביב',
    time: '21:00',
    ticketsUrl: '',                // '' = button hidden; URL = button shown
  },
];
```

### Page 6 — Contact (`contact.html`)
**Booking form fields:**

| Field | Type | Required | Validation | Error message |
|---|---|---|---|---|
| שם מלא | text | ✓ | min 2 chars | נא להזין שם מלא |
| טלפון | tel | ✓ | `/^0(5[0-9]\|[2-9])\d{7}$/` | נא להזין מספר טלפון ישראלי תקין |
| אימייל | email | ✓ | standard email regex | נא להזין כתובת אימייל תקינה |
| שם האירוע | text | ✓ | min 3 chars | נא להזין שם אירוע (לפחות 3 תווים) |
| תאריך מבוקש | date | ✓ | >= today (set `input.min` dynamically via JS on page load) | נא לבחור תאריך עתידי |
| סוג האירוע | select | ✓ | one of options | נא לבחור סוג אירוע |
| גודל קהל | select | — | — | — |
| הודעה נוספת | textarea | — | — | — |

**Form state machine:**
```
default
  → (submit clicked, validation passes) → sending
      [button disabled + spinner, all fields disabled]
  → (Formspree 200) → success
      [form hidden, success message shown: "תודה! נחזור אליך בהקדם.", bg #EAF3DE]
  → (Formspree error / network fail) → error
      [form re-enabled, error banner: "שגיאה בשליחה. נסה שוב.", bg #FCEBEB]
      → (submit again) → sending (retry allowed)
```

**Service:** Formspree.io — `action="https://formspree.io/f/FORM_ID_HERE"` (replace at deploy time). Method: POST. `Accept: application/json` header for AJAX submission.

### Page 7 — 404 (`404.html`)
Minimal page: sticky nav + centered message "הדף לא נמצא" (Oswald H1) + body text + button back to home. Same footer. Netlify automatically serves `404.html` for unmatched routes.

---

## 4. Technical Spec

### Stack & CDN Dependencies
| Library | Version | CDN URL |
|---|---|---|
| Google Fonts: Oswald | latest | `https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap` |
| Font Awesome | 6.5.1 | `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css` |
| GLightbox | 3.5.0 | `https://cdnjs.cloudflare.com/ajax/libs/glightbox/3.5.0/js/glightbox.min.js` + `.../css/glightbox.min.css` |

### File Structure
```
plug-and-play-website/
├── index.html
├── about.html
├── music.html
├── gallery.html
├── shows.html
├── contact.html
├── 404.html
├── _redirects               ← Netlify: "/* /404.html 404"
├── CLAUDE.md                ← AI coding instructions (not part of deliverable)
├── css/
│   ├── style.css         ← CSS variables + base reset
│   ├── components.css    ← navbar, buttons, cards, forms, footer
│   ├── pages.css         ← page-specific styles
│   └── responsive.css    ← mobile breakpoints
├── js/
│   ├── main.js           ← navbar scroll behavior + shared utils
│   ├── music.js          ← videos array (used by index.html + music.html)
│   ├── gallery.js        ← galleryItems array + filter + lightbox init
│   └── shows.js          ← shows array + render functions (used by index.html + shows.html)
└── assets/
    ├── images/
    │   ├── hero-main.webp       (fallback: hero-main.jpg) — min 1920×1080, max 500KB
    │   ├── about-band.webp      (fallback: about-band.jpg)
    │   ├── members/
    │   │   ├── ofer-ben-yehuda.webp
    │   │   ├── eyal-simha.webp
    │   │   ├── ohad-hollander.webp
    │   │   ├── nahman-leshem.webp
    │   │   └── lior-hadad.webp
    │   └── gallery/             ← photo-show-001.webp .. photo-show-012.webp (max 200KB each)
    └── logo.svg
```

### CSS Variables (`style.css`)
```css
:root {
  --color-primary:     #1a1a1a;
  --color-secondary:   #2a2a2a;
  --color-gray-mid:    #888780;
  --color-cream:       #F4F0E6;
  --color-accent:      #F5C518;
  --color-accent-dark: #C9A000;
  --color-footer:      #111111;
  --color-error:       #E24B4A;
  --color-success-bg:  #EAF3DE;
  --color-error-bg:    #FCEBEB;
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
body { font-family: var(--font-body); color: var(--color-cream); background: var(--color-primary); }
```

### Responsive Breakpoints
| Name | min-width | Key changes |
|---|---|---|
| Mobile | 0 | Single column, hamburger menu, touch targets min 44px |
| Mobile L | 480px | More padding |
| Tablet | 768px | 2-column grids, show nav links |
| Desktop | 992px | 3-column grids, full features |
| Wide | 1200px | max-width cap, content centered |

### Accessibility
- `lang="he"` + `dir="rtl"` on every page
- `alt` text on every `<img>` (empty string `alt=""` for decorative)
- `aria-label` on icon-only buttons (hamburger, lightbox controls)
- `focus-visible` outline: 2px solid `#F5C518` on all interactive elements
- WCAG AA contrast on all text

### Performance
- Images: WebP primary, JPG fallback via `<picture>` or srcset
- Gallery: max 200KB per image; hero: max 500KB
- `loading="lazy"` on all non-above-fold `<img>` and `<iframe>`
- Google Fonts: `<link rel="preconnect">` + `display=swap`
- Target: Lighthouse Performance > 85

---

## 5. Content Management Guide

### Adding a Show (`js/shows.js`)
```js
{
  date: '2026-04-15',
  dateDisplay: '15 אפריל 2026',
  venue: 'Barby Club',
  city: 'תל אביב',
  time: '21:00',
  ticketsUrl: 'https://...',  // or '' to hide button
}
```
Past/upcoming is determined automatically by comparing `date` to today's date.

### Adding a Gallery Photo (`js/gallery.js`)
1. Save WebP to `assets/images/gallery/` (max 200KB), name: `photo-[category]-[NNN].webp`
2. Add to array: `{ src: 'assets/images/gallery/photo-show-015.webp', alt: 'תיאור', category: 'הופעות' }`
3. Category must be exactly: `הופעות`, `חזרות`, or `אחר`

### Adding/Replacing a YouTube Video (`js/music.js`)
1. Copy video ID from YouTube URL: `youtube.com/watch?v=VIDEO_ID`
2. Update the `id` field in the `videos` array

---

## 6. CLAUDE.md (create at project root)

```markdown
# Plug & Play Website — Claude Code Instructions

## Project
Hebrew RTL rock band website. Stack: HTML5 + Custom CSS Variables + Vanilla JS. No frameworks.

## Rules (ALWAYS FOLLOW)
- ALL HTML: lang="he", direction: rtl
- ALWAYS use CSS variables — never hardcode colors or spacing
- Mobile-first: write mobile CSS first, desktop with min-width
- ALWAYS include all component states: hover, focus, active, disabled, current
- Images: always include alt text (empty string for decorative)
- No jQuery. No CSS frameworks. No gradients. No border-radius > 8px.
- Use --color-cream everywhere — NOT --color-white or --color-gray-light

## Design
- Background: #1a1a1a (--color-primary)
- Accent: #F5C518 gold (--color-accent)
- Text: #F4F0E6 cream (--color-cream)
- Headings: Oswald font
- Hero texture: repeating vertical lines (see style.css :root)

## File Structure
- css/style.css — CSS variables only, no rules
- css/components.css — navbar, buttons, cards, forms, footer
- css/pages.css — page-specific styles
- css/responsive.css — breakpoints (480, 768, 992, 1200px)
- js/main.js — navbar scroll (.scrolled class at 80px) + utils
- js/music.js — videos array (used by index.html + music.html)
- js/gallery.js — galleryItems array + filter + GLightbox init
- js/shows.js — shows array + render (used by index.html + shows.html)

## Placeholders
- Text: [INSERT CONTENT HERE]
- Image: assets/images/placeholder.webp
- YouTube: VIDEO_ID_HERE in music.js videos array
- Form: action="https://formspree.io/f/FORM_ID_HERE"
- Social links: href="#"

## Build Order
1. css/style.css → css/components.css → css/responsive.css
2. index.html → about.html → music.html
3. gallery.html + js/gallery.js
4. shows.html + js/shows.js
5. contact.html + 404.html → css/pages.css → js/main.js
```

---

## 7. Build Order

1. `css/style.css` — variables + base reset
2. `css/components.css` — navbar, buttons, cards, forms, footer
3. `css/responsive.css` — all 5 breakpoints
4. `js/music.js` + `js/shows.js` + `js/gallery.js` — data arrays
5. `index.html` — all 5 sections (imports music.js + shows.js)
6. `about.html`
7. `music.html`
8. `gallery.html` + lightbox init in `js/gallery.js`
9. `shows.html`
10. `contact.html`
11. `404.html`
12. `css/pages.css` — page-specific overrides
13. `js/main.js` — navbar scroll + utils
14. `_redirects` — single line: `/* /404.html 404`
15. `CLAUDE.md`
