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
