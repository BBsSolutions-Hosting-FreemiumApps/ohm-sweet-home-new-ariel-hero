/* ==========================================================================
   Ohm Sweet Home — main.js
   Nav (mobiel), scrollspy, header-schaduw, reveal-animaties,
   zacht ripple-effect op knoppen, formulieren.
   Multi-page: de scrollspy volgt alleen interne hash-links (#section);
   paginalinks ('/', '/team-experiences/', ...) slaat hij over.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Footer-jaar ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header: schaduw bij scrollen ---------- */
  var header = document.getElementById('siteHeader');
  function onScrollHeader() {
    if (window.scrollY > 8) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobiele navigatie ---------- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  function setMenu(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navMenu.classList.toggle('open', open);
  }
  navToggle.addEventListener('click', function () {
    setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
  });
  navMenu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) setMenu(false);
  });

  /* ---------- Scrollspy: actieve link in navigatie ---------- */
  /* Multi-page: alleen interne hash-links (#...) verwijzen naar secties op de
     eigen pagina; paginalinks houden hun actieve-status uit de HTML. */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = navLinks
    .map(function (link) {
      var href = link.getAttribute('href') || '';
      return (href.charAt(0) === '#' && href.length > 1) ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (link) {
          var linkHref = link.getAttribute('href') || '';
          if (linkHref.charAt(0) === '#' && linkHref.length > 1) {
            link.classList.toggle('active', linkHref === id);
            if (linkHref === id) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal-animaties bij scrollen ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Zacht ripple-effect op knoppen ---------- */
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      window.setTimeout(function () { ripple.remove(); }, 650);
    });
  });

  /* ---------- Formulieren (demo: client-side validatie + succesmelding) ---------- */
  document.querySelectorAll('.js-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var valid = true;
      form.querySelectorAll('input[required], textarea[required]').forEach(function (field) {
        var ok = field.checkValidity() && field.value.trim() !== '';
        field.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        var firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var success = form.querySelector('.form-success');
      if (success) success.hidden = false;
      form.reset();
      form.querySelectorAll('.invalid').forEach(function (f) { f.classList.remove('invalid'); });

      // Succesmelding na enkele seconden verbergen
      if (success) {
        window.setTimeout(function () { success.hidden = true; }, 8000);
      }
    });

    // Rode rand verwijderen zodra de gebruiker opnieuw typt
    form.addEventListener('input', function (e) {
      if (e.target.classList && e.target.classList.contains('invalid')) {
        if (e.target.checkValidity()) e.target.classList.remove('invalid');
      }
    });
  });

  /* ---------- Benefits: uitleg-popup (Team Experiences) ---------- */
  /* De vijf kaarten openen de uitleg-popup: klik ergens op de kaart,
     of gebruik Enter/Space of de kleine i-knop. */
  var benefitCards = Array.prototype.slice.call(document.querySelectorAll('.benefit-card'));
  var benefitModal = document.getElementById('benefitModal');
  var bModalTitle = document.getElementById('benefitModalTitle');
  var bModalText = document.getElementById('benefitModalText');
  var bLastFocus = null;

  function openBenefitModal(card) {
    var title = card.querySelector('h3');
    var text = card.querySelector('.benefit-text');
    if (title && bModalTitle) bModalTitle.textContent = title.innerText;
    if (text && bModalText) bModalText.textContent = text.textContent;
    bLastFocus = card;
    if (benefitModal) benefitModal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = benefitModal ? benefitModal.querySelector('.modal-close') : null;
    if (closeBtn) closeBtn.focus();
  }

  function closeBenefitModal() {
    if (benefitModal) benefitModal.hidden = true;
    document.body.style.overflow = '';
    if (bLastFocus && document.contains(bLastFocus)) bLastFocus.focus();
  }

  benefitCards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.benefit-info')) return;
      openBenefitModal(card);
    });
    card.addEventListener('keydown', function (e) {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBenefitModal(card);
      }
    });
  });

  document.querySelectorAll('.benefit-info').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var card = btn.closest('.benefit-card');
      if (card) openBenefitModal(card);
    });
  });

  if (benefitModal) {
    benefitModal.addEventListener('click', function (e) {
      if (e.target.closest('[data-benefit-close]')) closeBenefitModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !benefitModal.hidden) closeBenefitModal();
    });
  }

})();

/* ---------- Lightbox: foto's groter bekijken en delen ---------- */
/* Alle foto's op de site openen in een lightbox, behalve de logo's en
   de hero op de homepage. Deelknop deelt de foto-URL (navigator.share,
   anders klembord). Decoratieve foto's (aria-hidden) blijven muisklikbaar
   maar krijgen geen tabstop. Met vorige/volgende-knoppen (en pijltjestoetsen)
   blader je door alle foto's op de pagina; verborgen galerij-foto's
   (display: none) zijn meegenomen in die volgorde. */
(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll('img')).filter(function (img) {
    if (img.classList.contains('brand-logo')) return false;
    /* Kleine foto onder elke benefit-kaart overslaan: tikken opent via
       data-open-photo de grote foto, zodat de slideshow geen dubbele foto's bevat */
    if (img.closest('.benefit-photo')) return false;
    /* Homepage-hero overslaan */
    if (img.closest('.hero-banner-media')) return false;
    return true;
  });
  if (imgs.length === 0) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML =
    '<div class="lightbox-backdrop" data-lightbox-close></div>' +
    '<figure class="lightbox-card">' +
      '<img class="lightbox-img" alt="" draggable="false">' +
      '<figcaption class="lightbox-caption"></figcaption>' +
      '<div class="lightbox-actions">' +
        '<button type="button" class="lightbox-share" aria-label="Share this photo">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Share' +
        '</button>' +
        '<span class="lightbox-hint" role="status">Link copied</span>' +
      '</div>' +
    '</figure>' +
    '<button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous photo">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '</button>' +
    '<button type="button" class="lightbox-nav lightbox-next" aria-label="Next photo">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '</button>' +
    '<button type="button" class="lightbox-close" data-lightbox-close aria-label="Close photo viewer">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
    '</button>';
  document.body.appendChild(box);

  var lbImg = box.querySelector('.lightbox-img');
  var lbCaption = box.querySelector('.lightbox-caption');
  var shareBtn = box.querySelector('.lightbox-share');
  var hint = box.querySelector('.lightbox-hint');
  var closeBtn = box.querySelector('.lightbox-close');
  var prevBtn = box.querySelector('.lightbox-prev');
  var nextBtn = box.querySelector('.lightbox-next');
  var lastFocus = null;
  var currentImg = null;
  var currentIdx = -1;
  var hintTimer = null;

  /* Bij minder dan twee foto's op de pagina geen navigatieknoppen tonen */
  if (imgs.length < 2) {
    prevBtn.hidden = true;
    nextBtn.hidden = true;
  }

  function showPhoto(i) {
    var wrapped = (i + imgs.length) % imgs.length;
    currentImg = imgs[wrapped];
    currentIdx = wrapped;
    lbImg.src = currentImg.currentSrc || currentImg.src;
    lbImg.alt = currentImg.alt || '';
    lbCaption.textContent = currentImg.alt || '';
  }

  function openLightbox(img) {
    hint.classList.remove('is-visible');
    lastFocus = img;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    showPhoto(imgs.indexOf(img));
    closeBtn.focus();
  }

  function stepPhoto(dir) {
    if (!currentImg) return;
    hint.classList.remove('is-visible');
    showPhoto(currentIdx + dir);
  }

  function closeLightbox() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    currentImg = null;
  }

  function sharePhoto() {
    if (!currentImg) return;
    var url = new URL(currentImg.currentSrc || currentImg.src, window.location.href).href;
    if (navigator.share) {
      navigator.share({ title: document.title, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        hint.classList.add('is-visible');
        if (hintTimer) window.clearTimeout(hintTimer);
        hintTimer = window.setTimeout(function () { hint.classList.remove('is-visible'); }, 2500);
      }).catch(function () {});
    }
  }

  imgs.forEach(function (img) {
    var decorative = img.getAttribute('aria-hidden') === 'true' || !img.getAttribute('alt');
    img.setAttribute('data-lightbox', '');
    if (!decorative) {
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'View photo: ' + img.getAttribute('alt'));
    }
    img.addEventListener('click', function () { openLightbox(img); });
    if (!decorative) {
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(img);
        }
      });
    }
  });

  /* Openers zoals het plusje: openen een specifieke (evt. verborgen) foto */
  Array.prototype.slice.call(document.querySelectorAll('[data-open-photo]')).forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.stopPropagation(); /* voorkom dat de benefit-kaart eronder ook de popup opent */
      var target = document.querySelector(el.getAttribute('data-open-photo'));
      if (target && imgs.indexOf(target) !== -1) {
        openLightbox(target);
        lastFocus = el; /* focus keert terug naar de knop, niet naar de verborgen foto */
      }
    });
  });

  box.addEventListener('click', function (e) {
    if (e.target.closest('[data-lightbox-close]')) closeLightbox();
  });
  shareBtn.addEventListener('click', sharePhoto);
  prevBtn.addEventListener('click', function () { stepPhoto(-1); });
  nextBtn.addEventListener('click', function () { stepPhoto(1); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepPhoto(-1);
    else if (e.key === 'ArrowRight') stepPhoto(1);
  });

  /* Slepen/vegen in de lightbox: muis, trackpad en vinger naar vorige/volgende */
  var dragX = null;
  box.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button')) return;
    dragX = e.clientX;
  });
  box.addEventListener('pointermove', function (e) {
    if (dragX === null) return;
    var dx = e.clientX - dragX;
    if (dx < -64) { dragX = null; stepPhoto(1); }
    else if (dx > 64) { dragX = null; stepPhoto(-1); }
  });
  box.addEventListener('pointerup', function () { dragX = null; });
  box.addEventListener('pointercancel', function () { dragX = null; });
  box.addEventListener('pointerleave', function () { dragX = null; });

  /* Trackpad: horizontaal scrollen (deltaX) bladert ook door de foto's */
  var wheelX = 0;
  box.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      wheelX += e.deltaX;
      if (wheelX < -120) { wheelX = 0; stepPhoto(1); }
      else if (wheelX > 120) { wheelX = 0; stepPhoto(-1); }
    }
  }, { passive: false });
})();

/* ---------- Mobiele galerij-carrousels: puntjes-indicator ---------- */
/* Onder de swipe-galerij (.events-gallery, alleen zichtbaar op kleine
   schermen): dots die meelopen met het vegen en klikbaar naar de betreffende
   foto springen. De team-galerij is op mobiel geen carrousel meer (foto onder
   elke kaart), dus de dots daar blijven verborgen via CSS. */
(function () {
  Array.prototype.slice.call(document.querySelectorAll('.events-gallery, .impressions-gallery')).forEach(function (gallery) {
    var slides = Array.prototype.slice.call(gallery.querySelectorAll('img:not([hidden])'));
    if (slides.length < 2) return;

    var dotsWrap = document.createElement('div');
    dotsWrap.className = 'gallery-dots';
    slides.forEach(function (slide, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'gallery-dot';
      dot.setAttribute('aria-label', 'Go to photo ' + (i + 1));
      dot.addEventListener('click', function () {
        gallery.scrollTo({ left: i * gallery.clientWidth, behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
    });
    gallery.parentNode.appendChild(dotsWrap);

    var dots = Array.prototype.slice.call(dotsWrap.children);
    function updateDots() {
      var w = gallery.clientWidth;
      if (!w) return;
      var i = Math.min(slides.length - 1, Math.max(0, Math.round(gallery.scrollLeft / w)));
      dots.forEach(function (d, j) { d.classList.toggle('is-active', j === i); });
    }
    gallery.addEventListener('scroll', function () {
      window.requestAnimationFrame(updateDots);
    }, { passive: true });
    updateDots();
  });
})();

/* ---------- Video's: pas afspeelbaar als het bestand bestaat ---------- */
/* Videokaarten tonen eerst een poster met 'Video coming soon'. Zodra het
   mp4-bestand op zijn plek staat, verschijnen de controls vanzelf. */
(function () {
  Array.prototype.slice.call(document.querySelectorAll('video[data-video-check]')).forEach(function (video) {
    var source = video.querySelector('source');
    var src = source ? source.getAttribute('src') : video.getAttribute('src');
    var card = video.closest('.video-card');
    if (!src || !card) return;
    fetch(src, { method: 'HEAD' }).then(function (res) {
      if (res.ok) {
        video.controls = true;
        card.classList.remove('is-pending');
      } else {
        card.classList.add('is-pending');
      }
    }).catch(function () {
      card.classList.add('is-pending');
    });
  });
})();
