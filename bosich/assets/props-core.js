/* Datos, tarjetas, filtros y ficha de propiedad: lógica compartida por index.html y propiedades/index.html.
   Cada página define antes window.PROPS_CFG = { fotosBase, fotoFallback, soloDestacadas, leerURL, modoBuscador, urlPropiedades }.
   Los avisos salen de window.PROPIEDADES (propiedades.js). */
(function(){
  'use strict';

  var CFG = window.PROPS_CFG || {};
  var $ = function(s, c){ return (c || document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ── Datos de propiedades: todo sale de window.PROPIEDADES (propiedades.js) ── */
  var WA_NUMERO = '54911XXXXXXXX';                 /* Único lugar con el número de WhatsApp de todo el sitio */
  var FOTOS_BASE = CFG.fotosBase || '../';                         /* ruta base hasta fotos/ (index.html: './', propiedades/index.html: '../'); "carpeta" es relativa a la raíz del sitio */
  var FOTO_FALLBACK = CFG.fotoFallback || 'assets/prop-interior.jpg'; /* Solo si un ítem no trae "carpeta" */
  var TODOS = Array.isArray(window.PROPIEDADES) ? window.PROPIEDADES.slice() : [];   /* catálogo completo */
  var DATOS = CFG.soloDestacadas ? TODOS.filter(function(it){ return it.destacada === true; }) : TODOS.slice();   /* lo que lista esta página */
  var grid = $('#propsGrid');
  var chipsBox = $('.chips');
  var opBox = $('#opToggle');
  var selOperacion = $('#f-operacion');
  var selBarrio = $('#f-barrio');
  var selTBarrio = $('#t-barrio');
  var selAmb = $('#f-amb');
  var selPrecio = $('#f-precio');
  var countEl = $('#resultCount');
  var empty = $('#emptyState');
  var state = { operacion: 'todos', barrio: 'todos', amb: 'todos', precio: 'todos' };

  function sinDato(v){ return v === null || v === undefined || v === '' || (typeof v === 'number' && !isFinite(v)); }
  function num(v){
    if (sinDato(v) || typeof v === 'boolean') return null;
    var n;
    if (typeof v === 'number') n = v;
    else {
      var s = String(v).trim();
      if (s.indexOf(',') !== -1) s = s.replace(/\./g, '').replace(',', '.');
      n = parseFloat(s);
    }
    return isFinite(n) ? n : null;
  }
  function fmtNum(v){ var n = num(v); return n === null ? '' : n.toLocaleString('es-AR', { maximumFractionDigits: 2 }); }
  function txt(v){ return sinDato(v) ? '' : String(v); }
  function plural(n, uno, varios){ return n + ' ' + (n === 1 ? uno : varios); }
  function capitalizar(s){ s = txt(s); return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
  function si(v){
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v > 0;
    var s = txt(v).toLowerCase();
    return s === 'si' || s === 'sí' || s === 'true' || s === '1' || s === 'yes';
  }
  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;';
    });
  }
  function waLink(texto){ return 'https://wa.me/' + WA_NUMERO + '?text=' + encodeURIComponent(texto); }
  function precioTexto(item){
    var n = num(item.precio);
    if (n === null) return '';
    var mon = txt(item.moneda).toUpperCase();
    return (mon === 'USD' ? 'USD ' : (mon ? '$ ' : '')) + n.toLocaleString('es-AR');
  }
  function locDe(item){
    var b = txt(item.barrio), d = txt(item.direccion);
    return b && d ? b + ' · ' + d : (b || d);
  }
  function cocheraTxt(item){
    var c = item.cochera;
    if (sinDato(c)) return '';
    if (typeof c === 'boolean') return c ? 'Cochera' : '';
    var n = num(c);
    if (n !== null) return n > 0 ? (n === 1 ? 'Cochera' : plural(n, 'cochera', 'cocheras')) : '';
    return si(c) ? 'Cochera' : '';
  }
  function waDe(item){
    var w = txt(item.wa);
    if (w) return /^https?:\/\//i.test(w) ? w.replace(/(wa\.me\/)[^?]*/, '$1' + WA_NUMERO) : waLink(w);
    var barrio = txt(item.barrio), precio = precioTexto(item);
    return waLink('Hola! Me interesa la propiedad' + (barrio ? ' en ' + barrio : '') + (precio ? ' (' + precio + ')' : '') + '. ¿Sigue disponible?');
  }

  /* El número de WhatsApp se aplica a todos los links de la página desde un solo lugar.
     Los links "tel:" quedan con el número que trae cada uno en el HTML. */
  $$('a[href]').forEach(function(a){
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me/') !== -1) a.setAttribute('href', href.replace(/(wa\.me\/)[^?]*/, '$1' + WA_NUMERO));
  });

  /* ── Tarjetas generadas desde window.PROPIEDADES ── */
  function featsDe(item){
    var out = [];
    var amb = num(item.ambientes); if (amb !== null) out.push({ ico: 'i-house', txt: amb + ' amb.' });
    var m2 = num(item.m2); if (m2 !== null) out.push({ ico: 'i-area', txt: fmtNum(m2) + ' m²' });
    var ban = num(item.banios); if (ban !== null) out.push({ ico: 'i-bath', txt: ban === 1 ? '1 baño' : ban + ' baños' });
    if (si(item.apto_credito)) out.push({ ico: 'i-check', txt: 'Apto crédito' });
    var coc = cocheraTxt(item); if (coc) out.push({ ico: 'i-check', txt: coc });
    var exp = num(item.expensas); if (exp !== null && exp > 0) out.push({ ico: 'i-check', txt: 'Expensas $' + exp.toLocaleString('es-AR') });
    return out;
  }
  function altDe(item){
    var titulo = txt(item.titulo), barrio = txt(item.barrio);
    var op = (txt(item.operacion) || 'venta') === 'alquiler' ? 'alquiler' : 'venta';
    return titulo || ('Propiedad en ' + op + (barrio ? ' en ' + barrio : '') + ', Buenos Aires');
  }
  function tarjetaEl(item, i){
    var id = txt(item.id), carpeta = txt(item.carpeta), titulo = txt(item.titulo), badge = txt(item.badge), loc = locDe(item);
    var precio = precioTexto(item), feats = featsDe(item), w = num(item.w), h = num(item.h);
    var tags = Array.isArray(item.tags) ? item.tags.map(txt).filter(function(t){ return t !== ''; }) : [];
    var src = carpeta ? FOTOS_BASE + carpeta + '/01.jpg' : FOTO_FALLBACK;
    var html = '<div class="prop-media">' +
      '<img src="' + esc(src) + '" alt="' + esc(altDe(item)) + '"' + (w && h ? ' width="' + w + '" height="' + h + '"' : '') + ' loading="lazy" decoding="async">' +
      (badge ? '<span class="prop-badge is-brand">' + esc(badge) + '</span>' : '') +
      '<span class="prop-op">' + ((txt(item.operacion) || 'venta') === 'alquiler' ? 'En alquiler' : 'En venta') + '</span>' +
      (precio ? '<span class="prop-price">' + esc(precio) + '</span>' : '') +
    '</div><div class="prop-body">' +
      (loc ? '<p class="prop-loc"><svg aria-hidden="true"><use href="#i-pin"></use></svg>' + esc(loc) + '</p>' : '') +
      (titulo ? '<h3 class="prop-title">' + esc(titulo) + '</h3>' : '') +
      (feats.length ? '<ul class="prop-feats">' + feats.map(function(f){
        return '<li><svg aria-hidden="true"><use href="#' + f.ico + '"></use></svg>' + esc(f.txt) + '</li>';
      }).join('') + '</ul>' : '') +
      (tags.length ? '<div class="prop-tags">' + tags.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      '<div class="prop-actions">' +
        '<a class="btn btn-primary btn-sm" href="' + esc(waDe(item)) + '" target="_blank" rel="noopener" aria-label="Consultar por WhatsApp: ' + esc(altDe(item)) + (loc ? ' — ' + esc(loc) : '') + '">Consultar</a>' +
        '<button class="btn btn-outline btn-sm" type="button" data-open="' + esc(id) + '" aria-haspopup="dialog">Ver ficha</button>' +
      '</div>' +
    '</div>';
    var art = document.createElement('article');
    art.className = 'prop-card reveal';
    art.setAttribute('data-id', id);
    art.setAttribute('data-barrio', txt(item.barrio_slug));
    art.setAttribute('data-operacion', (txt(item.operacion) || 'venta') === 'alquiler' ? 'alquiler' : 'venta');
    art.setAttribute('data-moneda', txt(item.moneda).toUpperCase());
    art.setAttribute('data-ambientes', num(item.ambientes) === null ? '0' : String(num(item.ambientes)));
    art.setAttribute('data-precio', num(item.precio) === null ? '0' : String(num(item.precio)));
    if (i % 3) art.setAttribute('data-delay', String(i % 3));
    art.innerHTML = html;
    return art;
  }
  function barriosDe(items){
    var vistos = {}, out = [];
    items.forEach(function(item){
      var slug = txt(item.barrio_slug);
      if (!slug) return;
      if (!vistos[slug]){ vistos[slug] = { slug: slug, nombre: txt(item.barrio) || slug, n: 0 }; out.push(vistos[slug]); }
      vistos[slug].n++;
    });
    return out;
  }
  function renderDatos(){
    var orden = DATOS.slice().sort(function(a, b){
      var ma = txt(a.moneda).toUpperCase() === 'USD' ? 1 : 0;
      var mb = txt(b.moneda).toUpperCase() === 'USD' ? 1 : 0;
      if (ma !== mb) return ma - mb;   /* primero los avisos en pesos, después los publicados en dólares */
      var pa = num(a.precio), pb = num(b.precio);
      if (pa === null || pb === null) return pa === pb ? txt(a.id).localeCompare(txt(b.id)) : (pa === null ? 1 : -1);
      return pa - pb || txt(a.id).localeCompare(txt(b.id));
    });
    if (grid){
      grid.innerHTML = '';   /* el HTML trae las tarjetas pre-renderizadas (SEO): se reemplazan, no se duplican */
      var frag = document.createDocumentFragment();
      orden.forEach(function(item, i){ frag.appendChild(tarjetaEl(item, i)); });
      grid.appendChild(frag);
    }
    if (selTBarrio){   /* el select de la tasación lista todos los barrios, sin importar la operación */
      var ht = '<option value="">Elegí el barrio</option>';
      barriosDe(TODOS).forEach(function(b){ ht += '<option value="' + esc(b.nombre) + '">' + esc(b.nombre) + '</option>'; });
      ht += '<option value="Otro barrio de CABA">Otro barrio de CABA</option>';
      selTBarrio.innerHTML = ht;
    }
  }
  renderDatos();

  /* ── Filtros de propiedades ── */
  var cards = $$('.prop-card', grid);   /* se recalculan después del render */
  var chips = $$('[data-chip]');        /* ídem: los chips se generan en pintarBarrios() */

  /* Presupuestos según la operación: la venta se publica en USD y el alquiler en pesos */
  var PRECIOS = {
    venta: [
      { v: 'todos', t: 'Sin límite' },
      { v: 'hasta-150', t: 'Hasta USD 150.000' },
      { v: 'hasta-250', t: 'Hasta USD 250.000' },
      { v: 'mas-250', t: 'Más de USD 250.000' }
    ],
    alquiler: [
      { v: 'todos', t: 'Sin límite' },
      { v: 'hasta-700k', t: 'Hasta $ 700.000' },
      { v: 'mas-700k', t: 'Más de $ 700.000' }
    ]
  };

  function itemsDe(op){
    if (op === 'todos' || !op) return DATOS.slice();
    return DATOS.filter(function(it){ return (txt(it.operacion) || 'venta') === op; });
  }

  function matches(card){
    var b = card.getAttribute('data-barrio');
    var amb = parseInt(card.getAttribute('data-ambientes'), 10);
    var precio = parseInt(card.getAttribute('data-precio'), 10) || 0;
    var mon = card.getAttribute('data-moneda') || '';
    var alq = (card.getAttribute('data-operacion') || 'venta') === 'alquiler';
    if (state.barrio !== 'todos' && b !== state.barrio) return false;
    if (state.amb === '4') { if (amb < 4) return false; }
    else if (state.amb !== 'todos' && amb !== parseInt(state.amb, 10)) return false;
    /* El presupuesto se evalúa según la operación de cada aviso, así también funciona con "Todas" */
    switch (state.precio){
      case 'hasta-150': return !alq && precio <= 150000;
      case 'hasta-250': return !alq && precio <= 250000;
      /* "Más de USD 250.000" es el presupuesto más alto: no recorta y muestra todas las propiedades de la operación activa */
      case 'mas-250': return true;
      /* El presupuesto de alquiler se expresa en pesos; un aviso en USD cuenta como "más de $ 700.000" */
      case 'hasta-700k': return alq && mon !== 'USD' && precio <= 700000;
      case 'mas-700k': return alq && (mon === 'USD' || precio > 700000);
    }
    return true;
  }

  function syncChips(){
    chips.forEach(function(c){
      var on = c.getAttribute('data-chip') === state.barrio;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    selBarrio.value = state.barrio;
  }

  function apply(){
    var total = 0, n = 0;
    cards.forEach(function(card){
      var enOperacion = state.operacion === 'todos' || (card.getAttribute('data-operacion') || 'venta') === state.operacion;
      if (enOperacion) total++;
      var show = enOperacion && matches(card);
      card.hidden = !show;
      if (show) n++;
    });
    if (countEl){
      countEl.textContent = n === 0
        ? 'Sin resultados para esos filtros'
        : 'Mostrando ' + plural(n, 'propiedad', 'propiedades') + (n === total ? '' : ' de ' + total);
    }
    if (empty) empty.classList.toggle('is-open', n === 0);
    syncChips();
    syncOps();
    escribirURL();
  }

  /* Chips y select de barrio según la operación elegida */
  function pintarBarrios(){
    /* En la portada (solo destacadas) el buscador lista todos los barrios del catálogo, no solo los de las 3 destacadas */
    var barrios = barriosDe(CFG.soloDestacadas ? TODOS : itemsDe(state.operacion));
    if (chipsBox){
      var hc = '<button class="chip is-active" type="button" data-chip="todos" aria-pressed="true">Todos</button>';
      barrios.forEach(function(b){
        hc += '<button class="chip" type="button" data-chip="' + esc(b.slug) + '" aria-pressed="false">' + esc(b.nombre + ' (' + b.n + ')') + '</button>';
      });
      chipsBox.innerHTML = hc;
    }
    if (selBarrio){
      var hf = '<option value="todos">Todos los barrios</option>';
      barrios.forEach(function(b){
        hf += '<option value="' + esc(b.slug) + '">' + esc(b.nombre + ' (' + b.n + ')') + '</option>';
      });
      selBarrio.innerHTML = hf;
      selBarrio.value = 'todos';
    }
    chips = $$('[data-chip]');
    chips.forEach(function(chip){
      chip.addEventListener('click', function(){
        state.barrio = chip.getAttribute('data-chip');
        apply();
      });
    });
  }

  function pintarPrecios(){
    if (!selPrecio) return;
    var html;
    if (state.operacion === 'todos'){
      /* Con "Todas" se listan los dos presupuestos: venta en USD y alquiler en pesos */
      html = '<option value="todos">Sin límite</option>' +
        '<optgroup label="Venta (USD)">' + PRECIOS.venta.filter(function(o){ return o.v !== 'todos'; }).map(function(o){
          return '<option value="' + o.v + '">' + esc(o.t) + '</option>';
        }).join('') + '</optgroup>' +
        '<optgroup label="Alquiler (en pesos)">' + PRECIOS.alquiler.filter(function(o){ return o.v !== 'todos'; }).map(function(o){
          return '<option value="' + o.v + '">' + esc(o.t) + '</option>';
        }).join('') + '</optgroup>';
    } else {
      var lista = PRECIOS[state.operacion] || PRECIOS.venta;
      html = lista.map(function(o){ return '<option value="' + o.v + '">' + esc(o.t) + '</option>'; }).join('');
    }
    selPrecio.innerHTML = html;
    selPrecio.value = 'todos';
  }

  /* Botones Todas / Venta / Alquiler del bloque de propiedades */
  function pintarOperaciones(){
    if (!opBox) return;
    var ops = [
      { v: 'todos', t: 'Todas' },
      { v: 'venta', t: 'Venta' },
      { v: 'alquiler', t: 'Alquiler' }
    ];
    opBox.innerHTML = ops.map(function(o){
      return '<button class="op-btn" type="button" data-op="' + o.v + '" aria-pressed="false">' + o.t + ' <b>' + itemsDe(o.v).length + '</b></button>';
    }).join('');
    $$('[data-op]', opBox).forEach(function(btn){
      btn.addEventListener('click', function(){ setOperacion(btn.getAttribute('data-op')); apply(); });
    });
  }

  function syncOps(){
    if (!opBox) return;
    $$('[data-op]', opBox).forEach(function(btn){
      var on = btn.getAttribute('data-op') === state.operacion;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setOperacion(op){
    state.operacion = (op === 'venta' || op === 'alquiler') ? op : 'todos';
    if (selOperacion) selOperacion.value = state.operacion;
    state.barrio = 'todos';
    state.precio = 'todos';
    pintarBarrios();
    pintarPrecios();
    syncOps();
  }

  /* En la portada el buscador no filtra la vitrina de 3 destacadas: solo arma la URL del listado completo */
  function refrescar(){ if (!CFG.soloDestacadas) apply(); }

  if (selOperacion){
    selOperacion.addEventListener('change', function(){ setOperacion(selOperacion.value); refrescar(); });
  }
  selBarrio.addEventListener('change', function(){ state.barrio = selBarrio.value; refrescar(); });
  selAmb.addEventListener('change', function(){ state.amb = selAmb.value; refrescar(); });
  selPrecio.addEventListener('change', function(){ state.precio = selPrecio.value; refrescar(); });

  /* ── Buscador: en la home lleva a /propiedades; en /propiedades filtra en el lugar ── */
  function filtrosDeSelects(){
    var o = selOperacion ? selOperacion.value : state.operacion;
    if (o !== state.operacion) setOperacion(o);
    state.barrio = selBarrio.value;
    state.amb = selAmb.value;
    state.precio = selPrecio.value;
    return { operacion: state.operacion, barrio: state.barrio, amb: state.amb, precio: state.precio };
  }
  function queryDe(f){
    var q = [];
    if (f.operacion && f.operacion !== 'todos') q.push('operacion=' + encodeURIComponent(f.operacion));
    if (f.barrio && f.barrio !== 'todos') q.push('barrio=' + encodeURIComponent(f.barrio));
    if (f.amb && f.amb !== 'todos') q.push('ambientes=' + encodeURIComponent(f.amb));
    if (f.precio && f.precio !== 'todos') q.push('precio=' + encodeURIComponent(f.precio));
    return q.join('&');
  }
  $('#buscador').addEventListener('submit', function(e){
    e.preventDefault();
    var f = filtrosDeSelects();
    refrescar();
    if (CFG.modoBuscador === 'url'){
      /* La home no tiene el listado completo: el botón lleva a la página de propiedades con los filtros en la URL */
      var q = queryDe(f);
      window.location.href = (CFG.urlPropiedades || 'propiedades/') + (q ? '?' + q : '');
      return;
    }
    $('#propiedades').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $$('[data-reset]').forEach(function(btn){
    btn.addEventListener('click', function(){
      setOperacion('todos');   /* "Ver todas las propiedades": vuelve a venta + alquiler */
      state.amb = 'todos';
      state.precio = 'todos';
      selAmb.value = 'todos';
      selPrecio.value = 'todos';
      apply();
    });
  });

  /* Los accesos por barrio (sección Barrios y footer) cambian de operación si hace falta */
  function irABarrio(slug, scroll){
    if (CFG.soloDestacadas){
      /* La portada lista solo 3 destacadas: el barrio se muestra en el listado completo, ya filtrado */
      window.location.href = (CFG.urlPropiedades || 'propiedades/') + '?barrio=' + encodeURIComponent(slug);
      return;
    }
    var hay = itemsDe(state.operacion).some(function(it){ return txt(it.barrio_slug) === slug; });
    if (!hay){
      var otra = state.operacion === 'venta' ? 'alquiler' : 'venta';
      if (itemsDe(otra).some(function(it){ return txt(it.barrio_slug) === slug; })) setOperacion(otra);
    }
    state.barrio = slug;
    apply();
    if (scroll) $('#propiedades').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $$('[data-barrio-jump]').forEach(function(btn){
    btn.addEventListener('click', function(){ irABarrio(btn.getAttribute('data-barrio-jump'), true); });
  });
  $$('[data-footer-barrio]').forEach(function(a){
    a.addEventListener('click', function(){ irABarrio(a.getAttribute('data-footer-barrio'), false); });
  });

  /* ── Filtros por URL: ?operacion=venta&barrio=liniers&ambientes=2&precio=hasta-150 ── */
  var urlLista = false;   /* el primer apply() corre antes de leer la URL: no debe pisarla */
  function opcionExiste(sel, valor){
    if (!sel) return false;
    var v = String(valor).replace(/"/g, '');
    return !!sel.querySelector('option[value="' + v + '"]');
  }
  function leerURL(){
    if (!CFG.leerURL || typeof URLSearchParams !== 'function') return;
    var p = new URLSearchParams(window.location.search);
    var op = p.get('operacion');
    setOperacion(op === 'venta' || op === 'alquiler' ? op : 'todos');
    var barrio = p.get('barrio'), amb = p.get('ambientes'), precio = p.get('precio');
    if (barrio && barrio !== 'todos' && opcionExiste(selBarrio, barrio)) state.barrio = barrio;
    if (amb && ['1', '2', '3', '4'].indexOf(amb) !== -1) state.amb = amb;
    if (precio && opcionExiste(selPrecio, precio)) state.precio = precio;
    selAmb.value = state.amb;
    selPrecio.value = state.precio;
    urlLista = true;
    apply();
  }
  function escribirURL(){
    if (!urlLista || !CFG.leerURL || !window.history || typeof history.replaceState !== 'function') return;
    var q = queryDe({ operacion: state.operacion, barrio: state.barrio, amb: state.amb, precio: state.precio });
    try { history.replaceState(null, '', window.location.pathname + (q ? '?' + q : '') + window.location.hash); } catch (err) { /* file:// no lo permite */ }
  }

  pintarOperaciones();  /* botones Todas / Venta / Alquiler con la cantidad de avisos */
  pintarBarrios();   /* chips y #f-barrio de la operación inicial */
  pintarPrecios();   /* presupuestos según la moneda de la operación */
  apply();           /* estado inicial: contador, filtros y estado vacío */
  leerURL();         /* si la URL trae filtros, se aplican al cargar */

  /* ── Fichas de propiedad (diálogo): PROPS se arma desde window.PROPIEDADES ── */
  var dialog = $('#propDialog');
  var dlgImg = $('#dlgImg');                       /* puede no existir: ver imgFicha() */
  var dlgThumbs = $('#dlgThumbs');
  var dlgCount = $('#dlgCount');
  var dlgMedia = $('.dialog-media', dialog);
  var PROPS = {};
  var vista = { prop: null, k: 1, total: 1 };      /* foto que se está viendo en la ficha */
  var btnAmpliar = null, btnPrevFoto = null, btnNextFoto = null;

  function listaDe(item){
    var out = [];
    var m2 = num(item.m2), amb = num(item.ambientes), dorm = num(item.dormitorios), ban = num(item.banios), ant = num(item.antiguedad);
    var l1 = [];
    if (m2 !== null) l1.push(fmtNum(m2) + ' m²');
    if (amb !== null) l1.push(plural(amb, 'ambiente', 'ambientes'));
    if (l1.length) out.push(l1.join(' · '));
    var l2 = [];
    if (dorm !== null) l2.push(plural(dorm, 'dormitorio', 'dormitorios'));
    if (ban !== null) l2.push(plural(ban, 'baño', 'baños'));
    if (l2.length) out.push(l2.join(' · '));
    var l3 = [];
    if (si(item.apto_credito)) l3.push('Apto crédito hipotecario');
    var coc = cocheraTxt(item); if (coc) l3.push(coc);
    var exp = num(item.expensas); if (exp !== null && exp > 0) l3.push('Expensas $' + exp.toLocaleString('es-AR'));
    if (l3.length) out.push(l3.join(' · '));
    var l4 = [];
    var tipo = capitalizar(item.tipo); if (tipo) l4.push(tipo);
    if (ant !== null) l4.push('Antigüedad: ' + plural(ant, 'año', 'años'));
    if (l4.length) out.push(l4.join(' · '));
    return out;
  }

  function fotoDe(p, k){
    if (!p.dir) return FOTO_FALLBACK;
    return p.dir + '/' + (k < 10 ? '0' + k : String(k)) + '.jpg';
  }
  /* El HTML ya no trae el <img> de la ficha (antes era un GIF transparente de 1×1 en base64, que
     ensuciaba el alt de las imágenes): se crea la primera vez que se abre una ficha, justo antes
     de asignarle la foto y sus dimensiones, así la caja no salta. */
  function imgFicha(){
    if (dlgImg || !dlgMedia) return dlgImg;
    dlgImg = document.createElement('img');
    dlgImg.id = 'dlgImg';
    dlgImg.alt = '';
    dlgImg.decoding = 'async';
    dlgImg.addEventListener('click', function(){ abrirVisor(vista.prop, vista.k, vista.total); });
    dlgMedia.insertBefore(dlgImg, dlgMedia.firstChild);
    return dlgImg;
  }
  function mostrarFoto(p, k, total){
    if (!imgFicha()) return;
    vista.prop = p; vista.k = k; vista.total = total;
    if (btnPrevFoto){
      btnPrevFoto.hidden = total <= 1;
      btnNextFoto.hidden = total <= 1;
    }
    dlgImg.alt = p.alt + (total > 1 ? ' — foto ' + k + ' de ' + total : '');
    if (p.w && p.h){ dlgImg.width = p.w; dlgImg.height = p.h; }
    else { dlgImg.removeAttribute('width'); dlgImg.removeAttribute('height'); }
    dlgImg.removeAttribute('srcset');
    dlgImg.sizes = '(max-width:760px) 100vw, 720px';
    dlgImg.src = fotoDe(p, k);
    if (dlgCount){ dlgCount.hidden = total <= 1; dlgCount.textContent = k + ' / ' + total; }
    if (dlgThumbs){
      $$('button', dlgThumbs).forEach(function(b){
        var on = parseInt(b.getAttribute('data-k'), 10) === k;
        b.classList.toggle('is-active', on);
        if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    }
  }

  /* ── Controles de la galería en la ficha: ampliar y pasar de foto (se crean acá para que las dos páginas queden iguales) ── */
  function botonNav(clase, etiqueta, d){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'media-nav ' + clase;
    b.setAttribute('aria-label', etiqueta);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
    return b;
  }
  function irAFoto(k){                                  /* cambia de foto en la ficha, dando la vuelta */
    if (!vista.prop || vista.total <= 1) return;
    k = ((k - 1) % vista.total + vista.total) % vista.total + 1;
    mostrarFoto(vista.prop, k, vista.total);
  }
  (function crearControlesFicha(){
    if (!dlgMedia) return;
    btnPrevFoto = botonNav('media-prev', 'Foto anterior', 'm14 6-6 6 6 6');
    btnNextFoto = botonNav('media-next', 'Foto siguiente', 'm10 6 6 6-6 6');
    btnAmpliar = document.createElement('button');
    btnAmpliar.type = 'button';
    btnAmpliar.id = 'dlgAmpliar';
    btnAmpliar.className = 'media-expand';
    btnAmpliar.setAttribute('aria-label', 'Ver la foto en grande');
    btnAmpliar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M15 20h5v-5M9 20H4v-5"/></svg><span>Ampliar</span>';
    btnPrevFoto.hidden = true;
    btnNextFoto.hidden = true;
    btnPrevFoto.addEventListener('click', function(){ irAFoto(vista.k - 1); });
    btnNextFoto.addEventListener('click', function(){ irAFoto(vista.k + 1); });
    btnAmpliar.addEventListener('click', function(){ abrirVisor(vista.prop, vista.k, vista.total); });
    dlgMedia.appendChild(btnPrevFoto);
    dlgMedia.appendChild(btnNextFoto);
    dlgMedia.appendChild(btnAmpliar);
  })();
  if (dlgImg) dlgImg.addEventListener('click', function(){ abrirVisor(vista.prop, vista.k, vista.total); });
  if (dlgMedia){
    var giroFicha = 0;
    dlgMedia.addEventListener('wheel', function(e){
      if (vista.total <= 1 || e.ctrlKey || e.metaKey) return;   /* con Ctrl (o pinch) manda el zoom del navegador */
      var d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!d) return;
      e.preventDefault();
      var ahora = new Date().getTime();
      if (ahora - giroFicha < 320) return;                      /* un giro de rueda = una foto */
      giroFicha = ahora;
      irAFoto(vista.k + (d > 0 ? 1 : -1));
    }, { passive: false });
  }

  DATOS.forEach(function(item){
    var id = txt(item.id);
    if (!id) return;
    var carpeta = txt(item.carpeta);
    var dir = carpeta ? FOTOS_BASE + carpeta : '';
    PROPS[id] = {
      img: dir ? dir + '/01.jpg' : FOTO_FALLBACK,
      dir: dir,
      w: num(item.w), h: num(item.h),
      alt: altDe(item),
      loc: locDe(item),
      title: txt(item.titulo) || ((txt(item.operacion) || 'venta') === 'alquiler' ? 'Propiedad en alquiler' : 'Propiedad en venta'),
      price: precioTexto(item),
      desc: txt(item.descripcion),
      list: listaDe(item),
      fotos: Math.max(0, Math.round(num(item.fotos) || 0)),
      wa: waDe(item)
    };
  });

  function openProp(id){
    var p = PROPS[id];
    if (!p) return;
    var total = p.fotos > 0 ? p.fotos : 1;
    var locEl = $('#dlgLoc'), priceEl = $('#dlgPrice'), descEl = $('#dlgDesc');
    locEl.textContent = p.loc; locEl.style.display = p.loc ? '' : 'none';
    $('#dlgTitle').textContent = p.title;
    priceEl.textContent = p.price; priceEl.style.display = p.price ? '' : 'none';
    descEl.textContent = p.desc; descEl.style.display = p.desc ? '' : 'none';
    var list = $('#dlgList');
    list.innerHTML = '';
    p.list.forEach(function(item){
      var li = document.createElement('li');
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#i-check');
      svg.appendChild(use);
      li.appendChild(svg);
      li.appendChild(document.createTextNode(item));
      list.appendChild(li);
    });
    if (dlgThumbs){
      dlgThumbs.innerHTML = '';
      dlgThumbs.scrollLeft = 0;
      dlgThumbs.hidden = total <= 1;
      if (total > 1){
        var frag = document.createDocumentFragment();
        for (var k = 1; k <= total; k++){
          (function(kk){
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('data-k', String(kk));
            btn.setAttribute('aria-label', 'Ver foto ' + kk + ' de ' + total);
            var th = document.createElement('img');
            th.src = fotoDe(p, kk);
            th.alt = 'Miniatura ' + kk + ' de ' + total;
            th.loading = 'lazy';
            th.decoding = 'async';
            btn.appendChild(th);
            btn.addEventListener('click', function(){ mostrarFoto(p, kk, total); });
            frag.appendChild(btn);
          })(k);
        }
        dlgThumbs.appendChild(frag);
      }
    }
    mostrarFoto(p, 1, total);
    $('#dlgWa').href = p.wa;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    dialog.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeProp(){
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  $$('[data-open]').forEach(function(btn){
    btn.addEventListener('click', function(){ openProp(btn.getAttribute('data-open')); });
  });
  $$('[data-close]', dialog).forEach(function(btn){
    btn.addEventListener('click', function(){ closeProp(); });
  });
  dialog.addEventListener('click', function(e){
    if (e.target === dialog) closeProp();
  });
  dialog.addEventListener('close', function(){
    document.body.style.overflow = '';
  });
  dialog.addEventListener('keydown', function(e){                 /* ← → también pasan fotos en la ficha */
    if (vista.total <= 1) return;
    if (e.key === 'ArrowRight'){ e.preventDefault(); irAFoto(vista.k + 1); }
    else if (e.key === 'ArrowLeft'){ e.preventDefault(); irAFoto(vista.k - 1); }
  });

  /* ── Visor a pantalla completa: zoom, arrastre, teclado y rueda del mouse ── */
  var ZOOM_MIN = 1, ZOOM_MAX = 5, PASO_ZOOM = 1.4;
  var visor = null, visorStage = null, visorImg = null, visorCount = null, visorLevel = null;
  var V = { prop: null, k: 1, total: 1, zoom: 1, x: 0, y: 0 };

  function iconoVisor(d){
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  function crearVisor(){
    if (visor) return visor;
    visor = document.createElement('dialog');
    visor.className = 'viewer';
    visor.id = 'propViewer';
    visor.setAttribute('aria-label', 'Fotos de la propiedad en grande');
    visor.innerHTML =
      '<div class="viewer-stage" id="viewerStage">' +
        '<img id="viewerImg" alt="" draggable="false">' +
      '</div>' +
      '<div class="viewer-top">' +
        '<span class="viewer-count" id="viewerCount" aria-live="polite"></span>' +
        '<button class="viewer-btn" id="viewerClose" type="button" aria-label="Cerrar visor">' + iconoVisor('M6 6l12 12M18 6 6 18') + '</button>' +
      '</div>' +
      '<button class="viewer-btn viewer-prev" id="viewerPrev" type="button" aria-label="Foto anterior">' + iconoVisor('m14 6-6 6 6 6') + '</button>' +
      '<button class="viewer-btn viewer-next" id="viewerNext" type="button" aria-label="Foto siguiente">' + iconoVisor('m10 6 6 6-6 6') + '</button>' +
      '<div class="viewer-bar">' +
        '<button class="viewer-tool" id="viewerZoomOut" type="button" aria-label="Alejar">' + iconoVisor('M5 12h14') + '</button>' +
        '<button class="viewer-tool viewer-level" id="viewerLevel" type="button" aria-label="Ajustar a la pantalla" title="Ajustar a la pantalla">100%</button>' +
        '<button class="viewer-tool" id="viewerZoomIn" type="button" aria-label="Acercar">' + iconoVisor('M12 5v14M5 12h14') + '</button>' +
      '</div>' +
      '<p class="viewer-hint">Rueda del mouse: cambiar de foto · Ctrl + rueda: zoom · Doble clic: acercar · ← → : anterior / siguiente</p>';
    document.body.appendChild(visor);

    visorStage = $('#viewerStage', visor);
    visorImg = $('#viewerImg', visor);
    visorCount = $('#viewerCount', visor);
    visorLevel = $('#viewerLevel', visor);

    $('#viewerClose', visor).addEventListener('click', cerrarVisor);
    $('#viewerPrev', visor).addEventListener('click', function(){ moverVisor(-1); });
    $('#viewerNext', visor).addEventListener('click', function(){ moverVisor(1); });
    $('#viewerZoomIn', visor).addEventListener('click', function(){ fijarZoom(V.zoom * PASO_ZOOM); });
    $('#viewerZoomOut', visor).addEventListener('click', function(){ fijarZoom(V.zoom / PASO_ZOOM); });
    visorLevel.addEventListener('click', function(){ fijarZoom(1); });

    visorImg.addEventListener('dblclick', function(e){          /* doble clic: acerca en el punto tocado o vuelve a ajustar */
      e.preventDefault();
      if (V.zoom > 1.001) fijarZoom(1);
      else fijarZoom(2.4, e.clientX, e.clientY);
    });

    var giroVisor = 0;
    visor.addEventListener('wheel', function(e){
      e.preventDefault();
      if (e.ctrlKey || e.metaKey){                              /* Ctrl + rueda (o pinch del trackpad) = zoom */
        fijarZoom(V.zoom * (e.deltaY < 0 ? 1.16 : 1 / 1.16), e.clientX, e.clientY);
        return;
      }
      var d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!d) return;
      var ahora = new Date().getTime();
      if (ahora - giroVisor < 320) return;                      /* un giro de rueda = una foto */
      giroVisor = ahora;
      moverVisor(d > 0 ? 1 : -1);
    }, { passive: false });

    visor.addEventListener('keydown', function(e){
      var k = e.key;
      if (k === 'ArrowRight'){ e.preventDefault(); moverVisor(1); }
      else if (k === 'ArrowLeft'){ e.preventDefault(); moverVisor(-1); }
      else if (k === '+' || k === '='){ e.preventDefault(); fijarZoom(V.zoom * PASO_ZOOM); }
      else if (k === '-' || k === '_'){ e.preventDefault(); fijarZoom(V.zoom / PASO_ZOOM); }
      else if (k === '0'){ e.preventDefault(); fijarZoom(1); }
      else if (k === 'Escape' && typeof visor.showModal !== 'function'){ cerrarVisor(); }   /* Esc nativo: solo si el navegador no tiene dialog modal */
    });

    /* Arrastre: con zoom mueve la foto; sin zoom pasa de foto (swipe en táctil) */
    var agarre = null;
    visorStage.addEventListener('pointerdown', function(e){
      if (e.button) return;
      agarre = { x: e.clientX, y: e.clientY, x0: V.x, y0: V.y };
      if (V.zoom > 1.001) visorStage.classList.add('is-drag');
      if (visorStage.setPointerCapture && e.pointerId !== undefined){
        try { visorStage.setPointerCapture(e.pointerId); } catch (err) { /* puntero ya liberado */ }
      }
    });
    visorStage.addEventListener('pointermove', function(e){
      if (!agarre || V.zoom <= 1.001) return;
      V.x = agarre.x0 + (e.clientX - agarre.x);
      V.y = agarre.y0 + (e.clientY - agarre.y);
      acotar(); aplicar();
    });
    function soltar(e){
      if (!agarre) return;
      var dx = e.clientX - agarre.x, dy = e.clientY - agarre.y;
      agarre = null;
      visorStage.classList.remove('is-drag');
      if (V.zoom <= 1.001 && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) moverVisor(dx < 0 ? 1 : -1);
    }
    visorStage.addEventListener('pointerup', soltar);
    visorStage.addEventListener('pointercancel', function(){
      agarre = null;
      visorStage.classList.remove('is-drag');
    });

    visor.addEventListener('close', function(){                 /* la próxima foto arranca ajustada a la pantalla */
      V.zoom = 1; V.x = 0; V.y = 0;
    });
    return visor;
  }

  function acotar(){                                            /* la foto ampliada no se escapa del visor */
    if (V.zoom <= 1.001){ V.zoom = 1; V.x = 0; V.y = 0; return; }
    var bw = visorImg.offsetWidth, bh = visorImg.offsetHeight;
    var sw = visorStage.clientWidth, sh = visorStage.clientHeight;
    var mx = Math.max(0, (bw * V.zoom - sw) / 2), my = Math.max(0, (bh * V.zoom - sh) / 2);
    if (V.x > mx) V.x = mx; else if (V.x < -mx) V.x = -mx;
    if (V.y > my) V.y = my; else if (V.y < -my) V.y = -my;
  }
  function aplicar(){
    if (!visorImg) return;
    visorImg.style.transform = 'translate(' + V.x.toFixed(1) + 'px,' + V.y.toFixed(1) + 'px) scale(' + V.zoom.toFixed(3) + ')';
    visorLevel.textContent = Math.round(V.zoom * 100) + '%';
    visorStage.classList.toggle('is-zoomed', V.zoom > 1.001);
  }
  function fijarZoom(z, px, py){
    z = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
    if (Math.abs(z - V.zoom) < 0.002) return;
    if (px !== undefined && py !== undefined && V.zoom > 1.001){
      /* mantiene bajo el puntero el mismo punto de la foto */
      var r = visorImg.getBoundingClientRect();
      var cx = r.left + r.width / 2 - V.x, cy = r.top + r.height / 2 - V.y;   /* centro de la foto sin ampliar */
      var qx = (px - cx - V.x) / V.zoom, qy = (py - cy - V.y) / V.zoom;
      V.x = px - cx - z * qx;
      V.y = py - cy - z * qy;
    }
    V.zoom = z;
    acotar(); aplicar();
  }
  function precargarVecinas(k){
    if (V.total <= 1) return;
    [k - 1, k + 1].forEach(function(kk){
      kk = ((kk - 1) % V.total + V.total) % V.total + 1;
      var im = new Image();
      im.src = fotoDe(V.prop, kk);
    });
  }
  function irAVisorFoto(k){                                     /* cada cambio arranca ajustado a la pantalla */
    if (!V.prop || !V.total) return;
    k = ((k - 1) % V.total + V.total) % V.total + 1;
    V.k = k; V.zoom = 1; V.x = 0; V.y = 0;
    visorImg.src = fotoDe(V.prop, k);
    visorImg.alt = V.prop.alt + (V.total > 1 ? ' — foto ' + k + ' de ' + V.total : '');
    visorCount.textContent = V.total > 1 ? k + ' / ' + V.total : '';
    aplicar();
    precargarVecinas(k);
    if (vista.prop === V.prop) mostrarFoto(V.prop, k, V.total);  /* la ficha queda en la misma foto */
  }
  function moverVisor(dir){ irAVisorFoto(V.k + dir); }

  function abrirVisor(p, k, total){
    if (!p) return;
    crearVisor();
    V.prop = p;
    V.total = total > 0 ? total : 1;
    irAVisorFoto(k || 1);
    var prev = $('#viewerPrev', visor), next = $('#viewerNext', visor);
    if (prev) prev.hidden = V.total <= 1;
    if (next) next.hidden = V.total <= 1;
    if (typeof visor.showModal === 'function') visor.showModal();
    else visor.setAttribute('open', '');
  }
  function cerrarVisor(){
    if (!visor) return;
    if (typeof visor.close === 'function') visor.close();
    else visor.removeAttribute('open');
  }

  /* ── API pública (la usa el script propio de cada página) ── */
  window.PROPS = {
    state: state,
    todos: TODOS,
    datos: DATOS,
    itemsDe: itemsDe,
    barriosDe: barriosDe,
    precioTexto: precioTexto,
    waLink: waLink,
    waDe: waDe,
    setOperacion: setOperacion,
    apply: apply,
    openProp: openProp,
    closeProp: closeProp,
    abrirVisor: abrirVisor
  };
})();
