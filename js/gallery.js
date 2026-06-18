(function () {
  'use strict';

  // Gallery configuration - add your images here
  var galleryConfig = {
    images: [
      { src: 'images/gallery/dog1.jpg', alt: 'תספורת כלב' }
    ]
  };

  document.addEventListener('DOMContentLoaded', initGallery);

  function initGallery() {
    loadImages();
    setupLightbox();
  }

  function loadImages() {
    var grid = document.getElementById('gallery-grid');
    var message = document.getElementById('gallery-message');
    if (!grid) return;

    var images = galleryConfig.images;
    if (!images || images.length === 0) {
      showMessage(message, 'אין תמונות להצגה כרגע');
      return;
    }
    renderImages(grid, images);
  }

  function renderImages(grid, images) {
    images.forEach(function (img) {
      var item = document.createElement('div');
      item.className = 'gallery-item';

      var imgEl = document.createElement('img');
      imgEl.src = img.src;
      imgEl.alt = img.alt || 'תמונה מהגלריה';
      imgEl.loading = 'lazy';

      imgEl.addEventListener('error', function () {
        item.style.display = 'none';
      });

      imgEl.addEventListener('click', function () {
        openLightbox(img.src, img.alt);
      });

      item.appendChild(imgEl);
      grid.appendChild(item);
    });
  }

  function showMessage(messageEl, text) {
    if (!messageEl) return;
    messageEl.textContent = text;
    messageEl.hidden = false;
  }

  function setupLightbox() {
    var lightbox = document.getElementById('lightbox');
    var closeBtn = lightbox ? lightbox.querySelector('.lightbox-close') : null;

    if (!lightbox) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  function openLightbox(imageSrc, altText) {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    if (!lightbox || !lightboxImg) return;

    lightboxImg.src = imageSrc;
    lightboxImg.alt = altText || 'תמונה מוגדלת';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
  }

  function closeLightbox() {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  // Expose for testing
  if (typeof window !== 'undefined') {
    window.initGallery = initGallery;
    window.openLightbox = openLightbox;
    window.closeLightbox = closeLightbox;
  }
})();
