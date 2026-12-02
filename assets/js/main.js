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
    if (window.innerWidth > 860) setMenu(false);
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

  /* ---------- Benefit-popup (Team Experiences) ---------- */
  /* De vijf benefit-blokken tonen alleen icoon + titel; bij klik (of Enter/Space)
     opent een modal met de uitleg. Sluiten via kruis, backdrop of Escape. */
  var benefitModal = document.getElementById('benefitModal');
  if (benefitModal) {
    var bModalTitle = document.getElementById('benefitModalTitle');
    var bModalText = document.getElementById('benefitModalText');
    var bLastCard = null;

    function openBenefitModal(card) {
      var title = card.querySelector('h3');
      var text = card.querySelector('.benefit-text');
      if (title) bModalTitle.textContent = title.textContent;
      if (text) bModalText.textContent = text.textContent;
      bLastCard = card;
      benefitModal.hidden = false;
      document.body.style.overflow = 'hidden';
      var closeBtn = benefitModal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    }

    function closeBenefitModal() {
      benefitModal.hidden = true;
      document.body.style.overflow = '';
      if (bLastCard && document.contains(bLastCard)) bLastCard.focus();
    }

    document.querySelectorAll('.benefit-card').forEach(function (card) {
      card.addEventListener('click', function () { openBenefitModal(card); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openBenefitModal(card);
        }
      });
    });

    benefitModal.addEventListener('click', function (e) {
      if (e.target.closest('[data-benefit-close]')) closeBenefitModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !benefitModal.hidden) closeBenefitModal();
    });
  }
})();
