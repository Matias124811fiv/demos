/* Interfaz común a todas las páginas: header según el scroll, burbuja de WhatsApp, menú móvil y animación de entrada. */
(function(){
  'use strict';
  var $ = function(s, c){ return (c || document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ── Header y CTA móvil según el scroll ── */
  var header = $('#cabecera');
  var mobileCta = $('#mobileCta');
  var waFloat = $('.wa-float');
  var searchCard = $('.search-card');
  function onScroll(){
    var y = window.scrollY || window.pageYOffset;
    /* La burbuja de WhatsApp se aparta si el buscador está justo debajo (evita tapar los campos) */
    if (waFloat && searchCard){
      var b = waFloat.getBoundingClientRect();
      var s = searchCard.getBoundingClientRect();
      var covered = s.left < b.right && s.right > b.left && s.top < b.bottom && s.bottom > b.top;
      waFloat.classList.toggle('is-tucked', covered);
    }
    header.classList.toggle('is-scrolled', y > 24);
    if (mobileCta) mobileCta.classList.toggle('is-visible', y > Math.max(420, window.innerHeight * 0.62));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ── Menú móvil ── */
  var burger = $('#burger');
  var menu = $('#mobileMenu');
  function setMenu(open){
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function(){ setMenu(!menu.classList.contains('is-open')); });
  $('#menuClose').addEventListener('click', function(){ setMenu(false); });
  $$('[data-menu-link]', menu).forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
  });

  /* ── Animación de entrada ── */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('is-visible'); });
  }
})();
