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
