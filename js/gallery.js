(function () {
  'use strict';

  // Gallery configuration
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
  var isLightboxOpen = false;
  var touchStartX = 0;
  var touchStartY = 0;
  var touchMoved = false;
  var swipeThreshold = 40;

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
      imgEl.setAttribute('draggable', 'false');

      imgEl.addEventListener('error', function () {
        item.style.display = 'none';
      });

      // Use touchend for iOS compatibility (avoids 300ms delay)
      var tapped = false;
      imgEl.addEventListener('touchend', function (e) {
        if (!touchMoved) {
          e.preventDefault();
          openLightbox(index);
        }
      });

      imgEl.addEventListener('touchstart', function () {
        touchMoved = false;
      }, { passive: true });

      imgEl.addEventListener('touchmove', function () {
        touchMoved = true;
      }, { passive: true });

      imgEl.addEventListener('click', function (e) {
        // Desktop fallback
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
    if (!lightbox) return;

    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-prev');
    var nextBtn = lightbox.querySelector('.lightbox-next');
    var lightboxImg = document.getElementById('lightbox-img');

    // Close button
    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
      closeBtn.addEventListener('touchend', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeLightbox();
      });
    }

    // Previous button
    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        navigateLightbox(-1);
      });
      prevBtn.addEventListener('touchend', function (e) {
        e.preventDefault();
        e.stopPropagation();
        navigateLightbox(-1);
      });
    }

    // Next button
    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        navigateLightbox(1);
      });
      nextBtn.addEventListener('touchend', function (e) {
        e.preventDefault();
        e.stopPropagation();
        navigateLightbox(1);
      });
    }

    // Close on background click
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (!isLightboxOpen) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(-1);
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(1);
      }
    });

    // Swipe support on the lightbox image and background
    var swipeStartX = 0;
    var swipeStartY = 0;
    var isSwiping = false;

    lightbox.addEventListener('touchstart', function (e) {
      // Only track swipe on image or background, not on buttons
      var target = e.target;
      if (target === prevBtn || target === nextBtn || target === closeBtn) return;

      swipeStartX = e.touches[0].clientX;
      swipeStartY = e.touches[0].clientY;
      isSwiping = true;
    }, { passive: true });

    lightbox.addEventListener('touchmove', function (e) {
      if (!isSwiping) return;
      // Prevent page scroll while swiping in lightbox
      e.preventDefault();
    }, { passive: false });

    lightbox.addEventListener('touchend', function (e) {
      if (!isSwiping) return;
      isSwiping = false;

      var target = e.target;
      if (target === prevBtn || target === nextBtn || target === closeBtn) return;

      var swipeEndX = e.changedTouches[0].clientX;
      var swipeEndY = e.changedTouches[0].clientY;
      var diffX = swipeStartX - swipeEndX;
      var diffY = swipeStartY - swipeEndY;

      // Only handle horizontal swipes (ignore vertical)
      if (Math.abs(diffX) < swipeThreshold || Math.abs(diffY) > Math.abs(diffX)) {
        return;
      }

      if (diffX > 0) {
        // Swiped left -> next
        navigateLightbox(1);
      } else {
        // Swiped right -> previous
        navigateLightbox(-1);
      }
    }, { passive: true });
  }

  function navigateLightbox(direction) {
    var images = galleryConfig.images;
    if (!images || images.length === 0) return;

    currentIndex = currentIndex + direction;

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
    lightbox.style.display = 'flex';
    isLightboxOpen = true;
    document.body.style.overflow = 'hidden';
    // Prevent iOS Safari bounce/scroll
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
  }

  function closeLightbox() {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    lightbox.hidden = true;
    lightbox.style.display = 'none';
    isLightboxOpen = false;
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
  }

  // Expose for testing
  if (typeof window !== 'undefined') {
    window.initGallery = initGallery;
    window.openLightbox = openLightbox;
    window.closeLightbox = closeLightbox;
  }
})();
