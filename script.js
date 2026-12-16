/* ============================================================
   SedergSoft · Software studio — Portafolio
   Interacciones: menú, animaciones, carrusel, FAQ y formulario
   ============================================================ */

(function () {
  'use strict';

  var WHATSAPP = '79855091219';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Año actual ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Header: sombra al hacer scroll ---------- */
  var header = document.getElementById('header');
  var lastScroll = -1;

  function onScrollHeader() {
    var y = window.scrollY || window.pageYOffset;
    if (!header) return;
    if (y > 8 && lastScroll <= 8) header.classList.add('is-scrolled');
    if (y <= 8 && lastScroll > 8) header.classList.remove('is-scrolled');
    lastScroll = y;
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Menú móvil ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function getLang() { return (window.__sedergLang) || 'es'; }
  function burgerLabel(open) {
    var l = getLang();
    if (open) return l === 'ru' ? 'Закрыть меню' : (l === 'en' ? 'Close menu' : 'Cerrar menú');
    return l === 'ru' ? 'Открыть меню' : (l === 'en' ? 'Open menu' : 'Abrir menú');
  }

  function closeMenu() {
    if (!header || !burger || !nav) return;
    header.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', burgerLabel(false));
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      header.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', burgerLabel(open));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('click', function (event) {
      if (!header.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Navegación activa ---------- */
  var sectionIds = ['inicio', 'servicios', 'ia', 'tarifas', 'proyectos', 'proceso', 'faq'];
  var navLinks = {};
  sectionIds.forEach(function (id) {
    var link = document.querySelector('.nav > a[href="#' + id + '"]');
    if (link) navLinks[id] = link;
  });

  function updateActiveNav() {
    var current = 'inicio';
    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (!section) return;
      var top = section.getBoundingClientRect().top;
      if (top <= 150) current = id;
      if (id === 'inicio' && top > 150) current = '';
    });
    Object.keys(navLinks).forEach(function (id) {
      navLinks[id].classList.toggle('is-active', id === current);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- Animaciones de entrada ---------- */
  var revealSelector = [
    '.hero__copy',
    '.hero__visual',
    '.trust-strip',
    '.section-head',
    '.session-head',
    '.service-card',
    '.journey__step',
    '.price-card',
    '.pricing__promo',
    '.pricing__care',
    '.project-card',
    '.process-step',
    '.included-card',
    '.why-card',
    '.stack-strip',
    '.cta__copy',
    '.form-card',
    '.faq-list details',
    '.final-cta__inner > div'
  ].join(',');

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(revealSelector));

  if (!reduceMotion && 'IntersectionObserver' in window) {
    revealItems.forEach(function (el, index) {
      el.classList.add('reveal');
      el.style.transitionDelay = (index % 4) * 55 + 'ms';
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Carrusel de proyectos ---------- */
  var track = document.getElementById('portfolio-track');
  var prevBtn = document.getElementById('portfolio-prev');
  var nextBtn = document.getElementById('portfolio-next');
  var dotsWrap = document.getElementById('portfolio-dots');

  if (track && prevBtn && nextBtn) {
    var cards = Array.prototype.slice.call(track.querySelectorAll('.project-card'));
    var dots = [];

    function cardStep() {
      if (cards.length < 2) return track.clientWidth;
      return cards[1].offsetLeft - cards[0].offsetLeft;
    }

    function currentIndex() {
      var step = cardStep();
      if (!step) return 0;
      return Math.round(track.scrollLeft / step);
    }

    var controls = prevBtn.parentElement;

    function updateCarousel() {
      var maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
      if (controls) controls.classList.toggle('is-hidden', maxScroll <= 2);

      var index = Math.max(0, Math.min(cards.length - 1, currentIndex()));
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    }

    function scrollToIndex(index) {
      index = Math.max(0, Math.min(cards.length - 1, index));
      track.scrollTo({ left: index * cardStep(), behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    if (dotsWrap) {
      cards.forEach(function (_, index) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Ir al proyecto ' + (index + 1));
        dot.addEventListener('click', function () { scrollToIndex(index); });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    prevBtn.addEventListener('click', function () {
      scrollToIndex(Math.round(track.scrollLeft / cardStep()) - 1);
    });
    nextBtn.addEventListener('click', function () {
      scrollToIndex(Math.round(track.scrollLeft / cardStep()) + 1);
    });

    track.addEventListener('scroll', function () {
      window.requestAnimationFrame(updateCarousel);
    }, { passive: true });

    track.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextBtn.click();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevBtn.click();
      }
    });

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }

  /* ---------- FAQ: una respuesta abierta a la vez ---------- */
  var faqItems = document.querySelectorAll('.faq-list details');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Formulario -> WhatsApp ---------- */
  var form = document.getElementById('project-form');
  var status = document.getElementById('form-status');

  if (form) {
    var fields = {
      nombre: document.getElementById('nombre'),
      contacto: document.getElementById('contacto-cliente'),
      mensaje: document.getElementById('mensaje'),
      consent: document.getElementById('consent')
    };

    function errorFor(name) {
      return form.querySelector('[data-error-for="' + name + '"]');
    }

    function setError(name, message) {
      var input = fields[name];
      var box = errorFor(name);
      if (input && input.closest('.field')) input.closest('.field').classList.add('has-error');
      if (box) box.textContent = message || '';
    }

    function clearError(name) {
      var input = fields[name];
      var box = errorFor(name);
      if (input && input.closest('.field')) input.closest('.field').classList.remove('has-error');
      if (box) box.textContent = '';
    }

    Object.keys(fields).forEach(function (name) {
      var input = fields[name];
      if (!input) return;
      var eventName = input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventName, function () { clearError(name); });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (status) status.classList.remove('is-error');

      Object.keys(fields).forEach(clearError);

      var nombre = fields.nombre.value.trim();
      var contacto = fields.contacto.value.trim();
      var tipo = document.getElementById('tipo').value;
      var mensaje = fields.mensaje.value.trim();
      var valid = true;

      var tr = function (k, fallback) { return (window.SEDERG_I18N && window.SEDERG_I18N.t(k, getLang())) || fallback; };

      if (nombre.length < 2) {
        setError('nombre', tr('ct.errName', 'Escriba su nombre para saber con quién hablo.'));
        valid = false;
      }
      if (contacto.length < 5) {
        setError('contacto', tr('ct.errContact', 'Deje un WhatsApp o un email donde pueda responderle.'));
        valid = false;
      }
      if (mensaje.length < 10) {
        setError('mensaje', tr('ct.errMsg', 'Cuénteme un poco más: al menos una frase sobre su proyecto.'));
        valid = false;
      }
      if (!fields.consent.checked) {
        setError('consent', tr('ct.errConsent', 'Necesito su consentimiento para responderle.'));
        valid = false;
      }

      if (!valid) {
        if (status) {
          status.textContent = tr('ct.errForm', 'Revise los campos marcados antes de enviar.');
          status.classList.add('is-error');
        }
        var firstError = form.querySelector('.has-error input, .has-error textarea, .has-error select');
        if (firstError) firstError.focus();
        return;
      }

      var text = [
        'Hola SEDERG, quiero cotizar un sitio web.',
        '',
        'Nombre: ' + nombre,
        'Contacto: ' + contacto,
        'Tipo de proyecto: ' + (tipo || 'Por definir'),
        'Idea: ' + mensaje,
        '',
        'Enviado desde el portafolio web.'
      ].join('\n');

      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
      var tr2 = function (k, fallback) { return (window.SEDERG_I18N && window.SEDERG_I18N.t(k, getLang())) || fallback; };
      if (status) status.textContent = tr2('ct.opening', 'Abriendo WhatsApp con su mensaje… Si no se abre, escríbame directamente al +7 985 509-12-19.');

      var opened = window.open(url, '_blank', 'noopener');
      if (!opened) window.location.href = url;
    });
  }
})();
