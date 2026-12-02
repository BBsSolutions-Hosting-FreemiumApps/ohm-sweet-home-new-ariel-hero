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

  /* ---------- Benefits: selectiekaarten + uitleg-popup (Team Experiences) ---------- */
  /* De vijf kaarten werken als toggles (gouden vinkje verschijnt pas bij selectie, aria-pressed).
     De teller-badge naast de sectietitel selecteert/deselecteert de hele sectie.
     De kleine i-knop per kaart opent de uitleg-popup. */
  var benefitCards = Array.prototype.slice.call(document.querySelectorAll('.benefit-card'));
  var benefitsCounter = document.getElementById('benefitsCounter');
  var benefitModal = document.getElementById('benefitModal');
  var bModalTitle = document.getElementById('benefitModalTitle');
  var bModalText = document.getElementById('benefitModalText');
  var bLastFocus = null;

  function setBenefitSelected(card, selected) {
    card.classList.toggle('is-selected', selected);
    card.setAttribute('aria-pressed', String(selected));
  }

  function updateBenefitsCounter() {
    if (!benefitsCounter) return;
    var total = benefitCards.length;
    var selected = 0;
    benefitCards.forEach(function (c) {
      if (c.classList.contains('is-selected')) selected += 1;
    });
    var full = total > 0 && selected === total;
    benefitsCounter.textContent = selected + '/' + total;
    benefitsCounter.classList.toggle('is-full', full);
    benefitsCounter.setAttribute('aria-pressed', String(full));
    benefitsCounter.setAttribute('aria-label', full ? 'Deselect all benefits' : 'Select all benefits');
  }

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
      setBenefitSelected(card, !card.classList.contains('is-selected'));
      updateBenefitsCounter();
    });
    card.addEventListener('keydown', function (e) {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setBenefitSelected(card, !card.classList.contains('is-selected'));
        updateBenefitsCounter();
      }
    });
  });

  if (benefitsCounter) {
    benefitsCounter.addEventListener('click', function () {
      var full = benefitCards.length > 0 && benefitCards.every(function (c) {
        return c.classList.contains('is-selected');
      });
      benefitCards.forEach(function (c) { setBenefitSelected(c, !full); });
      updateBenefitsCounter();
    });
  }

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

  updateBenefitsCounter();
})();
