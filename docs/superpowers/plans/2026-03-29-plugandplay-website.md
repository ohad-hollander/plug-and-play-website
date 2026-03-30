# Plug & Play Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete 7-page static Hebrew RTL rock band website for Plug & Play, deployable to Netlify.

**Architecture:** Pure static site — HTML files link shared CSS and JS files. Data (shows, videos, gallery) lives in JS arrays that pages import via `<script>` tags. No build step, no framework, no server needed. Open any `.html` file directly in a browser to develop.

**Tech Stack:** HTML5, Custom CSS Variables, Vanilla ES6+, Google Fonts (Oswald), Font Awesome 6.5.1 (CDN), GLightbox 3.5.0 (CDN), Formspree.io (form backend), Netlify (hosting).

> **Note on testing:** This is a pure static site with no JS test framework. Each task's verification step is: open the file in a browser and check visually. Use browser DevTools (F12) to check for console errors. Mobile verification: use Chrome DevTools device emulation (Cmd+Shift+M).

---

## File Map

| File | Responsibility |
|---|---|
| `css/style.css` | CSS custom properties only — no rules other than `:root` and `html`/`body` base reset |
| `css/components.css` | All reusable UI: navbar, buttons, cards, forms, footer, hero, shows strip, video grid |
| `css/pages.css` | Page-specific overrides that don't belong in components |
| `css/responsive.css` | All `@media` queries at breakpoints 480, 768, 992, 1200px |
| `js/music.js` | `const videos = [...]` array — shared by `index.html` and `music.html` |
| `js/shows.js` | `const shows = [...]` array + `renderShows()` — shared by `index.html` and `shows.html` |
| `js/gallery.js` | `const galleryItems = [...]` array + filter logic + GLightbox init |
| `js/main.js` | Navbar scroll behavior, hamburger menu, shared utilities |
| `index.html` | Home: nav + hero + shows strip + video preview + footer |
| `about.html` | Band story + member cards |
| `music.html` | Full video grid + channel banner |
| `gallery.html` | Filter bar + masonry grid + lightbox |
| `shows.html` | Upcoming shows list + past shows accordion |
| `contact.html` | Booking form + Formspree AJAX submission |
| `404.html` | Not-found page |
| `_redirects` | Netlify 404 routing rule |
| `CLAUDE.md` | AI coding instructions for future sessions |

---

## Task 1: Project Scaffold + CSS Variables

**Files:**
- Create: `css/style.css`
- Create: `css/components.css` (empty placeholder)
- Create: `css/pages.css` (empty placeholder)
- Create: `css/responsive.css` (empty placeholder)
- Create: `assets/images/.gitkeep`
- Create: `assets/images/members/.gitkeep`
- Create: `assets/images/gallery/.gitkeep`

- [ ] **Step 1: Create directory structure**

```bash
mkdir -p css js assets/images/members assets/images/gallery
touch css/components.css css/pages.css css/responsive.css
touch assets/images/.gitkeep assets/images/members/.gitkeep assets/images/gallery/.gitkeep
```

- [ ] **Step 2: Write `css/style.css`**

```css
/* Plug & Play — CSS Custom Properties
   This file contains ONLY :root variables and html/body base reset.
   No component styles go here. */

@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap');

:root {
  /* Colors */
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

  /* Typography */
  --font-heading: 'Oswald', sans-serif;
  --font-body:    'Arial', sans-serif;

  /* Spacing */
  --spacing-xs:  8px;
  --spacing-sm:  16px;
  --spacing-md:  24px;
  --spacing-lg:  48px;
  --spacing-xl:  96px;
  --spacing-xxl: 160px;

  /* Layout */
  --max-width:     1200px;
  --border-radius: 4px;
  --transition:    0.2s ease-in-out;
}

/* Base reset */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { direction: rtl; scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--color-cream);
  background: var(--color-primary);
  line-height: 1.6;
}

img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
button { cursor: pointer; font-family: var(--font-heading); border: none; background: none; }

/* Focus visible — accessibility */
:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }

/* Utility */
.container { max-width: var(--max-width); margin: 0 auto; padding: 0 var(--spacing-md); }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
```

- [ ] **Step 3: Verify — open any `.html` file won't work yet, so just check the CSS is valid**

```bash
# Check no syntax errors (optional, if you have a CSS linter)
# Otherwise just confirm the file was created:
ls -la css/
```

Expected: `style.css`, `components.css`, `pages.css`, `responsive.css` all exist.

- [ ] **Step 4: Commit**

```bash
git add css/ assets/
git commit -m "feat: project scaffold and CSS variables"
```

---

## Task 2: CSS Components

**Files:**
- Modify: `css/components.css`

- [ ] **Step 1: Write `css/components.css` — buttons**

```css
/* ===== BUTTONS ===== */
.btn {
  display: inline-block;
  font-family: var(--font-heading);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 12px 28px;
  border-radius: var(--border-radius);
  transition: var(--transition);
  cursor: pointer;
}

.btn-primary {
  background: var(--color-cream);
  color: var(--color-primary);
  border: 2px solid var(--color-cream);
}
.btn-primary:hover { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-primary); }
.btn-primary:active { transform: scale(0.97); }
.btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }

.btn-secondary {
  background: transparent;
  color: var(--color-accent);
  border: 2px solid var(--color-accent);
}
.btn-secondary:hover { background: var(--color-accent); color: var(--color-primary); }
.btn-secondary:active { transform: scale(0.97); }
.btn-secondary:disabled { opacity: 0.4; cursor: not-allowed; }

/* ===== LABEL TAG ===== */
.label-tag {
  display: inline-block;
  background: var(--color-accent);
  color: var(--color-primary);
  font-family: var(--font-heading);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 3px 8px;
  margin-bottom: var(--spacing-sm);
}
```

- [ ] **Step 2: Write navbar in `css/components.css`**

```css
/* ===== NAVBAR ===== */
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: transparent;
  transition: background-color 0.3s ease;
  padding: 16px var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.navbar.scrolled { background: rgba(26, 26, 26, 0.97); }

.navbar__logo {
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  color: var(--color-cream);
  letter-spacing: 3px;
  order: 2; /* RTL: logo goes center-right */
}

.navbar__links {
  display: flex;
  gap: var(--spacing-md);
  list-style: none;
  order: 1;
}
.navbar__links a {
  font-family: var(--font-heading);
  font-size: 14px;
  letter-spacing: 1px;
  color: var(--color-cream);
  transition: color var(--transition);
  padding-bottom: 2px;
}
.navbar__links a:hover { color: var(--color-accent); }
.navbar__links a.active { color: var(--color-accent); font-weight: 700; }

.navbar__cta { order: 3; }

/* Hamburger — hidden on desktop */
.navbar__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  order: 3;
}
.navbar__hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-cream);
  transition: var(--transition);
}

/* Mobile drawer */
.navbar__drawer {
  position: fixed;
  top: 0;
  right: -100%;
  width: 280px;
  height: 100vh;
  background: var(--color-secondary);
  z-index: 1001;
  padding: var(--spacing-xl) var(--spacing-lg);
  transition: right 0.25s ease;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.navbar__drawer.open { right: 0; }
.navbar__drawer a {
  font-family: var(--font-heading);
  font-size: 20px;
  color: var(--color-cream);
  letter-spacing: 2px;
  padding: var(--spacing-xs) 0;
  border-bottom: 1px solid #333;
}
.navbar__drawer a:hover, .navbar__drawer a.active { color: var(--color-accent); }
.navbar__overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 1000;
}
.navbar__overlay.open { display: block; }
.navbar__drawer-close {
  position: absolute;
  top: var(--spacing-md);
  left: var(--spacing-md);
  font-size: 24px;
  color: var(--color-cream);
  background: none;
  border: none;
  cursor: pointer;
}
```

- [ ] **Step 3: Write hero, shows strip, video grid, section headings in `css/components.css`**

```css
/* ===== SECTION HEADING ===== */
.section-heading { margin-bottom: var(--spacing-lg); }
.section-heading h2 {
  font-family: var(--font-heading);
  font-size: 36px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--color-cream);
  margin-bottom: 8px;
}
.section-heading__divider {
  width: 48px;
  height: 3px;
  background: var(--color-accent);
}

/* ===== HERO ===== */
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--spacing-xxl) var(--spacing-md);
  position: relative;
  overflow: hidden;
  background-color: var(--color-primary);
  background-image: url('../assets/images/hero-main.webp'), url('../assets/images/hero-main.jpg');
  background-size: cover;
  background-position: center;
  filter: none; /* filter on pseudo-element below */
}
/* Darken image overlay */
.hero::before {
  content: '';
  position: absolute; inset: 0;
  background: rgba(0,0,0,0.45);
  z-index: 0;
}
/* Texture overlay */
.hero::after {
  content: '';
  position: absolute; inset: 0;
  background: repeating-linear-gradient(
    90deg,
    transparent, transparent 60px,
    rgba(245,197,24,0.03) 60px, rgba(245,197,24,0.03) 61px
  );
  z-index: 0;
  pointer-events: none;
}
.hero__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
}
.hero__title {
  font-family: var(--font-heading);
  font-size: 96px;
  font-weight: 700;
  letter-spacing: 8px;
  text-transform: uppercase;
  color: var(--color-cream);
  line-height: 1;
}
.hero__divider {
  width: 120px;
  height: 3px;
  background: var(--color-accent);
  margin: var(--spacing-sm) 0;
}
.hero__subtitle {
  font-size: 16px;
  color: var(--color-accent);
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: var(--spacing-md);
}
.hero__buttons { display: flex; gap: var(--spacing-sm); flex-wrap: wrap; justify-content: center; }
.hero__scroll-arrow {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  color: var(--color-cream);
  font-size: 24px;
  animation: bounce 1.2s ease-in-out infinite;
}
@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(8px); }
}

/* ===== SHOWS STRIP ===== */
.shows-strip {
  background: var(--color-secondary);
  border-top: 2px solid var(--color-cream);
  padding: var(--spacing-md) var(--spacing-md);
}
.shows-strip__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
  flex-wrap: wrap;
}
.shows-strip__label {
  font-family: var(--font-heading);
  font-size: 12px;
  letter-spacing: 3px;
  color: var(--color-gray-mid);
  text-transform: uppercase;
  white-space: nowrap;
}
.show-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}
.show-item__date {
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 700;
  color: var(--color-accent);
  white-space: nowrap;
}
.show-item__info { line-height: 1.4; }
.show-item__venue { font-size: 15px; font-weight: 600; color: var(--color-cream); }
.show-item__meta { font-size: 13px; color: var(--color-gray-mid); }
.show-item__tickets {
  border: 1px solid var(--color-accent);
  color: var(--color-accent);
  padding: 6px 14px;
  font-family: var(--font-heading);
  font-size: 12px;
  letter-spacing: 1px;
  background: transparent;
  transition: var(--transition);
  white-space: nowrap;
}
.show-item__tickets:hover { background: var(--color-accent); color: var(--color-primary); }
.shows-strip__all {
  margin-right: auto; /* push to left in RTL */
  font-family: var(--font-heading);
  font-size: 13px;
  color: var(--color-accent);
  letter-spacing: 2px;
  white-space: nowrap;
}
.shows-strip__all:hover { text-decoration: underline; }

/* ===== VIDEO GRID ===== */
.video-grid { display: grid; gap: var(--spacing-md); }
.video-grid--3col { grid-template-columns: repeat(3, 1fr); }
.video-grid--2col { grid-template-columns: repeat(2, 1fr); }
.video-wrapper { aspect-ratio: 16 / 9; position: relative; background: var(--color-secondary); }
.video-wrapper iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.video-card__title { font-size: 15px; font-weight: 600; color: var(--color-cream); margin-top: var(--spacing-xs); }
.video-card__desc { font-size: 13px; color: var(--color-gray-mid); margin-top: 4px; }

/* ===== FOOTER ===== */
.footer {
  background: var(--color-footer);
  border-top: 2px solid var(--color-cream);
  padding: var(--spacing-lg) var(--spacing-md);
}
.footer__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: var(--spacing-lg);
  align-items: start;
}
.footer__logo {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--color-cream);
  margin-bottom: var(--spacing-xs);
}
.footer__desc { font-size: 13px; color: var(--color-gray-mid); line-height: 1.6; }
.footer__nav { list-style: none; display: flex; flex-direction: column; gap: var(--spacing-xs); }
.footer__nav a { font-size: 14px; color: var(--color-gray-mid); transition: color var(--transition); }
.footer__nav a:hover { color: var(--color-accent); }
.footer__socials { display: flex; gap: var(--spacing-sm); flex-wrap: wrap; }
.footer__social-link {
  width: 36px; height: 36px;
  background: var(--color-secondary);
  border: 1px solid #444;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 16px;
  color: var(--color-gray-mid);
  transition: var(--transition);
}
.footer__social-link:hover { background: var(--color-accent); color: var(--color-primary); border-color: var(--color-accent); }
.footer__copy {
  max-width: var(--max-width);
  margin: var(--spacing-md) auto 0;
  text-align: center;
  font-size: 12px;
  color: #555;
  border-top: 1px solid #222;
  padding-top: var(--spacing-md);
}

/* ===== MEMBER CARDS ===== */
.members-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--spacing-lg);
}
.member-card {
  text-align: center;
  transition: transform var(--transition);
}
.member-card:hover { transform: translateY(-4px); }
.member-card:focus-within { outline: 2px solid var(--color-accent); }
.member-card__photo-wrap {
  width: 240px; height: 240px;
  margin: 0 auto var(--spacing-sm);
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--color-accent);
}
.member-card__photo { width: 100%; height: 100%; object-fit: cover; }
.member-card__fallback {
  display: none;
  width: 100%; height: 100%;
  background: var(--color-accent);
  color: var(--color-primary);
  font-family: var(--font-heading);
  font-size: 48px;
  font-weight: 700;
  align-items: center;
  justify-content: center;
}
.member-card__name {
  font-family: var(--font-heading);
  font-size: 16px;
  letter-spacing: 1px;
  color: var(--color-cream);
}
.member-card__role { font-size: 13px; color: var(--color-accent); margin-top: 4px; }

/* ===== GALLERY ===== */
.filter-bar { display: flex; gap: var(--spacing-xs); flex-wrap: wrap; margin-bottom: var(--spacing-lg); }
.filter-btn {
  padding: 8px 20px;
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 1px;
  background: transparent;
  border: 1px solid var(--color-cream);
  color: var(--color-cream);
  transition: background 0.15s, color 0.15s;
  cursor: pointer;
}
.filter-btn:hover { background: var(--color-secondary); }
.filter-btn.active { background: var(--color-primary); border-color: var(--color-cream); color: var(--color-cream); }

.masonry-grid { columns: 3; column-gap: var(--spacing-sm); }
.masonry-item {
  break-inside: avoid;
  margin-bottom: var(--spacing-sm);
  position: relative;
  overflow: hidden;
  display: block;
}
.masonry-item img { width: 100%; display: block; transition: transform 0.3s ease; }
.masonry-item:hover img { transform: scale(1.03); }
.masonry-item__overlay {
  position: absolute; inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex; align-items: center; justify-content: center;
  opacity: 0;
  transition: opacity var(--transition);
}
.masonry-item:hover .masonry-item__overlay { opacity: 1; }
.masonry-item__overlay i { color: var(--color-cream); font-size: 24px; }

/* ===== SHOWS PAGE ===== */
.shows-section { margin-bottom: var(--spacing-xl); }
.show-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid #2a2a2a;
  flex-wrap: wrap;
}
.show-row__date {
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 700;
  color: var(--color-accent);
  min-width: 80px;
}
.show-row__venue { font-size: 16px; font-weight: 600; color: var(--color-cream); }
.show-row__meta { font-size: 14px; color: var(--color-gray-mid); }
.show-row__tickets { margin-right: auto; }

.no-shows-msg { color: var(--color-gray-mid); font-size: 15px; padding: var(--spacing-md) 0; }

/* Accordion */
.accordion-item { border-bottom: 1px solid #2a2a2a; opacity: 0.6; }
.accordion-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) 0;
  cursor: pointer;
  width: 100%;
  background: none;
  border: none;
  text-align: right;
  color: var(--color-cream);
}
.accordion-header:hover { color: var(--color-accent); }
.accordion-header__date {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  color: inherit;
  min-width: 80px;
}
.accordion-header__venue { font-size: 15px; color: inherit; }
.accordion-header__icon { margin-right: auto; font-size: 14px; transition: transform var(--transition); }
.accordion-item.open .accordion-header__icon { transform: rotate(180deg); }
.accordion-body {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}
.accordion-body__content {
  padding: 0 0 var(--spacing-md) var(--spacing-sm);
  font-size: 14px;
  color: var(--color-gray-mid);
}

/* ===== CONTACT FORM ===== */
.booking-form { max-width: 640px; }
.form-group { margin-bottom: var(--spacing-md); }
.form-label {
  display: block;
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 1px;
  color: var(--color-gray-mid);
  margin-bottom: 6px;
  text-transform: uppercase;
}
.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 12px 14px;
  background: var(--color-secondary);
  border: 1px solid #333;
  border-radius: var(--border-radius);
  color: var(--color-cream);
  font-family: var(--font-body);
  font-size: 15px;
  transition: border-color var(--transition);
  direction: rtl;
}
.form-input:hover, .form-select:hover, .form-textarea:hover { border-color: var(--color-cream); }
.form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--color-accent); outline: none; }
.form-input:disabled, .form-select:disabled, .form-textarea:disabled { background: #2a2a2a; opacity: 0.6; }
.form-input.error, .form-select.error, .form-textarea.error { border-color: var(--color-error); }
.form-error-msg { font-size: 12px; color: var(--color-error); margin-top: 4px; display: none; }
.form-error-msg.visible { display: block; }
.form-textarea { resize: vertical; min-height: 120px; }
.form-select option { background: var(--color-secondary); color: var(--color-cream); }

.form-submit-btn {
  width: 100%;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.spinner {
  display: none;
  width: 18px; height: 18px;
  border: 2px solid rgba(0,0,0,0.3);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.form-message {
  padding: var(--spacing-md);
  border-radius: var(--border-radius);
  font-size: 15px;
  margin-top: var(--spacing-md);
  display: none;
}
.form-message.success { background: var(--color-success-bg); color: #2d6a2d; display: block; }
.form-message.error { background: var(--color-error-bg); color: #8b2020; display: block; }

/* ===== CHANNEL BANNER ===== */
.channel-banner {
  background: var(--color-secondary);
  border: 1px solid #333;
  padding: var(--spacing-lg);
  text-align: center;
  margin-top: var(--spacing-xl);
}
.channel-banner h3 {
  font-family: var(--font-heading);
  font-size: 24px;
  letter-spacing: 2px;
  margin-bottom: var(--spacing-xs);
}
.channel-banner p { color: var(--color-gray-mid); margin-bottom: var(--spacing-md); }

/* ===== 404 ===== */
.not-found {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: var(--spacing-md);
  padding: var(--spacing-xl) var(--spacing-md);
}
.not-found h1 { font-family: var(--font-heading); font-size: 120px; font-weight: 700; color: var(--color-accent); line-height: 1; }
.not-found h2 { font-family: var(--font-heading); font-size: 32px; color: var(--color-cream); }
.not-found p { color: var(--color-gray-mid); }
```

- [ ] **Step 4: Commit components CSS**

```bash
git add css/components.css
git commit -m "feat: CSS components — buttons, navbar, hero, shows strip, footer, gallery, forms"
```

---

## Task 3: CSS Responsive Breakpoints

**Files:**
- Modify: `css/responsive.css`

- [ ] **Step 1: Write `css/responsive.css`**

```css
/* Plug & Play — Responsive Breakpoints
   Mobile-first: base styles are mobile. Min-width adds desktop features. */

/* ===== MOBILE L (480px+) ===== */
@media (min-width: 480px) {
  .hero__title { font-size: 64px; }
}

/* ===== TABLET (768px+) ===== */
@media (min-width: 768px) {
  .navbar__links { display: flex; }
  .navbar__hamburger { display: none; }
  .navbar__cta { display: block; }

  .hero__title { font-size: 80px; }

  .video-grid--2col { grid-template-columns: repeat(2, 1fr); }
  .masonry-grid { columns: 2; }

  .footer__inner { grid-template-columns: 1fr 1fr; }

  .shows-strip__inner { flex-wrap: nowrap; }
}

/* ===== DESKTOP (992px+) ===== */
@media (min-width: 992px) {
  .hero__title { font-size: 96px; }
  .video-grid--3col { grid-template-columns: repeat(3, 1fr); }
  .masonry-grid { columns: 3; }
  .footer__inner { grid-template-columns: 1fr 1fr 1fr; }
}

/* ===== WIDE (1200px+) ===== */
@media (min-width: 1200px) {
  .container { padding: 0 var(--spacing-lg); }
}

/* ===== MOBILE BASE (max 767px) ===== */
@media (max-width: 767px) {
  .navbar__links { display: none; }
  .navbar__cta.desktop-only { display: none; }
  .navbar__hamburger { display: flex; }

  .hero__title { font-size: 48px; letter-spacing: 4px; }
  .hero__buttons { flex-direction: column; align-items: center; }

  .section-heading h2 { font-size: 28px; }

  .video-grid--3col,
  .video-grid--2col { grid-template-columns: 1fr; }

  .masonry-grid { columns: 1; }

  .members-grid { grid-template-columns: repeat(2, 1fr); }

  .shows-strip__inner { flex-direction: column; align-items: flex-start; gap: var(--spacing-md); }
  .shows-strip__all { margin-right: 0; }

  .show-row { flex-direction: column; align-items: flex-start; gap: var(--spacing-xs); }
  .show-row__tickets { margin-right: 0; }

  .footer__inner { grid-template-columns: 1fr; gap: var(--spacing-md); }

  .not-found h1 { font-size: 80px; }
}

/* Touch target minimum (accessibility) */
button, a, input, select, textarea {
  min-height: 44px;
}
button, a { min-width: 44px; }
```

- [ ] **Step 2: Commit**

```bash
git add css/responsive.css
git commit -m "feat: responsive breakpoints (480, 768, 992, 1200px)"
```

---

## Task 4: Data Files

**Files:**
- Create: `js/music.js`
- Create: `js/shows.js`
- Create: `js/gallery.js`

- [ ] **Step 1: Write `js/music.js`**

```js
// js/music.js — YouTube video data
// To update: replace VIDEO_ID_HERE with the YouTube video ID
// from the URL: https://www.youtube.com/watch?v=VIDEO_ID_HERE
// Used by: index.html (first 3), music.html (all)

const videos = [
  {
    id: 'VIDEO_ID_HERE',
    title: 'שם הסרטון 1',
    description: 'תיאור קצר של הסרטון',
  },
  {
    id: 'VIDEO_ID_HERE',
    title: 'שם הסרטון 2',
    description: 'תיאור קצר של הסרטון',
  },
  {
    id: 'VIDEO_ID_HERE',
    title: 'שם הסרטון 3',
    description: 'תיאור קצר של הסרטון',
  },
];
```

- [ ] **Step 2: Write `js/shows.js`**

```js
// js/shows.js — Shows data + render functions
// To add a show: copy the object below, fill in the fields, add to the array.
// ticketsUrl: leave '' to hide the tickets button, or add a URL to show it.
// Used by: index.html (first 2 upcoming), shows.html (all)

const shows = [
  {
    date: '2026-12-31',            // YYYY-MM-DD — used for past/future sorting
    dateDisplay: '31 דצמבר 2026', // Displayed in the UI
    venue: '[שם המקום]',
    city: '[עיר]',
    time: '21:00',
    ticketsUrl: '',               // '' = no button; 'https://...' = show button
  },
];

// Render helpers — used by both index.html and shows.html

function getToday() {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

function getUpcomingShows() {
  const today = getToday();
  return shows
    .filter(s => s.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function getPastShows() {
  const today = getToday();
  return shows
    .filter(s => s.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function renderShowRow(show) {
  const ticketsHtml = show.ticketsUrl
    ? `<a href="${show.ticketsUrl}" target="_blank" rel="noopener" class="btn show-item__tickets">כרטיסים ←</a>`
    : '';
  return `
    <div class="show-row">
      <div class="show-row__date">${show.dateDisplay}</div>
      <div>
        <div class="show-row__venue">${show.venue}</div>
        <div class="show-row__meta">${show.city} · ${show.time}</div>
      </div>
      ${ticketsHtml}
    </div>`;
}

function renderShowsStripItem(show) {
  const ticketsHtml = show.ticketsUrl
    ? `<a href="${show.ticketsUrl}" target="_blank" rel="noopener" class="show-item__tickets">כרטיסים →</a>`
    : '';
  return `
    <div class="show-item">
      <div class="show-item__date">${show.dateDisplay}</div>
      <div class="show-item__info">
        <div class="show-item__venue">${show.venue}</div>
        <div class="show-item__meta">${show.city} · ${show.time}</div>
      </div>
      ${ticketsHtml}
    </div>`;
}
```

- [ ] **Step 3: Write `js/gallery.js`**

```js
// js/gallery.js — Gallery image data + filter + lightbox
// To add a photo:
//   1. Save WebP to assets/images/gallery/ (max 200KB)
//   2. Add an entry below: { src, alt, category }
//   3. category must be exactly: 'הופעות', 'חזרות', or 'אחר'

const galleryItems = [
  { src: 'assets/images/gallery/photo-show-001.webp', alt: 'הופעה — Plug & Play', category: 'הופעות' },
  { src: 'assets/images/gallery/photo-show-002.webp', alt: 'הופעה — Plug & Play', category: 'הופעות' },
  { src: 'assets/images/gallery/photo-show-003.webp', alt: 'הופעה — Plug & Play', category: 'הופעות' },
  { src: 'assets/images/gallery/photo-show-004.webp', alt: 'הופעה — Plug & Play', category: 'הופעות' },
  { src: 'assets/images/gallery/photo-rehearsal-001.webp', alt: 'חזרה — Plug & Play', category: 'חזרות' },
  { src: 'assets/images/gallery/photo-rehearsal-002.webp', alt: 'חזרה — Plug & Play', category: 'חזרות' },
  { src: 'assets/images/gallery/photo-rehearsal-003.webp', alt: 'חזרה — Plug & Play', category: 'חזרות' },
  { src: 'assets/images/gallery/photo-other-001.webp', alt: 'Plug & Play', category: 'אחר' },
  { src: 'assets/images/gallery/photo-other-002.webp', alt: 'Plug & Play', category: 'אחר' },
  { src: 'assets/images/gallery/photo-show-005.webp', alt: 'הופעה — Plug & Play', category: 'הופעות' },
  { src: 'assets/images/gallery/photo-show-006.webp', alt: 'הופעה — Plug & Play', category: 'הופעות' },
  { src: 'assets/images/gallery/photo-rehearsal-004.webp', alt: 'חזרה — Plug & Play', category: 'חזרות' },
];

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let currentFilter = 'הכל';

  function renderGallery(items) {
    grid.innerHTML = items.map(item => `
      <a href="${item.src}"
         class="masonry-item glightbox"
         data-gallery="band-gallery"
         data-description="${item.alt}">
        <img src="${item.src}" alt="${item.alt}" loading="lazy">
        <div class="masonry-item__overlay">
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
      </a>
    `).join('');

    // Re-init GLightbox after DOM update
    if (window.lightboxInstance) window.lightboxInstance.destroy();
    window.lightboxInstance = GLightbox({
      touchNavigation: true,
      loop: true,
      closeButton: true,
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      const filtered = currentFilter === 'הכל'
        ? galleryItems
        : galleryItems.filter(i => i.category === currentFilter);
      renderGallery(filtered);
    });
  });

  renderGallery(galleryItems); // initial render
}
```

- [ ] **Step 4: Commit data files**

```bash
git add js/
git commit -m "feat: JS data files — music.js, shows.js, gallery.js"
```

---

## Task 5: Home Page (`index.html`)

**Files:**
- Create: `index.html`

- [ ] **Step 1: Write `index.html`**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Plug & Play — להקת רוק ישראלית. הופעות, מוזיקה, גלריה ויצירת קשר.">
  <title>Plug & Play | להקת רוק ישראלית</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <!-- NAVBAR -->
  <nav class="navbar" id="navbar" aria-label="ניווט ראשי">
    <ul class="navbar__links">
      <li><a href="index.html" class="active">בית</a></li>
      <li><a href="about.html">אודות</a></li>
      <li><a href="music.html">מוזיקה</a></li>
      <li><a href="gallery.html">גלריה</a></li>
      <li><a href="shows.html">הופעות</a></li>
      <li><a href="contact.html">צור קשר</a></li>
    </ul>
    <a href="index.html" class="navbar__logo">PLUG &amp; PLAY</a>
    <a href="contact.html" class="btn btn-primary navbar__cta desktop-only">הזמן הופעה</a>
    <button class="navbar__hamburger" id="hamburger" aria-label="פתח תפריט" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <!-- Mobile drawer -->
  <div class="navbar__overlay" id="nav-overlay"></div>
  <nav class="navbar__drawer" id="nav-drawer" aria-label="תפריט נייד">
    <button class="navbar__drawer-close" id="nav-close" aria-label="סגור תפריט">✕</button>
    <a href="index.html">בית</a>
    <a href="about.html">אודות</a>
    <a href="music.html">מוזיקה</a>
    <a href="gallery.html">גלריה</a>
    <a href="shows.html">הופעות</a>
    <a href="contact.html">צור קשר</a>
    <a href="contact.html" class="btn btn-primary" style="margin-top:auto;">הזמן הופעה</a>
  </nav>

  <!-- HERO -->
  <section class="hero" aria-label="Hero">
    <div class="hero__content">
      <span class="label-tag">Israeli Rock Band</span>
      <h1 class="hero__title">PLUG &amp; PLAY</h1>
      <div class="hero__divider"></div>
      <p class="hero__subtitle">להקת רוק ישראלית</p>
      <div class="hero__buttons">
        <a href="shows.html" class="btn btn-primary">הופעות קרובות</a>
        <a href="music.html" class="btn btn-secondary">שמע אותנו</a>
      </div>
    </div>
    <a href="#shows-strip" class="hero__scroll-arrow" aria-label="גלול למטה">
      <i class="fa-solid fa-chevron-down"></i>
    </a>
  </section>

  <!-- SHOWS STRIP -->
  <div class="shows-strip" id="shows-strip">
    <div class="shows-strip__inner">
      <span class="shows-strip__label">הופעות קרובות</span>
      <div id="home-shows"><!-- rendered by JS --></div>
      <a href="shows.html" class="shows-strip__all">כל ההופעות ←</a>
    </div>
  </div>

  <!-- VIDEO PREVIEW -->
  <section class="section" style="padding: var(--spacing-xl) var(--spacing-md); background: var(--color-primary);">
    <div class="container">
      <div class="section-heading">
        <span class="label-tag">ראה אותנו</span>
        <h2>סרטונים</h2>
        <div class="section-heading__divider"></div>
      </div>
      <div class="video-grid video-grid--3col" id="home-videos"><!-- rendered by JS --></div>
      <div style="text-align:center; margin-top: var(--spacing-lg);">
        <a href="music.html" class="btn btn-secondary">לכל הסרטונים ←</a>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__logo">PLUG &amp; PLAY</div>
        <p class="footer__desc">להקת רוק ישראלית. מוזיקה, אנרגיה, הופעות חיות.</p>
      </div>
      <div>
        <ul class="footer__nav">
          <li><a href="index.html">בית</a></li>
          <li><a href="about.html">אודות</a></li>
          <li><a href="music.html">מוזיקה</a></li>
          <li><a href="gallery.html">גלריה</a></li>
          <li><a href="shows.html">הופעות</a></li>
          <li><a href="contact.html">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <div class="footer__socials">
          <a href="#" class="footer__social-link" aria-label="Instagram" rel="noopener"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="footer__social-link" aria-label="Facebook" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="footer__social-link" aria-label="YouTube" rel="noopener"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="footer__social-link" aria-label="TikTok" rel="noopener"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="footer__copy">© 2026 Plug & Play. כל הזכויות שמורות.</p>
  </footer>

  <script src="js/music.js"></script>
  <script src="js/shows.js"></script>
  <script src="js/main.js"></script>
  <script>
    // Render shows strip (first 2 upcoming)
    const homeShows = getUpcomingShows().slice(0, 2);
    const homeShowsEl = document.getElementById('home-shows');
    if (homeShows.length === 0) {
      homeShowsEl.innerHTML = '<span style="color:var(--color-gray-mid);font-size:14px;">אין הופעות קרובות כרגע</span>';
    } else {
      homeShowsEl.innerHTML = homeShows.map(renderShowsStripItem).join('');
    }

    // Render video preview (first 3)
    const homeVideos = videos.slice(0, 3);
    document.getElementById('home-videos').innerHTML = homeVideos.map(v => `
      <div>
        <div class="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/${v.id}"
            title="${v.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
        <div class="video-card__title">${v.title}</div>
        <div class="video-card__desc">${v.description}</div>
      </div>
    `).join('');
  </script>
</body>
</html>
```

- [ ] **Step 2: Open `index.html` in browser and verify**

Open `index.html` directly in Chrome. Check:
- [ ] Hero fills full viewport height, gold divider line visible
- [ ] Gold accent color `#F5C518` on subtitle, divider, strip dates
- [ ] Cream text `#F4F0E6` on title and body (not pure white)
- [ ] No console errors (F12 → Console)
- [ ] Shows strip renders (placeholder show or "אין הופעות" message)
- [ ] Video grid renders (placeholder iframes)
- [ ] Footer has 3 columns, social icons visible

Open Chrome DevTools → device emulation → iPhone 12:
- [ ] Hamburger menu visible, nav links hidden
- [ ] Hero title 48px, readable

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: home page (index.html) — hero, shows strip, video preview, footer"
```

---

## Task 6: About Page (`about.html`)

**Files:**
- Create: `about.html`

- [ ] **Step 1: Write `about.html`**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Plug & Play — הסיפור שלנו וחברי הלהקה">
  <title>אודות | Plug & Play</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <nav class="navbar" id="navbar" aria-label="ניווט ראשי">
    <ul class="navbar__links">
      <li><a href="index.html">בית</a></li>
      <li><a href="about.html" class="active">אודות</a></li>
      <li><a href="music.html">מוזיקה</a></li>
      <li><a href="gallery.html">גלריה</a></li>
      <li><a href="shows.html">הופעות</a></li>
      <li><a href="contact.html">צור קשר</a></li>
    </ul>
    <a href="index.html" class="navbar__logo">PLUG &amp; PLAY</a>
    <a href="contact.html" class="btn btn-primary navbar__cta desktop-only">הזמן הופעה</a>
    <button class="navbar__hamburger" id="hamburger" aria-label="פתח תפריט" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="navbar__overlay" id="nav-overlay"></div>
  <nav class="navbar__drawer" id="nav-drawer" aria-label="תפריט נייד">
    <button class="navbar__drawer-close" id="nav-close" aria-label="סגור תפריט">✕</button>
    <a href="index.html">בית</a>
    <a href="about.html" class="active">אודות</a>
    <a href="music.html">מוזיקה</a>
    <a href="gallery.html">גלריה</a>
    <a href="shows.html">הופעות</a>
    <a href="contact.html">צור קשר</a>
    <a href="contact.html" class="btn btn-primary" style="margin-top:auto;">הזמן הופעה</a>
  </nav>

  <main>
    <!-- BAND STORY -->
    <section style="padding: var(--spacing-xl) var(--spacing-md); background: var(--color-primary);">
      <div class="container">
        <div class="section-heading">
          <span class="label-tag">מי אנחנו</span>
          <h1 style="font-family:var(--font-heading);font-size:48px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:var(--color-cream);margin-bottom:8px;">הסיפור שלנו</h1>
          <div class="section-heading__divider"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--spacing-xl);align-items:center;" class="about-story-grid">
          <div>
            <p style="margin-bottom:var(--spacing-md);color:var(--color-cream);">[INSERT BAND STORY HERE — paragraph 1]</p>
            <p style="margin-bottom:var(--spacing-md);color:var(--color-cream);">[INSERT BAND STORY HERE — paragraph 2]</p>
            <p style="color:var(--color-cream);">[INSERT BAND STORY HERE — paragraph 3]</p>
          </div>
          <div>
            <picture>
              <source srcset="assets/images/about-band.webp" type="image/webp">
              <img src="assets/images/about-band.jpg" alt="Plug & Play — תמונת הלהקה" loading="lazy"
                   style="width:100%;border:2px solid var(--color-accent);">
            </picture>
          </div>
        </div>
      </div>
    </section>

    <!-- MEMBER CARDS -->
    <section style="padding: var(--spacing-xl) var(--spacing-md); background: var(--color-secondary);">
      <div class="container">
        <div class="section-heading">
          <span class="label-tag">הלהקה</span>
          <h2>חברי הלהקה</h2>
          <div class="section-heading__divider"></div>
        </div>
        <div class="members-grid" id="members-grid"><!-- rendered by JS --></div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__logo">PLUG &amp; PLAY</div>
        <p class="footer__desc">להקת רוק ישראלית. מוזיקה, אנרגיה, הופעות חיות.</p>
      </div>
      <div>
        <ul class="footer__nav">
          <li><a href="index.html">בית</a></li>
          <li><a href="about.html">אודות</a></li>
          <li><a href="music.html">מוזיקה</a></li>
          <li><a href="gallery.html">גלריה</a></li>
          <li><a href="shows.html">הופעות</a></li>
          <li><a href="contact.html">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <div class="footer__socials">
          <a href="#" class="footer__social-link" aria-label="Instagram" rel="noopener"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="footer__social-link" aria-label="Facebook" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="footer__social-link" aria-label="YouTube" rel="noopener"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="footer__social-link" aria-label="TikTok" rel="noopener"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="footer__copy">© 2026 Plug & Play. כל הזכויות שמורות.</p>
  </footer>

  <script src="js/main.js"></script>
  <script>
    const members = [
      { name: 'עופר בן יהודה', role: 'שירה',   photo: 'assets/images/members/ofer-ben-yehuda.webp' },
      { name: 'אייל שמחה',     role: 'גיטרה',  photo: 'assets/images/members/eyal-simha.webp' },
      { name: 'אוהד הולנדר',   role: 'קלידים', photo: 'assets/images/members/ohad-hollander.webp' },
      { name: 'נחמן לשם',      role: 'בס',     photo: 'assets/images/members/nahman-leshem.webp' },
      { name: 'ליאור הדד',     role: 'תופים',  photo: 'assets/images/members/lior-hadad.webp' },
    ];

    document.getElementById('members-grid').innerHTML = members.map(m => {
      const initial = m.name.charAt(0);
      return `
        <div class="member-card">
          <div class="member-card__photo-wrap">
            <img class="member-card__photo"
                 src="${m.photo}"
                 alt="${m.name}"
                 onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
            <div class="member-card__fallback">${initial}</div>
          </div>
          <div class="member-card__name">${m.name}</div>
          <div class="member-card__role">${m.role}</div>
        </div>`;
    }).join('');
  </script>
</body>
</html>
```

- [ ] **Step 2: Verify in browser**

- [ ] 5 member cards in grid layout, circular borders with gold outline
- [ ] Fallback letter circle appears when image is missing (expected — no real photos yet)
- [ ] Story section: 2-column layout on desktop, text + image placeholder

- [ ] **Step 3: Commit**

```bash
git add about.html
git commit -m "feat: about page — band story, member cards with onerror fallback"
```

---

## Task 7: Music Page (`music.html`)

**Files:**
- Create: `music.html`

- [ ] **Step 1: Write `music.html`**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Plug & Play — מוזיקה וסרטונים">
  <title>מוזיקה | Plug & Play</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <nav class="navbar" id="navbar" aria-label="ניווט ראשי">
    <ul class="navbar__links">
      <li><a href="index.html">בית</a></li>
      <li><a href="about.html">אודות</a></li>
      <li><a href="music.html" class="active">מוזיקה</a></li>
      <li><a href="gallery.html">גלריה</a></li>
      <li><a href="shows.html">הופעות</a></li>
      <li><a href="contact.html">צור קשר</a></li>
    </ul>
    <a href="index.html" class="navbar__logo">PLUG &amp; PLAY</a>
    <a href="contact.html" class="btn btn-primary navbar__cta desktop-only">הזמן הופעה</a>
    <button class="navbar__hamburger" id="hamburger" aria-label="פתח תפריט" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="navbar__overlay" id="nav-overlay"></div>
  <nav class="navbar__drawer" id="nav-drawer" aria-label="תפריט נייד">
    <button class="navbar__drawer-close" id="nav-close" aria-label="סגור תפריט">✕</button>
    <a href="index.html">בית</a>
    <a href="about.html">אודות</a>
    <a href="music.html" class="active">מוזיקה</a>
    <a href="gallery.html">גלריה</a>
    <a href="shows.html">הופעות</a>
    <a href="contact.html">צור קשר</a>
    <a href="contact.html" class="btn btn-primary" style="margin-top:auto;">הזמן הופעה</a>
  </nav>

  <main>
    <section style="padding: var(--spacing-xl) var(--spacing-md);">
      <div class="container">
        <div class="section-heading">
          <span class="label-tag">שמע אותנו</span>
          <h1 style="font-family:var(--font-heading);font-size:48px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:var(--color-cream);margin-bottom:8px;">סרטונים</h1>
          <div class="section-heading__divider"></div>
        </div>
        <div class="video-grid video-grid--2col" id="music-videos"><!-- rendered by JS --></div>

        <!-- Channel Banner -->
        <div class="channel-banner">
          <h3>PLUG &amp; PLAY</h3>
          <p>עוד סרטונים, קטעים חיים והקלטות בערוץ היוטיוב שלנו</p>
          <a href="https://youtube.com/@plugandplayband"
             target="_blank" rel="noopener"
             class="btn btn-primary">לערוץ המלא ←</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__logo">PLUG &amp; PLAY</div>
        <p class="footer__desc">להקת רוק ישראלית. מוזיקה, אנרגיה, הופעות חיות.</p>
      </div>
      <div>
        <ul class="footer__nav">
          <li><a href="index.html">בית</a></li>
          <li><a href="about.html">אודות</a></li>
          <li><a href="music.html">מוזיקה</a></li>
          <li><a href="gallery.html">גלריה</a></li>
          <li><a href="shows.html">הופעות</a></li>
          <li><a href="contact.html">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <div class="footer__socials">
          <a href="#" class="footer__social-link" aria-label="Instagram" rel="noopener"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="footer__social-link" aria-label="Facebook" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="footer__social-link" aria-label="YouTube" rel="noopener"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="footer__social-link" aria-label="TikTok" rel="noopener"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="footer__copy">© 2026 Plug & Play. כל הזכויות שמורות.</p>
  </footer>

  <script src="js/music.js"></script>
  <script src="js/main.js"></script>
  <script>
    document.getElementById('music-videos').innerHTML = videos.map(v => `
      <div>
        <div class="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/${v.id}"
            title="${v.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
        <div class="video-card__title">${v.title}</div>
        <div class="video-card__desc">${v.description}</div>
      </div>
    `).join('');
  </script>
</body>
</html>
```

- [ ] **Step 2: Verify in browser**

- [ ] 2-column video grid, 16:9 ratio iframes
- [ ] Channel banner visible below videos
- [ ] Active nav link "מוזיקה" is gold+bold

- [ ] **Step 3: Commit**

```bash
git add music.html
git commit -m "feat: music page — video grid and channel banner"
```

---

## Task 8: Gallery Page (`gallery.html`)

**Files:**
- Create: `gallery.html`

- [ ] **Step 1: Write `gallery.html`**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Plug & Play — גלריית תמונות">
  <title>גלריה | Plug & Play</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/glightbox/3.5.0/css/glightbox.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <nav class="navbar" id="navbar" aria-label="ניווט ראשי">
    <ul class="navbar__links">
      <li><a href="index.html">בית</a></li>
      <li><a href="about.html">אודות</a></li>
      <li><a href="music.html">מוזיקה</a></li>
      <li><a href="gallery.html" class="active">גלריה</a></li>
      <li><a href="shows.html">הופעות</a></li>
      <li><a href="contact.html">צור קשר</a></li>
    </ul>
    <a href="index.html" class="navbar__logo">PLUG &amp; PLAY</a>
    <a href="contact.html" class="btn btn-primary navbar__cta desktop-only">הזמן הופעה</a>
    <button class="navbar__hamburger" id="hamburger" aria-label="פתח תפריט" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="navbar__overlay" id="nav-overlay"></div>
  <nav class="navbar__drawer" id="nav-drawer" aria-label="תפריט נייד">
    <button class="navbar__drawer-close" id="nav-close" aria-label="סגור תפריט">✕</button>
    <a href="index.html">בית</a>
    <a href="about.html">אודות</a>
    <a href="music.html">מוזיקה</a>
    <a href="gallery.html" class="active">גלריה</a>
    <a href="shows.html">הופעות</a>
    <a href="contact.html">צור קשר</a>
    <a href="contact.html" class="btn btn-primary" style="margin-top:auto;">הזמן הופעה</a>
  </nav>

  <main>
    <section style="padding: var(--spacing-xl) var(--spacing-md);">
      <div class="container">
        <div class="section-heading">
          <span class="label-tag">תמונות</span>
          <h1 style="font-family:var(--font-heading);font-size:48px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:var(--color-cream);margin-bottom:8px;">גלריה</h1>
          <div class="section-heading__divider"></div>
        </div>

        <!-- Filter Bar -->
        <div class="filter-bar" role="group" aria-label="סינון גלריה">
          <button class="filter-btn active" data-filter="הכל">הכל</button>
          <button class="filter-btn" data-filter="הופעות">הופעות</button>
          <button class="filter-btn" data-filter="חזרות">חזרות</button>
          <button class="filter-btn" data-filter="אחר">אחר</button>
        </div>

        <!-- Masonry Grid -->
        <div class="masonry-grid" id="gallery-grid"><!-- rendered by JS --></div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__logo">PLUG &amp; PLAY</div>
        <p class="footer__desc">להקת רוק ישראלית. מוזיקה, אנרגיה, הופעות חיות.</p>
      </div>
      <div>
        <ul class="footer__nav">
          <li><a href="index.html">בית</a></li>
          <li><a href="about.html">אודות</a></li>
          <li><a href="music.html">מוזיקה</a></li>
          <li><a href="gallery.html">גלריה</a></li>
          <li><a href="shows.html">הופעות</a></li>
          <li><a href="contact.html">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <div class="footer__socials">
          <a href="#" class="footer__social-link" aria-label="Instagram" rel="noopener"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="footer__social-link" aria-label="Facebook" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="footer__social-link" aria-label="YouTube" rel="noopener"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="footer__social-link" aria-label="TikTok" rel="noopener"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="footer__copy">© 2026 Plug & Play. כל הזכויות שמורות.</p>
  </footer>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/glightbox/3.5.0/js/glightbox.min.js"></script>
  <script src="js/gallery.js"></script>
  <script src="js/main.js"></script>
  <script>
    initGallery();
  </script>
</body>
</html>
```

- [ ] **Step 2: Verify in browser**

- [ ] Filter buttons render, clicking each filters items (broken images expected — no real photos)
- [ ] "הכל" button starts active (gold border)
- [ ] Hovering a gallery item shows dark overlay + magnify icon
- [ ] No console errors

- [ ] **Step 3: Commit**

```bash
git add gallery.html
git commit -m "feat: gallery page — filter bar, masonry grid, GLightbox"
```

---

## Task 9: Shows Page (`shows.html`)

**Files:**
- Create: `shows.html`

- [ ] **Step 1: Write `shows.html`**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Plug & Play — הופעות קרובות ועברות">
  <title>הופעות | Plug & Play</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <nav class="navbar" id="navbar" aria-label="ניווט ראשי">
    <ul class="navbar__links">
      <li><a href="index.html">בית</a></li>
      <li><a href="about.html">אודות</a></li>
      <li><a href="music.html">מוזיקה</a></li>
      <li><a href="gallery.html">גלריה</a></li>
      <li><a href="shows.html" class="active">הופעות</a></li>
      <li><a href="contact.html">צור קשר</a></li>
    </ul>
    <a href="index.html" class="navbar__logo">PLUG &amp; PLAY</a>
    <a href="contact.html" class="btn btn-primary navbar__cta desktop-only">הזמן הופעה</a>
    <button class="navbar__hamburger" id="hamburger" aria-label="פתח תפריט" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="navbar__overlay" id="nav-overlay"></div>
  <nav class="navbar__drawer" id="nav-drawer" aria-label="תפריט נייד">
    <button class="navbar__drawer-close" id="nav-close" aria-label="סגור תפריט">✕</button>
    <a href="index.html">בית</a>
    <a href="about.html">אודות</a>
    <a href="music.html">מוזיקה</a>
    <a href="gallery.html">גלריה</a>
    <a href="shows.html" class="active">הופעות</a>
    <a href="contact.html">צור קשר</a>
    <a href="contact.html" class="btn btn-primary" style="margin-top:auto;">הזמן הופעה</a>
  </nav>

  <main>
    <section style="padding: var(--spacing-xl) var(--spacing-md);">
      <div class="container">

        <!-- Upcoming Shows -->
        <div class="shows-section">
          <div class="section-heading">
            <span class="label-tag">הופעות קרובות</span>
            <h1 style="font-family:var(--font-heading);font-size:48px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:var(--color-cream);margin-bottom:8px;">הופעות</h1>
            <div class="section-heading__divider"></div>
          </div>
          <div id="upcoming-shows"></div>
        </div>

        <!-- Past Shows -->
        <div class="shows-section" id="past-shows-section">
          <div class="section-heading">
            <h2>הופעות עברות</h2>
            <div class="section-heading__divider"></div>
          </div>
          <div id="past-shows"></div>
        </div>

      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__logo">PLUG &amp; PLAY</div>
        <p class="footer__desc">להקת רוק ישראלית. מוזיקה, אנרגיה, הופעות חיות.</p>
      </div>
      <div>
        <ul class="footer__nav">
          <li><a href="index.html">בית</a></li>
          <li><a href="about.html">אודות</a></li>
          <li><a href="music.html">מוזיקה</a></li>
          <li><a href="gallery.html">גלריה</a></li>
          <li><a href="shows.html">הופעות</a></li>
          <li><a href="contact.html">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <div class="footer__socials">
          <a href="#" class="footer__social-link" aria-label="Instagram" rel="noopener"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="footer__social-link" aria-label="Facebook" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="footer__social-link" aria-label="YouTube" rel="noopener"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="footer__social-link" aria-label="TikTok" rel="noopener"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="footer__copy">© 2026 Plug & Play. כל הזכויות שמורות.</p>
  </footer>

  <script src="js/shows.js"></script>
  <script src="js/main.js"></script>
  <script>
    // Render upcoming shows
    const upcoming = getUpcomingShows();
    document.getElementById('upcoming-shows').innerHTML = upcoming.length === 0
      ? '<p class="no-shows-msg">אין הופעות קרובות כרגע. בדקו שוב בקרוב!</p>'
      : upcoming.map(renderShowRow).join('');

    // Render past shows accordion
    const past = getPastShows();
    const pastSection = document.getElementById('past-shows-section');
    if (past.length === 0) {
      pastSection.style.display = 'none';
    } else {
      document.getElementById('past-shows').innerHTML = past.map((show, i) => `
        <div class="accordion-item" id="accordion-${i}">
          <button class="accordion-header" aria-expanded="false" aria-controls="accordion-body-${i}" onclick="toggleAccordion(${i})">
            <span class="accordion-header__date">${show.dateDisplay}</span>
            <span class="accordion-header__venue">${show.venue} — ${show.city}</span>
            <i class="fa-solid fa-chevron-down accordion-header__icon"></i>
          </button>
          <div class="accordion-body" id="accordion-body-${i}" role="region">
            <div class="accordion-body__content">
              <p>${show.venue}, ${show.city} · ${show.time}</p>
            </div>
          </div>
        </div>
      `).join('');
    }

    function toggleAccordion(index) {
      const item = document.getElementById('accordion-' + index);
      const body = document.getElementById('accordion-body-' + index);
      const btn = item.querySelector('.accordion-header');
      const isOpen = item.classList.contains('open');

      if (isOpen) {
        item.classList.remove('open');
        body.style.maxHeight = '0';
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    }
  </script>
</body>
</html>
```

- [ ] **Step 2: Verify in browser**

- [ ] Upcoming shows renders (placeholder show or empty message)
- [ ] Past section hidden when no past shows
- [ ] Accordion toggles open/close with animation when shows exist

- [ ] **Step 3: Commit**

```bash
git add shows.html
git commit -m "feat: shows page — upcoming list, past accordion with toggle animation"
```

---

## Task 10: Contact Page (`contact.html`)

**Files:**
- Create: `contact.html`

- [ ] **Step 1: Write `contact.html`**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Plug & Play — הזמנת הופעה ויצירת קשר">
  <title>צור קשר | Plug & Play</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <nav class="navbar" id="navbar" aria-label="ניווט ראשי">
    <ul class="navbar__links">
      <li><a href="index.html">בית</a></li>
      <li><a href="about.html">אודות</a></li>
      <li><a href="music.html">מוזיקה</a></li>
      <li><a href="gallery.html">גלריה</a></li>
      <li><a href="shows.html">הופעות</a></li>
      <li><a href="contact.html" class="active">צור קשר</a></li>
    </ul>
    <a href="index.html" class="navbar__logo">PLUG &amp; PLAY</a>
    <a href="contact.html" class="btn btn-primary navbar__cta desktop-only">הזמן הופעה</a>
    <button class="navbar__hamburger" id="hamburger" aria-label="פתח תפריט" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="navbar__overlay" id="nav-overlay"></div>
  <nav class="navbar__drawer" id="nav-drawer" aria-label="תפריט נייד">
    <button class="navbar__drawer-close" id="nav-close" aria-label="סגור תפריט">✕</button>
    <a href="index.html">בית</a>
    <a href="about.html">אודות</a>
    <a href="music.html">מוזיקה</a>
    <a href="gallery.html">גלריה</a>
    <a href="shows.html">הופעות</a>
    <a href="contact.html" class="active">צור קשר</a>
    <a href="contact.html" class="btn btn-primary" style="margin-top:auto;">הזמן הופעה</a>
  </nav>

  <main>
    <section style="padding: var(--spacing-xl) var(--spacing-md);">
      <div class="container">
        <div class="section-heading">
          <span class="label-tag">בואו נדבר</span>
          <h1 style="font-family:var(--font-heading);font-size:48px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:var(--color-cream);margin-bottom:8px;">הזמנת הופעה</h1>
          <div class="section-heading__divider"></div>
        </div>

        <!-- Success/Error messages (hidden by default) -->
        <div id="form-success" class="form-message success" role="alert" aria-live="polite">
          תודה! נחזור אליך בהקדם.
        </div>
        <div id="form-error" class="form-message error" role="alert" aria-live="polite">
          שגיאה בשליחה. נסה שוב.
        </div>

        <form class="booking-form" id="booking-form" novalidate>
          <div class="form-group">
            <label class="form-label" for="full-name">שם מלא *</label>
            <input class="form-input" type="text" id="full-name" name="שם מלא" required minlength="2" autocomplete="name">
            <span class="form-error-msg" id="err-full-name">נא להזין שם מלא</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="phone">טלפון *</label>
            <input class="form-input" type="tel" id="phone" name="טלפון" required autocomplete="tel" placeholder="05X-XXXXXXX">
            <span class="form-error-msg" id="err-phone">נא להזין מספר טלפון ישראלי תקין</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="email">אימייל *</label>
            <input class="form-input" type="email" id="email" name="אימייל" required autocomplete="email">
            <span class="form-error-msg" id="err-email">נא להזין כתובת אימייל תקינה</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="event-name">שם האירוע *</label>
            <input class="form-input" type="text" id="event-name" name="שם האירוע" required minlength="3">
            <span class="form-error-msg" id="err-event-name">נא להזין שם אירוע (לפחות 3 תווים)</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="event-date">תאריך מבוקש *</label>
            <input class="form-input" type="date" id="event-date" name="תאריך מבוקש" required>
            <span class="form-error-msg" id="err-event-date">נא לבחור תאריך עתידי</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="event-type">סוג האירוע *</label>
            <select class="form-select" id="event-type" name="סוג האירוע" required>
              <option value="">בחר סוג אירוע</option>
              <option value="בר">בר</option>
              <option value="מועדון">מועדון</option>
              <option value="חתונה">חתונה</option>
              <option value="פרטי">אירוע פרטי</option>
              <option value="אחר">אחר</option>
            </select>
            <span class="form-error-msg" id="err-event-type">נא לבחור סוג אירוע</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="audience-size">גודל קהל</label>
            <select class="form-select" id="audience-size" name="גודל קהל">
              <option value="">לא ידוע</option>
              <option value="עד 50">עד 50 אנשים</option>
              <option value="50-150">50–150 אנשים</option>
              <option value="150-500">150–500 אנשים</option>
              <option value="מעל 500">מעל 500 אנשים</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="message">הודעה נוספת</label>
            <textarea class="form-textarea" id="message" name="הודעה נוספת" rows="4"></textarea>
          </div>

          <button type="submit" class="btn btn-primary form-submit-btn" id="submit-btn">
            <span id="submit-text">שלח בקשה</span>
            <div class="spinner" id="submit-spinner"></div>
          </button>
        </form>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__logo">PLUG &amp; PLAY</div>
        <p class="footer__desc">להקת רוק ישראלית. מוזיקה, אנרגיה, הופעות חיות.</p>
      </div>
      <div>
        <ul class="footer__nav">
          <li><a href="index.html">בית</a></li>
          <li><a href="about.html">אודות</a></li>
          <li><a href="music.html">מוזיקה</a></li>
          <li><a href="gallery.html">גלריה</a></li>
          <li><a href="shows.html">הופעות</a></li>
          <li><a href="contact.html">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <div class="footer__socials">
          <a href="#" class="footer__social-link" aria-label="Instagram" rel="noopener"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="footer__social-link" aria-label="Facebook" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="footer__social-link" aria-label="YouTube" rel="noopener"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="footer__social-link" aria-label="TikTok" rel="noopener"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="footer__copy">© 2026 Plug & Play. כל הזכויות שמורות.</p>
  </footer>

  <script src="js/main.js"></script>
  <script>
    // Set date minimum to today
    const dateInput = document.getElementById('event-date');
    dateInput.min = new Date().toISOString().split('T')[0];

    // Validation rules
    const phoneRegex = /^0(5[0-9]|[2-9])\d{7}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showError(inputId, errId) {
      document.getElementById(inputId).classList.add('error');
      document.getElementById(errId).classList.add('visible');
    }
    function clearError(inputId, errId) {
      document.getElementById(inputId).classList.remove('error');
      document.getElementById(errId).classList.remove('visible');
    }

    function validateForm() {
      let valid = true;
      const today = new Date().toISOString().split('T')[0];

      const fullName = document.getElementById('full-name').value.trim();
      if (fullName.length < 2) { showError('full-name','err-full-name'); valid = false; } else clearError('full-name','err-full-name');

      const phone = document.getElementById('phone').value.trim();
      if (!phoneRegex.test(phone)) { showError('phone','err-phone'); valid = false; } else clearError('phone','err-phone');

      const email = document.getElementById('email').value.trim();
      if (!emailRegex.test(email)) { showError('email','err-email'); valid = false; } else clearError('email','err-email');

      const eventName = document.getElementById('event-name').value.trim();
      if (eventName.length < 3) { showError('event-name','err-event-name'); valid = false; } else clearError('event-name','err-event-name');

      const eventDate = document.getElementById('event-date').value;
      if (!eventDate || eventDate < today) { showError('event-date','err-event-date'); valid = false; } else clearError('event-date','err-event-date');

      const eventType = document.getElementById('event-type').value;
      if (!eventType) { showError('event-type','err-event-type'); valid = false; } else clearError('event-type','err-event-type');

      return valid;
    }

    function setFormState(state) {
      const btn = document.getElementById('submit-btn');
      const spinner = document.getElementById('submit-spinner');
      const text = document.getElementById('submit-text');
      const fields = document.querySelectorAll('.form-input, .form-select, .form-textarea');

      if (state === 'sending') {
        btn.disabled = true;
        spinner.style.display = 'block';
        text.textContent = 'שולח...';
        fields.forEach(f => f.disabled = true);
      } else if (state === 'default') {
        btn.disabled = false;
        spinner.style.display = 'none';
        text.textContent = 'שלח בקשה';
        fields.forEach(f => f.disabled = false);
      }
    }

    document.getElementById('booking-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      document.getElementById('form-success').style.display = 'none';
      document.getElementById('form-error').style.display = 'none';

      if (!validateForm()) return;

      setFormState('sending');

      try {
        const formData = new FormData(e.target);
        const res = await fetch('https://formspree.io/f/FORM_ID_HERE', {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' },
        });

        if (res.ok) {
          document.getElementById('booking-form').style.display = 'none';
          document.getElementById('form-success').style.display = 'block';
        } else {
          throw new Error('Server error');
        }
      } catch (err) {
        setFormState('default');
        document.getElementById('form-error').style.display = 'block';
      }
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Verify in browser**

- [ ] All 8 form fields render correctly
- [ ] Try submitting empty form — all required fields show red error messages
- [ ] Phone validation: `050-1234567` should pass, `abc` should fail
- [ ] Date field: past dates should not be selectable
- [ ] Submit button shows spinner + disabled state (will fail on Formspree with placeholder ID — expected)

- [ ] **Step 3: Commit**

```bash
git add contact.html
git commit -m "feat: contact page — booking form with client-side validation and Formspree AJAX"
```

---

## Task 11: 404 Page + `_redirects`

**Files:**
- Create: `404.html`
- Create: `_redirects`

- [ ] **Step 1: Write `404.html`**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>404 — הדף לא נמצא | Plug & Play</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <nav class="navbar" id="navbar" aria-label="ניווט ראשי">
    <ul class="navbar__links">
      <li><a href="index.html">בית</a></li>
      <li><a href="about.html">אודות</a></li>
      <li><a href="music.html">מוזיקה</a></li>
      <li><a href="gallery.html">גלריה</a></li>
      <li><a href="shows.html">הופעות</a></li>
      <li><a href="contact.html">צור קשר</a></li>
    </ul>
    <a href="index.html" class="navbar__logo">PLUG &amp; PLAY</a>
    <a href="contact.html" class="btn btn-primary navbar__cta desktop-only">הזמן הופעה</a>
    <button class="navbar__hamburger" id="hamburger" aria-label="פתח תפריט" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="navbar__overlay" id="nav-overlay"></div>
  <nav class="navbar__drawer" id="nav-drawer" aria-label="תפריט נייד">
    <button class="navbar__drawer-close" id="nav-close" aria-label="סגור תפריט">✕</button>
    <a href="index.html">בית</a>
    <a href="about.html">אודות</a>
    <a href="music.html">מוזיקה</a>
    <a href="gallery.html">גלריה</a>
    <a href="shows.html">הופעות</a>
    <a href="contact.html">צור קשר</a>
  </nav>

  <main>
    <div class="not-found">
      <h1>404</h1>
      <h2>הדף לא נמצא</h2>
      <p>הדף שחיפשת אינו קיים או הוסר.</p>
      <a href="index.html" class="btn btn-primary">חזרה לדף הבית</a>
    </div>
  </main>

  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__logo">PLUG &amp; PLAY</div>
        <p class="footer__desc">להקת רוק ישראלית. מוזיקה, אנרגיה, הופעות חיות.</p>
      </div>
      <div>
        <ul class="footer__nav">
          <li><a href="index.html">בית</a></li>
          <li><a href="about.html">אודות</a></li>
          <li><a href="music.html">מוזיקה</a></li>
          <li><a href="gallery.html">גלריה</a></li>
          <li><a href="shows.html">הופעות</a></li>
          <li><a href="contact.html">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <div class="footer__socials">
          <a href="#" class="footer__social-link" aria-label="Instagram" rel="noopener"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="footer__social-link" aria-label="Facebook" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="footer__social-link" aria-label="YouTube" rel="noopener"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="footer__social-link" aria-label="TikTok" rel="noopener"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="footer__copy">© 2026 Plug & Play. כל הזכויות שמורות.</p>
  </footer>

  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Write `_redirects`**

```
/* /404.html 404
```

- [ ] **Step 3: Verify in browser**

Open `404.html` directly:
- [ ] Large "404" in gold, "הדף לא נמצא" heading, back-to-home button

- [ ] **Step 4: Commit**

```bash
git add 404.html _redirects
git commit -m "feat: 404 page and Netlify _redirects"
```

---

## Task 12: JS Main (Navbar Scroll + Hamburger)

**Files:**
- Create: `js/main.js`

- [ ] **Step 1: Write `js/main.js`**

```js
// js/main.js — Navbar scroll behavior + hamburger menu
// Included on every page.

(function () {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('nav-drawer');
  const overlay = document.getElementById('nav-overlay');
  const closeBtn = document.getElementById('nav-close');

  // Navbar scroll: add .scrolled class when scrollY > 80
  function handleScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load

  // Hamburger: open drawer
  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  // Close drawer on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
})();
```

- [ ] **Step 2: Verify in browser**

Open `index.html`:
- [ ] Scroll down 80px — navbar background transitions from transparent to dark
- [ ] Scroll back up — navbar returns to transparent
- [ ] On mobile view (Chrome DevTools): hamburger button appears
- [ ] Click hamburger — drawer slides in from right
- [ ] Click overlay or ✕ — drawer closes
- [ ] Press ESC — drawer closes

- [ ] **Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: main.js — navbar scroll behavior and hamburger drawer"
```

---

## Task 13: Page-Specific CSS + Final Polish

**Files:**
- Modify: `css/pages.css`

- [ ] **Step 1: Write `css/pages.css`**

```css
/* css/pages.css — Page-specific styles */

/* About page — story grid stacks on mobile */
@media (max-width: 767px) {
  .about-story-grid {
    grid-template-columns: 1fr !important;
  }
  .about-story-grid > div:last-child {
    order: -1; /* image on top */
  }
}

/* Contact page — success/error message hide by default */
.form-message { display: none; }
.form-message.success,
.form-message.error { display: block; }

/* Shows page — section spacing */
.shows-section + .shows-section {
  border-top: 1px solid var(--color-secondary);
  padding-top: var(--spacing-xl);
  margin-top: var(--spacing-xl);
}
```

- [ ] **Step 2: Commit**

```bash
git add css/pages.css
git commit -m "feat: pages.css — page-specific overrides"
```

---

## Task 14: CLAUDE.md + Final Files

**Files:**
- Create: `CLAUDE.md`
- Create: `.gitignore`

- [ ] **Step 1: Write `CLAUDE.md`**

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
- js/main.js — navbar scroll (.scrolled class at 80px) + hamburger
- js/music.js — videos array (used by index.html + music.html)
- js/gallery.js — galleryItems array + filter + GLightbox init
- js/shows.js — shows array + render (used by index.html + shows.html)

## Placeholders to replace before launch
- YouTube video IDs: edit js/music.js — replace VIDEO_ID_HERE
- Form endpoint: edit contact.html — replace FORM_ID_HERE
- Social URLs: edit footer in each HTML file — replace href="#"
- Band photos: replace files in assets/images/
- Band story: replace [INSERT BAND STORY HERE] in about.html

## Content Management
- Add show: edit js/shows.js — add object to `shows` array
- Add gallery photo: save to assets/images/gallery/ + add to js/gallery.js
- Replace video: edit id field in js/music.js
```

- [ ] **Step 2: Write `.gitignore`**

```
.DS_Store
.superpowers/
*.log
node_modules/
```

- [ ] **Step 3: Commit everything**

```bash
git add CLAUDE.md .gitignore
git commit -m "feat: CLAUDE.md instructions and .gitignore"
```

---

## Task 15: Final Verification

- [ ] **Step 1: Open every page in browser and check for console errors**

```
index.html    — hero, shows strip, videos, footer
about.html    — story, 5 member cards with fallback circles
music.html    — video grid, channel banner
gallery.html  — filter bar, masonry grid, hover overlay
shows.html    — upcoming (or empty message), past section hidden
contact.html  — all 8 fields, validation, date min set
404.html      — 404 heading, back button
```

- [ ] **Step 2: Check RTL layout**

Every page: text reads right-to-left, nav items on correct sides, form fields aligned right.

- [ ] **Step 3: Check mobile (Chrome DevTools → iPhone 12 size)**

Every page:
- [ ] Hamburger visible, nav links hidden
- [ ] Content fits in single column
- [ ] Touch targets visually large enough
- [ ] No horizontal scrolling

- [ ] **Step 4: Final commit**

```bash
git status  # verify no uncommitted files
git log --oneline  # review all commits
```

- [ ] **Step 5: Commit if anything outstanding**

```bash
git add -A
git commit -m "feat: complete Plug & Play website v1.0"
```

---

## Post-Build Checklist (Before Launch)

These steps happen after real content is ready — not part of this plan:

1. Replace `hero-main.webp` / `hero-main.jpg` with real hero photo
2. Add member photos to `assets/images/members/`
3. Add gallery photos to `assets/images/gallery/` + update `gallery.js`
4. Replace `VIDEO_ID_HERE` in `js/music.js` with real YouTube IDs
5. Register on [formspree.io](https://formspree.io), replace `FORM_ID_HERE` in `contact.html`
6. Replace social `href="#"` with real URLs in all footers
7. Replace `[INSERT BAND STORY HERE]` in `about.html`
8. Add real shows to `js/shows.js`
9. Add `logo.svg` to `assets/`
10. Deploy to Netlify — drag and drop the project folder
