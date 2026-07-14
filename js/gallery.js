(function () {
  'use strict';

  // Gallery configuration - add your images here
  var galleryConfig = {
    images: [
      { src: 'images/gallery/dog1.jpg', alt: 'תספורת כלב 1' },
      { src: 'images/gallery/dog2.jpg', alt: 'תספורת כלב 2' },
      { src: 'images/gallery/dog3.jpg', alt: 'תספורת כלב 3' },
      { src: 'images/gallery/dog4.jpg', alt: 'תספורת כלב 4' },
      { src: 'images/gallery/dog5.jpg', alt: 'תספורת כלב 5' },
      { src: 'images/gallery/dog6.jpg', alt: 'תספורת כלב 6' },
      { src: 'images/gallery/dog7.jpg', alt: 'תספורת כלב 7' },
      { src: 'images/gallery/dog8.jpg', alt: 'תספורת כלב 8' },
      { src: 'images/gallery/dog9.jpg', alt: 'תספורת כלב 9' },
      { src: 'images/gallery/dog10.jpg', alt: 'תספורת כלב 10' },
      { src: 'images/gallery/dog11.jpg', alt: 'תספורת כלב 11' },
      { src: 'images/gallery/dog12.jpg', alt: 'תספורת כלב 12' },
      { src: 'images/gallery/dog13.jpg', alt: 'תספורת כלב 13' },
      { src: 'images/gallery/dog14.jpg', alt: 'תספורת כלב 14' }
    ]
  };

  var currentIndex = 0;
  var touchStartX = 0;
  var touchEndX = 0;
  var swipeThreshold = 50;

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
    images.forEach(function (img, index) {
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
        openLightbox(index);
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
    var prevBtn = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
    var nextBtn = lightbox ? lightbox.querySelector('.lightbox-next') : null;

    if (!lightbox) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        navigateLightbox(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        navigateLightbox(1);
      });
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(-1); // RTL: right = previous
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(1); // RTL: left = next
      }
    });

    // Touch/swipe support
    lightbox.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
  }

  function handleSwipe() {
    var diff = touchStartX - touchEndX;

    if (Math.abs(diff) < swipeThreshold) return;

    if (diff > 0) {
      // Swiped left (next in RTL)
      navigateLightbox(1);
    } else {
      // Swiped right (previous in RTL)
      navigateLightbox(-1);
    }
  }

  function navigateLightbox(direction) {
    var images = galleryConfig.images;
    if (!images || images.length === 0) return;

    currentIndex = currentIndex + direction;

    // Loop around
    if (currentIndex < 0) {
      currentIndex = images.length - 1;
    } else if (currentIndex >= images.length) {
      currentIndex = 0;
    }

    var lightboxImg = document.getElementById('lightbox-img');
    if (lightboxImg) {
      lightboxImg.src = images[currentIndex].src;
      lightboxImg.alt = images[currentIndex].alt || 'תמונה מוגדלת';
    }
  }

  function openLightbox(index) {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    if (!lightbox || !lightboxImg) return;

    currentIndex = index;
    var img = galleryConfig.images[currentIndex];

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || 'תמונה מוגדלת';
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
