/* Panel de administración — DEMO sin backend.
   - Lee las propiedades de ../propiedades.js (window.PROPIEDADES).
   - Guarda en localStorage (clave cef_admin_v1) solo lo que cambió: estados, campos editados,
     propiedades nuevas/eliminadas y las miniaturas de fotos agregadas.
   - "Publicar cambios" descarga un propiedades.js con la misma forma que usa el sitio. */
(function () {
  'use strict';

  /* ── Acceso y almacenamiento ─────────────────────────── */
  var USUARIO = 'carlos';
  var CLAVE = 'demo2026';
  var CLAVE_SESION = 'cef_admin_sesion';
  var CLAVE_DATOS = 'cef_admin_v1';

  /* ── Ajustes de fotos ────────────────────────────────── */
  var MAX_FOTOS = 4;
  var FOTO_ANCHO = 1600;     /* ancho máximo del archivo final */
  var FOTO_CALIDAD = 0.8;    /* JPEG del archivo final */
  var MINI_ANCHO = 400;      /* miniatura que se guarda en el navegador */
  var MINI_CALIDAD = 0.6;
  var FOTO_FALLBACK = '../assets/prop-interior.jpg';

  /* ── Analítica de demostración ───────────────────────── */
  var DIAS = 14;
  var VISTAS_MIN = 12, VISTAS_MAX = 140, CLICS_MAX = 12, TASA_CALIENTE = 0.12;

  var ESTADOS = ['publicada', 'reservada', 'vendida'];
  var ESTADO_TXT = { publicada: 'Publicada', reservada: 'Reservada', vendida: 'Vendida' };
  var WHATSAPP = '5491130791209';

  /* ── Utilidades ──────────────────────────────────────── */
  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function $$(sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); }

  function texto(v) { return v === null || v === undefined ? '' : String(v).trim(); }

  /* Acepta números y textos como "70.000", "54,8" o "USD 70.000". */
  function aNumero(valor) {
    if (typeof valor === 'number') return isFinite(valor) ? valor : null;
    var s = texto(valor).replace(/\s|\$|USD|ARS/gi, '');
    if (!s) return null;
    if (s.indexOf(',') > -1) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    var n = parseFloat(s);
    return isFinite(n) ? n : null;
  }

  function fmtNumero(n, decimales) {
    if (n === null || n === undefined || !isFinite(n)) return '';
    return Number(n).toLocaleString('es-AR', { maximumFractionDigits: decimales || 0 });
  }

  function precioTexto(p) {
    var n = aNumero(p.precio);
    if (n === null) return 'A consultar';
    var mon = texto(p.moneda);
    return (mon === 'USD' ? 'USD ' : (mon ? '$ ' : '')) + fmtNumero(n);
  }

  function peso(bytes) {
    var n = aNumero(bytes);
    if (n === null || n <= 0) return '—';
    if (n < 1024) return Math.round(n) + ' B';
    if (n < 1048576) return fmtNumero(n / 1024, 1) + ' KB';
    return fmtNumero(n / 1048576, 2) + ' MB';
  }

  function slug(valor) {
    return texto(valor).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function clonar(o) { return JSON.parse(JSON.stringify(o)); }

  function icono(id) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'i');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }

  /* Crea elementos sin innerHTML: los textos van como texto, nunca como HTML. */
  function el(tag, attrs, hijos) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (Array.isArray(hijos) ? hijos : (hijos ? [hijos] : [])).forEach(function (h) {
      if (h === null || h === undefined || h === false) return;
      n.appendChild(typeof h === 'string' ? document.createTextNode(h) : h);
    });
    return n;
  }

  /* ── Modelo de datos ─────────────────────────────────── */
  var datosBase = null;                                   /* copia limpia de window.PROPIEDADES */
  var diff = { props: {}, eliminadas: [], seq: 0 };       /* lo guardado en este navegador */
  var lista = [];                                         /* modelo de trabajo (base + diff) */

  function cargarDiff() {
    var crudo = null;
    try { crudo = JSON.parse(localStorage.getItem(CLAVE_DATOS) || 'null'); } catch (err) { crudo = null; }
    var limpio = { props: {}, eliminadas: [], seq: 0 };
    if (crudo && typeof crudo === 'object') {
      if (crudo.props && typeof crudo.props === 'object') limpio.props = crudo.props;
      if (Array.isArray(crudo.eliminadas)) limpio.eliminadas = crudo.eliminadas.map(String);
      limpio.seq = Math.max(0, Math.round(aNumero(crudo.seq) || 0));
    }
    diff = limpio;
  }

  function guardarDiff() {
    try {
      localStorage.setItem(CLAVE_DATOS, JSON.stringify(diff));
      return true;
    } catch (err) {
      toast('No se pudieron guardar los cambios: el navegador se quedó sin espacio.', 'error');
      return false;
    }
  }

  /* Arma la lista de trabajo: base + overrides + nuevas − eliminadas. */
  function construirLista() {
    var salida = [];
    (datosBase || []).forEach(function (base) {
      if (diff.eliminadas.indexOf(base.id) > -1) return;
      var ov = diff.props[base.id] || {};
      var p = clonar(base);
      Object.keys(ov.campos || {}).forEach(function (k) { p[k] = ov.campos[k]; });
      p.estado = ESTADOS.indexOf(ov.estado) > -1 ? ov.estado : (ESTADOS.indexOf(base.estado) > -1 ? base.estado : 'publicada');
      p.__id = base.id;
      p.__nueva = false;
      p.__fotos = Array.isArray(ov.fotos) ? ov.fotos : null;
      p.__editada = Object.keys(ov.campos || {}).length > 0;
      salida.push(p);
    });
    Object.keys(diff.props).forEach(function (id) {
      var ov = diff.props[id];
      if (!ov || !ov.nueva) return;
      var p = clonar(ov.campos || {});
      p.id = id;
      p.estado = ESTADOS.indexOf(ov.estado) > -1 ? ov.estado : 'publicada';
      p.__id = id;
      p.__nueva = true;
      p.__fotos = Array.isArray(ov.fotos) ? ov.fotos : null;
      p.__editada = false;
      salida.push(p);
    });
    lista = salida;
    return lista;
  }

  function buscar(id) {
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return null;
  }

  function entrada(id) {
    if (!diff.props[id]) diff.props[id] = { nueva: false, estado: 'publicada', campos: {} };
    if (!diff.props[id].campos) diff.props[id].campos = {};
    return diff.props[id];
  }

  /* Las primeras fotos reales del sitio (01.jpg, 02.jpg, …) para editar en el modal. */
  function fotosDelSitio(p) {
    var salida = [];
    if (!texto(p.carpeta)) return salida;
    var total = Math.min(MAX_FOTOS, Math.max(0, Math.round(aNumero(p.fotos) || 0)));
    for (var i = 1; i <= total; i++) {
      salida.push({ src: '../' + p.carpeta + '/0' + i + '.jpg', sitio: true, ancho: p.w || null, alto: p.h || null, nombre: '0' + i + '.jpg' });
    }
    return salida;
  }

  function portada(p) {
    if (p.__fotos) return p.__fotos.length ? p.__fotos[0].src : FOTO_FALLBACK;
    if (texto(p.carpeta)) return '../' + p.carpeta + '/01.jpg';
    return FOTO_FALLBACK;
  }

  /* ── Avisos flotantes ────────────────────────────────── */
  var toasts = null;

  function toast(mensaje, tipo) {
    if (!toasts) return;
    var caja = el('div', { class: 'toast' + (tipo ? ' is-' + tipo : ''), role: 'status' }, [
      icono(tipo === 'ok' ? 'i-check' : 'i-alert'),
      el('span', { text: mensaje })
    ]);
    toasts.appendChild(caja);
    setTimeout(function () {
      caja.classList.add('is-out');
      setTimeout(function () { if (caja.parentNode) caja.parentNode.removeChild(caja); }, 260);
    }, 4400);
    while (toasts.children.length > 4) toasts.removeChild(toasts.firstChild);
  }

  /* ── Sesión (demo) ───────────────────────────────────── */
  var sesion = false;

  function leerSesion() {
    try { sesion = sessionStorage.getItem(CLAVE_SESION) === USUARIO; } catch (err) { sesion = false; }
  }

  function guardarSesion(activa) {
    sesion = activa;
    try {
      if (activa) sessionStorage.setItem(CLAVE_SESION, USUARIO);
      else sessionStorage.removeItem(CLAVE_SESION);
    } catch (err) { /* modo privado: la sesión dura lo que la pestaña */ }
  }

  function entrar(ev) {
    ev.preventDefault();
    var usuario = texto($('#loginUsuario').value).toLowerCase();
    var clave = $('#loginClave').value;
    var ok = usuario === USUARIO && clave === CLAVE;
    $('#loginError').hidden = ok;
    if (!ok) {
      $('#loginClave').value = '';
      $('#loginClave').focus();
      return;
    }
    guardarSesion(true);
    $('#loginForm').reset();
    mostrarPanel();
    toast('Sesión iniciada. Los cambios se guardan solo en este navegador.', 'ok');
  }

  function salir() {
    guardarSesion(false);
    cerrarDialogo();
    $('#loginError').hidden = true;
    $('#panelView').hidden = true;
    $('#loginView').hidden = false;
    $('#loginUsuario').focus();
  }

  function mostrarLogin() {
    $('#panelView').hidden = true;
    $('#loginView').hidden = false;
  }

  function mostrarPanel() {
    $('#loginView').hidden = true;
    $('#panelView').hidden = false;
    refrescar();
  }

  /* ── Secciones ───────────────────────────────────────── */
  var vista = 'propiedades';
  var VISTAS = {
    propiedades: { titulo: 'Propiedades', sub: 'Cargá, editá y publicá las propiedades del sitio.' },
    rendimiento: { titulo: 'Rendimiento', sub: 'Cómo rinden las publicaciones en los últimos 14 días (datos de demostración).' }
  };

  function cambiarVista(nombre) {
    if (!VISTAS[nombre]) nombre = 'propiedades';
    vista = nombre;
    $$('.side-link').forEach(function (b) {
      var activo = b.getAttribute('data-view') === nombre;
      b.classList.toggle('is-active', activo);
      if (activo) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    $('#viewPropiedades').hidden = nombre !== 'propiedades';
    $('#viewRendimiento').hidden = nombre !== 'rendimiento';
    $('#viewTitle').textContent = VISTAS[nombre].titulo;
    $('#viewSub').textContent = VISTAS[nombre].sub;
    document.title = VISTAS[nombre].titulo + ' · Panel · Carlos E. Fernandez Propiedades';
    if (nombre === 'rendimiento') renderRendimiento();
  }

  /* Recalcula el modelo y repinta lo que corresponde. */
  function refrescar() {
    construirLista();
    renderLista();
    if (vista === 'rendimiento') renderRendimiento();
    $('#btnPublicar').disabled = !(datosBase && datosBase.length);
  }

  /* ── Listado de propiedades ──────────────────────────── */
  function filtros() {
    return {
      q: texto($('#fBuscar').value).toLowerCase(),
      estado: $('#fEstado').value,
      operacion: $('#fOperacion').value
    };
  }

  function filtrar() {
    var f = filtros();
    return lista.filter(function (p) {
      if (f.estado && p.estado !== f.estado) return false;
      if (f.operacion && texto(p.operacion) !== f.operacion) return false;
      if (!f.q) return true;
      var blob = [p.titulo, p.direccion, p.barrio, p.tipo, p.descripcion].map(texto).join(' ').toLowerCase();
      return blob.indexOf(f.q) > -1;
    });
  }

  function notaEstado(estado) {
    if (estado === 'reservada') return 'Reservada: se publica con estado «reservada».';
    if (estado === 'vendida') return 'Vendida: no se publica (se excluye de propiedades.js).';
    return '';
  }

  function botonIcono(titulo, idIcono, fn) {
    return el('button', { class: 'btn btn-outline btn-sm', type: 'button', title: titulo, 'aria-label': titulo, onclick: fn }, [icono(idIcono)]);
  }

  function limpiarFiltros() {
    $('#fBuscar').value = '';
    $('#fEstado').value = '';
    $('#fOperacion').value = '';
    renderLista();
    $('#fBuscar').focus();
  }

  function filaProp(p) {
    var row = el('article', { class: 'prop-row is-' + p.estado, 'data-id': p.id });

    var img = el('img', { src: portada(p), alt: '', loading: 'lazy', width: 92, height: 68 });
    img.addEventListener('error', function () {
      if (img.getAttribute('src') !== FOTO_FALLBACK) img.setAttribute('src', FOTO_FALLBACK);
    });
    var thumb = el('div', { class: 'pr-thumb' }, [img]);

    var meta = el('p', { class: 'pr-meta' }, [
      p.barrio ? el('span', { text: p.barrio }) : null,
      p.barrio && p.direccion ? el('span', { class: 'sep', text: '·' }) : null,
      p.direccion ? el('span', { text: p.direccion }) : null,
      p.barrio || p.direccion ? el('span', { class: 'sep', text: '·' }) : null,
      el('span', { text: p.ambientes ? p.ambientes + ' amb.' : 'Sin ambientes' }),
      el('span', { class: 'sep', text: '·' }),
      el('span', { text: p.m2 ? fmtNumero(p.m2, 1) + ' m²' : 'Sin m²' })
    ]);

    var flags = el('div', { class: 'pr-flags' }, [
      el('span', { class: 'pill pill-tipo', text: texto(p.tipo) || 'Sin tipo' }),
      el('span', { class: 'pill pill-op', text: p.operacion === 'alquiler' ? 'Alquiler' : 'Venta' }),
      p.destacada ? el('span', { class: 'pill pill-op', text: 'Destacada' }) : null,
      p.apto_credito ? el('span', { class: 'pill pill-editada', text: 'Apto crédito' }) : null,
      p.cochera ? el('span', { class: 'pill pill-editada', text: 'Cochera' }) : null,
      p.__nueva ? el('span', { class: 'pill pill-nueva', text: 'Nueva' }) : null,
      !p.__nueva && p.__editada ? el('span', { class: 'pill pill-editada', text: 'Editada' }) : null
    ]);

    var main = el('div', { class: 'pr-main' }, [
      el('h3', { class: 'pr-title', text: texto(p.titulo) || '(sin título)' }),
      meta,
      flags
    ]);

    var sel = el('select', { 'aria-label': 'Estado de ' + (texto(p.titulo) || p.id) });
    ESTADOS.forEach(function (e) {
      var op = el('option', { value: e, text: ESTADO_TXT[e] });
      if (e === p.estado) op.selected = true;
      sel.appendChild(op);
    });
    sel.addEventListener('change', function () { cambiarEstado(p.id, sel.value); });
    var nota = notaEstado(p.estado);
    var estado = el('div', { class: 'pr-state' }, [
      sel,
      nota ? el('p', { class: 'pr-note' + (p.estado === 'vendida' ? ' is-vendida' : ''), text: nota }) : null
    ]);

    var acciones = el('div', { class: 'pr-actions' }, [
      botonIcono('Editar', 'i-pencil', function () { abrirDialogo(p.id); }),
      botonIcono('Duplicar', 'i-copy', function () { duplicar(p.id); }),
      botonIcono('Eliminar', 'i-trash', function (ev) {
        confirmarEnBoton(ev.currentTarget, '¿Eliminar?', function () { eliminarProp(p.id); });
      })
    ]);

    row.appendChild(thumb);
    row.appendChild(main);
    row.appendChild(el('p', { class: 'pr-price', text: precioTexto(p) }));
    row.appendChild(estado);
    row.appendChild(acciones);
    return row;
  }

  function renderLista() {
    var cont = $('#propList');
    var vacio = $('#emptyLista');
    var cuenta = $('#countLista');
    var hayDatos = Array.isArray(datosBase);
    var filas = filtrar();

    $('#alertDatos').hidden = hayDatos;
    cont.textContent = '';
    filas.forEach(function (p) { cont.appendChild(filaProp(p)); });
    cont.hidden = filas.length === 0;
    vacio.hidden = filas.length > 0 || !hayDatos;
    $('#emptyTexto').textContent = lista.length
      ? 'No hay propiedades con esos filtros.'
      : 'Todavía no hay propiedades cargadas.';

    cuenta.textContent = '';
    cuenta.appendChild(document.createTextNode('Mostrando '));
    cuenta.appendChild(el('strong', { text: String(filas.length) }));
    cuenta.appendChild(document.createTextNode(' de ' + lista.length));
  }

  function cambiarEstado(id, estado) {
    if (ESTADOS.indexOf(estado) < 0) return;
    var p = buscar(id);
    if (!p) return;
    entrada(id).estado = estado;
    guardarDiff();
    construirLista();

    if (filtros().estado && filtros().estado !== estado) { renderLista(); }
    else {
      $$('.prop-row').forEach(function (row) {
        if (row.getAttribute('data-id') !== id) return;
        row.className = 'prop-row is-' + estado;
        var caja = $('.pr-state', row);
        var vieja = $('.pr-note', caja);
        if (vieja) caja.removeChild(vieja);
        var nota = notaEstado(estado);
        if (nota) caja.appendChild(el('p', { class: 'pr-note' + (estado === 'vendida' ? ' is-vendida' : ''), text: nota }));
      });
    }
    toast('«' + (texto(p.titulo) || id) + '» quedó como ' + ESTADO_TXT[estado].toLowerCase() + '.', estado === 'vendida' ? 'info' : 'ok');
  }

  /* ── Modal: nueva / editar propiedad ─────────────────── */
  var dlg = null, form = null;
  var editandoId = null;     /* null = propiedad nueva */
  var fotosEdit = [];        /* fotos que se están editando */
  var pesosFotos = [];       /* { nombre, original, final } de esta sesión de edición */

  var CAMPOS = {
    operacion: '#fOperacion2', tipo: '#fTipo', barrio: '#fBarrio', barrio_otro: '#fBarrioOtro',
    titulo: '#fTitulo', precio: '#fPrecio', moneda: '#fMoneda', expensas: '#fExpensas',
    antiguedad: '#fAntiguedad', ambientes: '#fAmbientes', dormitorios: '#fDormitorios',
    banios: '#fBanios', m2: '#fM2'
  };
  var TIPOS_BASE = ['Departamento', 'Casa', 'PH', 'Terreno', 'Galpón', 'Local'];

  function barriosConocidos() {
    var set = {};
    (datosBase || []).concat(lista).forEach(function (p) { if (texto(p.barrio)) set[p.barrio] = true; });
    return Object.keys(set).sort(function (a, b) { return a.localeCompare(b, 'es'); });
  }

  function llenarTipos(actual) {
    var sel = $('#fTipo');
    var tipos = TIPOS_BASE.slice();
    if (actual && tipos.indexOf(actual) < 0) tipos.push(actual);
    sel.textContent = '';
    sel.appendChild(el('option', { value: '', text: 'Elegí el tipo' }));
    tipos.forEach(function (t) { sel.appendChild(el('option', { value: t, text: t })); });
    sel.value = actual || '';
  }

  function sincronizarBarrio() {
    $('#barrioOtroField').hidden = $('#fBarrio').value !== '__otro';
  }

  function llenarBarrios(actual) {
    var sel = $('#fBarrio');
    var barrios = barriosConocidos();
    if (actual && barrios.indexOf(actual) < 0) barrios.push(actual);
    sel.textContent = '';
    sel.appendChild(el('option', { value: '', text: 'Elegí el barrio' }));
    barrios.forEach(function (b) { sel.appendChild(el('option', { value: b, text: b })); });
    sel.appendChild(el('option', { value: '__otro', text: 'Otro barrio…' }));
    if (!actual) { sel.value = ''; $('#fBarrioOtro').value = ''; }
    else if (barrios.indexOf(actual) > -1) { sel.value = actual; $('#fBarrioOtro').value = ''; }
    else { sel.value = '__otro'; $('#fBarrioOtro').value = actual; }
    sincronizarBarrio();
  }

  function llenarFormulario(p) {
    var d = p || {};
    var n = function (v) { var x = aNumero(v); return x === null ? '' : fmtNumero(x, 0); };

    $('#fOperacion2').value = texto(d.operacion) === 'alquiler' ? 'alquiler' : 'venta';
    llenarTipos(texto(d.tipo));
    llenarBarrios(texto(d.barrio));
    $('#fTitulo').value = texto(d.titulo);
    $('#fDireccion').value = texto(d.direccion);
    $('#fDescripcion').value = texto(d.descripcion);
    $('#fPrecio').value = d.precio === null || d.precio === undefined ? '' : fmtNumero(aNumero(d.precio) || 0, 2);
    $('#fMoneda').value = texto(d.moneda) === 'ARS' ? 'ARS' : 'USD';
    $('#fExpensas').value = n(d.expensas);
    $('#fAntiguedad').value = n(d.antiguedad);
    $('#fAmbientes').value = n(d.ambientes);
    $('#fDormitorios').value = n(d.dormitorios);
    $('#fBanios').value = n(d.banios);
    $('#fM2').value = aNumero(d.m2) === null ? '' : fmtNumero(aNumero(d.m2), 1);
    $('#fApto').checked = !!d.apto_credito;
    $('#fCochera').checked = !!d.cochera;
    $('#fDestacada').checked = !!d.destacada;
  }

  function abrirDialogo(id) {
    if (!dlg) return;
    var p = id ? buscar(id) : null;
    editandoId = p ? p.id : null;
    pesosFotos = [];
    limpiarErrores();
    form.reset();
    llenarFormulario(p);
    fotosEdit = p ? (p.__fotos ? clonar(p.__fotos) : fotosDelSitio(p)) : [];
    renderFotos();
    renderPesos();
    $('#dlgTitle').textContent = p ? 'Editar propiedad' : 'Nueva propiedad';
    $('#dlgSub').textContent = p
      ? (p.__nueva ? 'Propiedad nueva: todavía no está publicada en el sitio.' : 'Editando «' + (texto(p.titulo) || p.id) + '».')
      : 'Los campos con * son obligatorios.';
    if (!dlg.open) {
      try { dlg.showModal(); } catch (err) { dlg.setAttribute('open', ''); }
    }
    $('#fTitulo').focus();
  }

  function cerrarDialogo() {
    if (!dlg || !dlg.open) return;
    try { dlg.close(); } catch (err) { dlg.removeAttribute('open'); }
  }

  /* ── Validación (errores en rojo debajo de cada campo) ─ */
  function limpiarErrores() {
    $$('.field-error', form).forEach(function (p) {
      p.classList.remove('is-visible');
      if (p.getAttribute('data-base')) p.textContent = p.getAttribute('data-base');
    });
    $$('[aria-invalid="true"]', form).forEach(function (c) { c.removeAttribute('aria-invalid'); });
  }

  function marcarError(clave, mensaje) {
    var p = $('.field-error[data-error="' + clave + '"]', form);
    if (!p) return null;
    if (!p.getAttribute('data-base')) p.setAttribute('data-base', p.textContent);
    p.textContent = mensaje || p.getAttribute('data-base');
    p.classList.add('is-visible');
    var campo = CAMPOS[clave] ? $(CAMPOS[clave]) : null;
    if (campo) campo.setAttribute('aria-invalid', 'true');
    return campo;
  }

  function validar() {
    var errores = {};

    if (!texto($('#fTipo').value)) errores.tipo = 'Elegí el tipo de propiedad.';

    var barrioSel = $('#fBarrio').value;
    if (!barrioSel) errores.barrio = 'Elegí el barrio o cargá uno nuevo.';
    else if (barrioSel === '__otro' && !texto($('#fBarrioOtro').value)) errores.barrio_otro = 'Escribí el nombre del barrio.';

    var titulo = texto($('#fTitulo').value);
    if (!titulo) errores.titulo = 'Escribí un título para publicar la propiedad.';
    else if (titulo.length < 5) errores.titulo = 'El título necesita al menos 5 caracteres.';

    var precioCrudo = texto($('#fPrecio').value);
    if (!precioCrudo) errores.precio = 'Poné el precio de la propiedad.';
    else {
      var precio = aNumero(precioCrudo);
      if (precio === null) errores.precio = 'Usá solo números, por ejemplo 70000.';
      else if (precio <= 0) errores.precio = 'El precio tiene que ser mayor a cero.';
    }

    if (['USD', 'ARS'].indexOf($('#fMoneda').value) < 0) errores.moneda = 'Elegí la moneda.';

    ['expensas', 'antiguedad', 'ambientes', 'dormitorios', 'banios'].forEach(function (k) {
      var crudo = texto($(CAMPOS[k]).value);
      if (!crudo) return;
      var n = aNumero(crudo);
      if (n === null || n < 0) errores[k] = 'Poné solo números, sin letras ni signos.';
      else if (k !== 'expensas' && n !== Math.round(n)) errores[k] = 'Tiene que ser un número entero.';
    });

    var m2Crudo = texto($('#fM2').value);
    if (m2Crudo) {
      var m2 = aNumero(m2Crudo);
      if (m2 === null || m2 <= 0) errores.m2 = 'Poné un número válido, por ejemplo 54,8.';
    }
    return errores;
  }

  function mostrarErrores(errores) {
    limpiarErrores();
    var primero = null;
    Object.keys(errores).forEach(function (k) {
      var campo = marcarError(k, errores[k]);
      if (campo && !primero) primero = campo;
    });
    if (primero) primero.focus();
  }

  /* Al corregir un campo se apaga su mensaje. */
  function limpiarErrorDe(idCampo) {
    Object.keys(CAMPOS).forEach(function (k) {
      if (CAMPOS[k].slice(1) !== idCampo) return;
      var p = $('.field-error[data-error="' + k + '"]', form);
      if (p) p.classList.remove('is-visible');
      var campo = $(CAMPOS[k]);
      if (campo) campo.removeAttribute('aria-invalid');
    });
  }

  /* ── Guardar (nueva o editada) ───────────────────────── */
  function datosFormulario() {
    var barrioSel = $('#fBarrio').value;
    return {
      operacion: $('#fOperacion2').value === 'alquiler' ? 'alquiler' : 'venta',
      tipo: texto($('#fTipo').value),
      barrio: barrioSel === '__otro' ? texto($('#fBarrioOtro').value) : barrioSel,
      titulo: texto($('#fTitulo').value),
      direccion: texto($('#fDireccion').value),
      descripcion: texto($('#fDescripcion').value),
      precio: aNumero($('#fPrecio').value),
      moneda: $('#fMoneda').value === 'ARS' ? 'ARS' : 'USD',
      expensas: aNumero($('#fExpensas').value),
      antiguedad: aNumero($('#fAntiguedad').value),
      ambientes: aNumero($('#fAmbientes').value),
      dormitorios: aNumero($('#fDormitorios').value),
      banios: aNumero($('#fBanios').value),
      m2: aNumero($('#fM2').value),
      apto_credito: $('#fApto').checked,
      cochera: $('#fCochera').checked,
      destacada: $('#fDestacada').checked
    };
  }

  function badgeAuto(d) { return d.apto_credito ? 'Apto crédito' : (d.cochera ? 'Cochera' : ''); }

  function tagsAuto(d) {
    var t = [];
    if (d.tipo) t.push(d.tipo);
    t.push(d.ambientes ? d.ambientes + ' ambientes' : 'Sin ambientes');
    if (d.barrio) t.push(d.barrio);
    if (d.cochera) t.push('Cochera');
    return t;
  }

  /* Mismo formato de mensaje que usa el sitio, con el número de WhatsApp del aviso. */
  function linkWhatsApp(d) {
    var que = d.tipo === 'Departamento' ? 'depto' : texto(d.tipo).toLowerCase();
    if (!que) que = 'propiedad';
    var frase = 'Hola! Me interesa ' + que + (d.operacion === 'alquiler' ? ' en alquiler' : ' en venta')
      + (d.barrio ? ' en ' + d.barrio : '')
      + ' (' + (d.moneda === 'USD' ? 'USD ' : '$ ') + fmtNumero(d.precio) + '). ¿Está disponible?';
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(frase);
  }

  function baseDe(id) {
    for (var i = 0; i < (datosBase || []).length; i++) if (datosBase[i].id === id) return datosBase[i];
    return null;
  }

  function nuevoId() {
    var n = Math.max(0, Math.round(aNumero(diff.seq) || 0));
    var id;
    do { n++; id = 'n' + n; } while (baseDe(id) || diff.props[id]);
    diff.seq = n;
    return id;
  }

  function recorteFoto(f) {
    return {
      src: f.src, ancho: f.ancho || null, alto: f.alto || null,
      nombre: f.nombre || '', sitio: !!f.sitio,
      pesoOriginal: f.pesoOriginal || null, pesoFinal: f.pesoFinal || null
    };
  }

  function guardarFormulario(ev) {
    ev.preventDefault();
    var errores = validar();
    if (Object.keys(errores).length) {
      mostrarErrores(errores);
      toast('Revisá los campos marcados.', 'error');
      return;
    }
    limpiarErrores();

    var d = datosFormulario();
    var base = editandoId ? baseDe(editandoId) : null;
    var veia = editandoId ? buscar(editandoId) : null;
    var id = editandoId || nuevoId();
    var ov = entrada(id);
    ov.nueva = !base;

    var waViejo = base ? texto(base.wa) : '';
    var cambioDatos = !base || aNumero(base.precio) !== d.precio || texto(base.moneda) !== d.moneda
      || texto(base.barrio) !== d.barrio || texto(base.operacion) !== d.operacion || texto(base.tipo) !== d.tipo;

    var completo = {
      tipo: d.tipo, operacion: d.operacion, barrio: d.barrio, barrio_slug: slug(d.barrio),
      destacada: d.destacada, direccion: d.direccion, precio: d.precio, moneda: d.moneda,
      expensas: d.expensas, ambientes: d.ambientes, dormitorios: d.dormitorios, banios: d.banios,
      m2: d.m2, antiguedad: d.antiguedad, apto_credito: d.apto_credito, cochera: d.cochera,
      titulo: d.titulo,
      badge: base ? (texto(base.badge) || badgeAuto(d)) : badgeAuto(d),
      descripcion: d.descripcion,
      tags: base && Array.isArray(base.tags) && base.tags.length ? base.tags.slice() : tagsAuto(d),
      wa: (!waViejo || cambioDatos) ? linkWhatsApp(d) : waViejo
    };

    if (!base) {
      ov.campos = completo;
      if (ESTADOS.indexOf(ov.estado) < 0) ov.estado = 'publicada';
    } else {
      var cambios = {};
      Object.keys(completo).forEach(function (k) {
        var antes = base[k] === undefined ? null : base[k];
        var ahora = completo[k] === undefined ? null : completo[k];
        if (JSON.stringify(antes) !== JSON.stringify(ahora)) cambios[k] = completo[k];
      });
      ov.campos = cambios;
      if (ESTADOS.indexOf(ov.estado) < 0) ov.estado = ESTADOS.indexOf(base.estado) > -1 ? base.estado : 'publicada';
    }

    var fotosSitio = veia ? fotosDelSitio(veia) : [];
    var mismas = veia && !veia.__fotos
      && JSON.stringify(fotosEdit.map(function (f) { return f.src; })) === JSON.stringify(fotosSitio.map(function (f) { return f.src; }));
    if (mismas) delete ov.fotos;
    else ov.fotos = fotosEdit.map(recorteFoto);

    if (base) {
      var estadoBase = ESTADOS.indexOf(base.estado) > -1 ? base.estado : 'publicada';
      if (!Object.keys(ov.campos).length && !ov.fotos && ov.estado === estadoBase) delete diff.props[id];
    }

    guardarDiff();
    refrescar();
    cerrarDialogo();
    toast(base ? 'Se guardaron los cambios de «' + d.titulo + '».' : 'Se agregó «' + d.titulo + '» a la lista.', 'ok');
  }

  /* ── Confirmación en dos pasos dentro del botón (sin window.confirm) ── */
  function reponerBoton(btn) {
    btn.removeAttribute('data-confirm');
    btn.classList.remove('btn-danger');
    var previo = btn.getAttribute('data-confirm-previo');
    if (previo !== null) {
      btn.removeAttribute('data-confirm-previo');
      if (btn.lastChild && btn.lastChild.nodeType === 3) btn.lastChild.nodeValue = previo;
    }
    var extra = btn.querySelector('[data-confirm-label]');
    if (extra) btn.removeChild(extra);
  }

  function confirmarEnBoton(btn, etiqueta, accion) {
    if (!btn) return;
    if (btn.getAttribute('data-confirm') === '1') {
      reponerBoton(btn);
      accion();
      return;
    }
    if (btn.lastChild && btn.lastChild.nodeType === 3) {
      btn.setAttribute('data-confirm-previo', btn.lastChild.nodeValue);
      btn.lastChild.nodeValue = ' ' + etiqueta;
    } else {
      btn.appendChild(el('span', { 'data-confirm-label': '1', text: etiqueta }));
    }
    btn.setAttribute('data-confirm', '1');
    btn.classList.add('btn-danger');
    setTimeout(function () {
      if (!btn.isConnected || btn.getAttribute('data-confirm') !== '1') return;
      reponerBoton(btn);
    }, 4200);
  }

  function duplicar(id) {
    var p = buscar(id);
    if (!p) return;
    var nuevo = nuevoId();
    var campos = {};
    Object.keys(p).forEach(function (k) {
      if (k.slice(0, 2) === '__' || k === 'id' || k === 'estado' || k === 'carpeta' || k === 'fotos' || k === 'w' || k === 'h') return;
      campos[k] = clonar(p[k]);
    });
    campos.titulo = (texto(p.titulo) || 'Propiedad') + ' (copia)';
    campos.destacada = false;
    diff.props[nuevo] = { nueva: true, estado: 'publicada', campos: campos, fotos: (p.__fotos || []).map(recorteFoto) };
    if (!diff.props[nuevo].fotos.length) delete diff.props[nuevo].fotos;
    guardarDiff();
    refrescar();
    toast('Se duplicó «' + (texto(p.titulo) || id) + '». La copia es una propiedad nueva.', 'ok');
  }

  function eliminarProp(id) {
    var p = buscar(id);
    if (!p) return;
    if (baseDe(id) && diff.eliminadas.indexOf(id) < 0) diff.eliminadas.push(id);
    delete diff.props[id];
    guardarDiff();
    refrescar();
    toast('Se quitó «' + (texto(p.titulo) || id) + '». Podés recuperarla con «Restaurar demo».', 'info');
  }

  function restaurarDemo() {
    diff = { props: {}, eliminadas: [], seq: 0 };
    try { localStorage.removeItem(CLAVE_DATOS); } catch (err) { /* nada que limpiar */ }
    refrescar();
    toast('Se restauraron las ' + (datosBase || []).length + ' propiedades de demostración.', 'ok');
  }

  /* ── Fotos: se achican en el navegador antes de guardar ─ */
  function botonFoto(titulo, idIcono, deshabilitado, fn) {
    var b = el('button', { type: 'button', title: titulo, 'aria-label': titulo, onclick: fn }, [icono(idIcono)]);
    if (deshabilitado) b.disabled = true;
    return b;
  }

  function renderFotos() {
    var grid = $('#photoGrid');
    var info = $('#photosInfo');
    grid.textContent = '';

    if (!fotosEdit.length) {
      info.hidden = true;
      return;
    }
    info.hidden = false;
    info.textContent = fotosEdit.length + ' de ' + MAX_FOTOS + ' fotos · la primera es la portada';

    fotosEdit.forEach(function (f, i) {
      var img = el('img', { src: f.src, alt: f.nombre ? f.nombre : 'Foto ' + (i + 1), loading: 'lazy' });
      img.addEventListener('error', function () {
        if (img.getAttribute('src') !== FOTO_FALLBACK) img.setAttribute('src', FOTO_FALLBACK);
      });
      var item = el('div', { class: 'photo-item' + (i === 0 ? ' is-cover' : '') }, [
        img,
        i === 0 ? el('span', { class: 'photo-badge', text: 'Portada' }) : null,
        el('div', { class: 'photo-tools' }, [
          botonFoto('Mover a la izquierda', 'i-left', i === 0, function () { moverFoto(i, -1); }),
          botonFoto('Mover a la derecha', 'i-right', i === fotosEdit.length - 1, function () { moverFoto(i, 1); }),
          botonFoto('Usar como portada', 'i-image', i === 0, function () { portadaFoto(i); }),
          botonFoto('Quitar foto', 'i-trash', false, function () { quitarFoto(i); })
        ])
      ]);
      grid.appendChild(item);
    });
  }

  function moverFoto(i, delta) {
    var j = i + delta;
    if (j < 0 || j >= fotosEdit.length) return;
    var f = fotosEdit[i];
    fotosEdit[i] = fotosEdit[j];
    fotosEdit[j] = f;
    renderFotos();
  }

  function portadaFoto(i) {
    if (i <= 0 || i >= fotosEdit.length) return;
    var f = fotosEdit.splice(i, 1)[0];
    fotosEdit.unshift(f);
    renderFotos();
  }

  function quitarFoto(i) {
    if (i < 0 || i >= fotosEdit.length) return;
    fotosEdit.splice(i, 1);
    renderFotos();
  }

  /* "2,4 MB → 318 KB (−87 %)": lo que pesaba el archivo y lo que pesa ya achicado. */
  function renderPesos() {
    var caja = $('#photoWeights');
    caja.textContent = '';
    if (!pesosFotos.length) {
      caja.hidden = true;
      $('#photoNote').hidden = true;
      return;
    }
    caja.hidden = false;
    $('#photoNote').hidden = false;
    pesosFotos.forEach(function (f) {
      var ahorro = f.original > 0 && f.final > 0 ? Math.round((1 - f.final / f.original) * 100) : null;
      var detalle = peso(f.original) + ' → ' + peso(f.final) + (ahorro === null ? '' : ' (−' + ahorro + ' %)');
      caja.appendChild(el('span', {}, [
        el('span', { text: texto(f.nombre) || 'foto' }),
        el('b', { text: detalle })
      ]));
    });
  }

  function agregarFotos(archivos) {
    var pendientes = Array.prototype.slice.call(archivos || []);
    if (!pendientes.length) return;

    var lugar = MAX_FOTOS - fotosEdit.length;
    if (lugar <= 0) {
      $('#fFotos').value = '';
      toast('Ya hay ' + MAX_FOTOS + ' fotos. Quitá alguna para agregar otra.', 'error');
      return;
    }
    if (pendientes.length > lugar) {
      toast('Se agregaron ' + lugar + ' de ' + pendientes.length + ': el máximo es ' + MAX_FOTOS + ' fotos.', 'info');
      pendientes = pendientes.slice(0, lugar);
    }

    var cadena = Promise.resolve();
    pendientes.forEach(function (file) {
      cadena = cadena.then(function () {
        return achicarImagen(file).then(function (res) {
          fotosEdit.push(res);
          pesosFotos.push({ nombre: file.name, original: file.size, final: res.pesoFinal });
          renderFotos();
          renderPesos();
        }).catch(function (err) {
          toast('«' + file.name + '»: ' + (err && err.message ? err.message : 'no se pudo procesar.'), 'error');
        });
      });
    });
    cadena.then(function () {
      $('#fFotos').value = '';
    });
  }

  /* Achica la foto a 1600 px de ancho (JPEG 0.8) y arma la miniatura de 400 px (JPEG 0.6)
     que es la que se guarda en este navegador. Devuelve el peso original y el final. */
  function achicarImagen(file) {
    return new Promise(function (resolve, reject) {
      if (!window.FileReader || !window.Image) { reject(new Error('este navegador no permite procesar imágenes.')); return; }
      var lector = new FileReader();
      lector.onerror = function () { reject(new Error('no se pudo leer el archivo.')); };
      lector.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('el archivo no es una imagen válida.')); };
        img.onload = function () {
          try {
            var anchoOrig = img.naturalWidth || img.width;
            var altoOrig = img.naturalHeight || img.height;
            var escala = Math.min(1, FOTO_ANCHO / anchoOrig);
            var ancho = Math.max(1, Math.round(anchoOrig * escala));
            var alto = Math.max(1, Math.round(altoOrig * escala));

            var lienzo = document.createElement('canvas');
            lienzo.width = ancho;
            lienzo.height = alto;
            var ctx = lienzo.getContext('2d');
            if (!ctx) throw new Error('este navegador no permite procesar imágenes.');
            ctx.drawImage(img, 0, 0, ancho, alto);

            var escalaMini = Math.min(1, MINI_ANCHO / ancho);
            var mini = document.createElement('canvas');
            mini.width = Math.max(1, Math.round(ancho * escalaMini));
            mini.height = Math.max(1, Math.round(alto * escalaMini));
            var ctxMini = mini.getContext('2d');
            if (!ctxMini) throw new Error('este navegador no permite procesar imágenes.');
            ctxMini.drawImage(lienzo, 0, 0, mini.width, mini.height);
            var miniatura = mini.toDataURL('image/jpeg', MINI_CALIDAD);

            var listo = function (bytes) {
              resolve({
                src: miniatura, ancho: ancho, alto: alto, nombre: file.name,
                pesoOriginal: file.size,
                pesoFinal: bytes > 0 ? bytes : pesoDeDataURL(lienzo.toDataURL('image/jpeg', FOTO_CALIDAD))
              });
            };
            if (lienzo.toBlob) {
              lienzo.toBlob(function (blob) { listo(blob ? blob.size : 0); }, 'image/jpeg', FOTO_CALIDAD);
            } else {
              listo(0);
            }
          } catch (err) {
            reject(err);
          }
        };
        img.src = String(lector.result);
      };
      lector.readAsDataURL(file);
    });
  }

  /* Peso aproximado de un data URL base64 (3 bytes por cada 4 caracteres). */
  function pesoDeDataURL(dataUrl) {
    var i = String(dataUrl).indexOf(',');
    if (i < 0) return 0;
    return Math.round((dataUrl.length - i - 1) * 0.75);
  }

  /* ── Rendimiento: métricas de demostración ───────────────
     Los números son siempre los mismos para la misma propiedad (hash del id + título),
     así el panel no "baila" entre recargas y no hace falta ningún backend. */
  function semilla(txt) {
    var h = 2166136261;
    for (var i = 0; i < txt.length; i++) {
      h ^= txt.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /* Valor entre 0 y 1, estable para el mismo par (semilla, n). */
  function azar(sem, n) {
    var x = Math.sin(sem * 0.000113 + (n + 1) * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }

  /* Reparte un total entero en DIAS días con pesos estables. */
  function repartir(total, sem, dias) {
    if (total <= 0) return new Array(dias).fill(0);
    var pesos = [], suma = 0, i;
    for (i = 0; i < dias; i++) {
      var w = 0.55 + azar(sem, i) * 0.9;
      if (i % 7 === 5 || i % 7 === 6) w *= 0.78;      /* fines de semana más flojos */
      pesos.push(w);
      suma += w;
    }
    var salida = [], acumulado = 0;
    for (i = 0; i < dias; i++) {
      var v = Math.round(total * pesos[i] / suma);
      salida.push(v);
      acumulado += v;
    }
    var resto = total - acumulado, vueltas = 0;
    while (resto !== 0 && vueltas < dias * 4) {
      var k = vueltas % dias;
      if (resto > 0) { salida[k] += 1; resto -= 1; }
      else if (salida[k] > 0) { salida[k] -= 1; resto += 1; }
      vueltas += 1;
    }
    return salida;
  }

  /* Reparte un total siguiendo la forma de otra serie (las consultas siguen a las visitas). */
  function repartirSegun(total, serie) {
    var suma = serie.reduce(function (a, b) { return a + b; }, 0);
    if (total <= 0 || suma <= 0) return serie.map(function () { return 0; });
    var salida = serie.map(function (v) { return Math.min(v, Math.round(total * v / suma)); });
    var resto = total - salida.reduce(function (a, b) { return a + b; }, 0), vueltas = 0;
    while (resto > 0 && vueltas < serie.length * 6) {
      var i = vueltas % serie.length;
      if (salida[i] < serie[i]) { salida[i] += 1; resto -= 1; }
      vueltas += 1;
    }
    return salida;
  }

  function fechasSerie() {
    var salida = [], hoy = new Date();
    for (var i = DIAS - 1; i >= 0; i--) {
      var d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - i);
      salida.push(d.getDate() + '/' + (d.getMonth() + 1));
    }
    return salida;
  }

  function barraPath(x, y, w, h, r) {
    var rr = Math.min(r, w / 2, Math.max(0, h));
    return 'M' + x + ' ' + (y + h) + 'V' + (y + rr) + 'Q' + x + ' ' + y + ' ' + (x + rr) + ' ' + y
      + 'H' + (x + w - rr) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + rr) + 'V' + (y + h) + 'Z';
  }

  function uno(v) { return Math.round(v * 10) / 10; }

  function metricasDe(p) {
    var sem = semilla(texto(p.id) + '|' + texto(p.titulo) + '|' + texto(p.barrio));
    var factor = p.destacada ? 1.35 : 1;
    if (p.estado === 'reservada') factor *= 0.85;
    if (p.estado === 'vendida') factor *= 0.55;

    var vistas = Math.round((VISTAS_MIN + azar(sem, 0) * (VISTAS_MAX - VISTAS_MIN)) * factor);
    vistas = Math.max(VISTAS_MIN, Math.min(Math.round(VISTAS_MAX * 1.4), vistas));

    var clics = Math.min(vistas, Math.round(azar(sem, 1) * CLICS_MAX));
    var diasVistas = repartir(vistas, sem + 7, DIAS);
    var diasClics = repartirSegun(clics, diasVistas);
    var dias = diasVistas.map(function (v, i) { return { vistas: v, clics: diasClics[i] }; });
    var tasa = vistas > 0 ? clics / vistas : 0;

    return { vistas: vistas, clics: clics, tasa: tasa, caliente: tasa > TASA_CALIENTE, dias: dias };
  }

  /* Arma las métricas de todas las propiedades y el total del sitio. */
  function calcularAnalitica() {
    var porId = {}, total = { vistas: 0, clics: 0, tasa: 0, dias: [] };
    var i;
    for (i = 0; i < DIAS; i++) total.dias.push({ vistas: 0, clics: 0 });

    lista.forEach(function (p) {
      var m = metricasDe(p);
      porId[p.id] = m;
      total.vistas += m.vistas;
      total.clics += m.clics;
      m.dias.forEach(function (d, k) {
        total.dias[k].vistas += d.vistas;
        total.dias[k].clics += d.clics;
      });
    });
    total.tasa = total.vistas > 0 ? total.clics / total.vistas : 0;
    return { porId: porId, total: total };
  }

  function renderKpis(a) {
    var activas = lista.filter(function (p) { return p.estado !== 'vendida'; }).length;
    $('#kpiVistas').textContent = fmtNumero(a.total.vistas);
    $('#kpiClics').textContent = fmtNumero(a.total.clics);
    $('#kpiTasa').textContent = a.total.vistas ? fmtNumero(a.total.tasa * 100, 1) + ' %' : '—';
    $('#kpiActivas').textContent = fmtNumero(activas);
    $('#kpiActivasSub').textContent = 'Publicadas y reservadas · ' + fmtNumero(lista.length - activas) + ' fuera de publicación';
  }

  function renderPerfSel() {
    var sel = $('#perfSel');
    var actual = sel.value;
    sel.textContent = '';
    sel.appendChild(el('option', { value: '', text: 'Todas las propiedades' }));
    lista.forEach(function (p) {
      sel.appendChild(el('option', { value: p.id, text: texto(p.titulo) || p.id }));
    });
    sel.value = actual && buscar(actual) ? actual : '';
  }

  function svgEl(tag, attrs) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    });
    return n;
  }

  /* Gráfico de barras (visitas) + línea (consultas) hecho a mano en SVG.
     Misma escala por día para las dos series: las consultas nunca superan a las visitas. */
  function renderChart(a) {
    var wrap = $('#chartWrap');
    var id = $('#perfSel').value;
    var m = id && a.porId[id] ? a.porId[id] : a.total;
    var serie = m.dias;
    wrap.textContent = '';

    var nombre = id && buscar(id) ? (texto(buscar(id).titulo) || id) : 'Todas las propiedades';
    $('#chartSub').textContent = nombre + ' · ' + fmtNumero(m.vistas) + ' visitas y ' + fmtNumero(m.clics) + ' consultas en ' + DIAS + ' días';

    if (!serie.length || m.vistas <= 0) {
      wrap.appendChild(el('p', { class: 'chart-empty', text: 'Todavía no hay datos para graficar.' }));
      return;
    }

    var W = 720, H = 280, x0 = 46, x1 = 686, y0 = 16, y1 = 244;
    var maxV = Math.max.apply(null, serie.map(function (d) { return d.vistas; })) || 1;
    var maxC = Math.max.apply(null, serie.map(function (d) { return d.clics; })) || 0;
    var svg = svgEl('svg', {
      viewBox: '0 0 ' + W + ' ' + H,
      role: 'img',
      'aria-label': 'Visitas y consultas por día en los últimos ' + DIAS + ' días'
    });

    /* Grilla y escala de visitas (eje izquierdo). */
    for (var g = 0; g <= 4; g++) {
      var yG = y1 - (y1 - y0) * g / 4;
      svg.appendChild(svgEl('line', { x1: x0, y1: uno(yG), x2: x1, y2: uno(yG), class: 'grid-line' }));
      var tG = svgEl('text', { x: x0 - 8, y: uno(yG + 4), 'text-anchor': 'end', class: 'axis-txt' });
      tG.textContent = fmtNumero(Math.round(maxV * g / 4));
      svg.appendChild(tG);
    }

    /* Escala de consultas (eje derecho): solo el tope y el cero. */
    if (maxC > 0) {
      [[maxC, y0], [0, y1]].forEach(function (par) {
        var t = svgEl('text', { x: x1 + 8, y: uno(par[1] + 4), 'text-anchor': 'start', class: 'axis-txt axis-txt-clics' });
        t.textContent = fmtNumero(par[0]);
        svg.appendChild(t);
      });
    }

    var fechas = fechasSerie();
    var slot = (x1 - x0) / DIAS;
    var barW = Math.min(28, slot * 0.5);

    serie.forEach(function (d, i) {
      var cx = x0 + slot * (i + 0.5);
      var yBase = y1 - (d.vistas / maxV) * (y1 - y0);
      var col = svgEl('g', { class: 'chart-col' });
      var tip = svgEl('title');
      tip.textContent = fechas[i] + ': ' + d.vistas + ' visitas · ' + d.clics + ' consultas';
      col.appendChild(tip);
      if (d.vistas > 0) {
        col.appendChild(svgEl('path', {
          d: barraPath(uno(cx - barW / 2), uno(yBase), uno(barW), uno(y1 - yBase), 4),
          class: 'bar-vistas'
        }));
      }
      svg.appendChild(col);

      if (i % 2 === 0 || i === DIAS - 1) {
        var t = svgEl('text', { x: uno(cx), y: y1 + 22, 'text-anchor': 'middle', class: 'axis-txt' });
        t.textContent = fechas[i];
        svg.appendChild(t);
      }
    });

    /* Línea de consultas por encima de las barras. */
    if (maxC > 0) {
      var puntos = serie.map(function (d, i) {
        var cx = x0 + slot * (i + 0.5);
        return uno(cx) + ',' + uno(y1 - (d.clics / maxC) * (y1 - y0));
      });
      svg.appendChild(svgEl('polyline', { points: puntos.join(' '), class: 'line-clics' }));
      serie.forEach(function (d, i) {
        var cx = x0 + slot * (i + 0.5);
        svg.appendChild(svgEl('circle', {
          cx: uno(cx), cy: uno(y1 - (d.clics / maxC) * (y1 - y0)), r: 3, class: 'dot-clics'
        }));
      });
    }

    wrap.appendChild(svg);
  }

  /* Top 5 por visitas y top 5 por consultas. */
  function renderRanks(a) {
    var porVistas = lista.slice().sort(function (x, y) { return a.porId[y.id].vistas - a.porId[x.id].vistas; }).slice(0, 5);
    var porClics = lista.slice().sort(function (x, y) {
      return (a.porId[y.id].clics - a.porId[x.id].clics) || (a.porId[y.id].vistas - a.porId[x.id].vistas);
    }).slice(0, 5);
    pintarRank($('#rankVistas'), porVistas, a, 'vistas', 'visitas');
    pintarRank($('#rankClics'), porClics, a, 'clics', 'consultas');
  }

  function pintarRank(contenedor, props, a, campo, unidad) {
    contenedor.textContent = '';
    if (!props.length) {
      contenedor.appendChild(el('p', { class: 'rank-empty', text: 'Sin datos para mostrar todavía.' }));
      return;
    }
    var max = Math.max.apply(null, props.map(function (p) { return a.porId[p.id][campo]; })) || 1;
    props.forEach(function (p) {
      var v = a.porId[p.id][campo];
      contenedor.appendChild(el('div', { class: 'rank-item' }, [
        el('div', { class: 'rank-top' }, [
          el('span', { class: 'rank-name', text: texto(p.titulo) || p.id }),
          el('span', { class: 'rank-val', text: fmtNumero(v) + ' ' + unidad })
        ]),
        el('div', { class: 'rank-track' }, [
          el('i', { class: 'rank-fill', style: 'width:' + Math.max(4, Math.round(v / max * 100)) + '%' })
        ])
      ]));
    });
  }

  /* Tabla de detalle: una fila por propiedad, ordenada por visitas. */
  function renderDetalle(a) {
    var cuerpo = $('#detailBody');
    cuerpo.textContent = '';
    var props = lista.slice().sort(function (x, y) { return a.porId[y.id].vistas - a.porId[x.id].vistas; });

    if (!props.length) {
      cuerpo.appendChild(el('tr', {}, [
        el('td', { colspan: '4', class: 'rank-empty', text: 'No hay propiedades cargadas.' })
      ]));
      return;
    }

    props.forEach(function (p) {
      var m = a.porId[p.id];
      var img = el('img', { src: portada(p), alt: '', loading: 'lazy' });
      img.addEventListener('error', function () {
        if (img.getAttribute('src') !== FOTO_FALLBACK) img.setAttribute('src', FOTO_FALLBACK);
      });

      var nombre = el('strong', { text: texto(p.titulo) || p.id });
      if (m.caliente) {
        nombre.appendChild(el('span', { class: 'tag-hot', title: 'Más de ' + Math.round(TASA_CALIENTE * 100) + ' % de consultas sobre visitas' }, [icono('i-fire'), 'Caliente']));
      }
      var sub = [texto(p.tipo), texto(p.barrio), ESTADO_TXT[p.estado] || 'Publicada'].filter(Boolean).join(' · ');

      cuerpo.appendChild(el('tr', {}, [
        el('td', {}, [
          el('div', { class: 'prop-cell' }, [img, el('div', {}, [nombre, el('span', { text: sub })])])
        ]),
        el('td', { class: 'num', text: fmtNumero(m.vistas) }),
        el('td', { class: 'num', text: fmtNumero(m.clics) }),
        el('td', { class: 'num', text: fmtNumero(m.tasa * 100, 1) + ' %' })
      ]));
    });
  }

  function renderRendimiento() {
    var a = calcularAnalitica();
    renderKpis(a);
    renderPerfSel();
    renderChart(a);
    renderRanks(a);
    renderDetalle(a);
  }

  /* ── Publicar cambios: descarga de propiedades.js ────── */
  function cadena(v) {
    return "'" + String(v)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\r/g, '\\r')
      .replace(/\n/g, '\\n')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029') + "'";
  }

  function numeroLiteral(v) {
    var n = aNumero(v);
    return n === null ? 'null' : String(n);
  }

  function booleano(v) { return v ? 'true' : 'false'; }

  /* Mismo orden de campos y misma forma que propiedades.js, para que el archivo se lea igual. */
  function objetoExport(p) {
    var l = [];
    var l1 = [
      'id: ' + cadena(p.id),
      'tipo: ' + cadena(p.tipo || 'Departamento'),
      'operacion: ' + cadena(p.operacion || 'venta'),
      'barrio: ' + cadena(p.barrio || '')
    ];
    if (texto(p.barrio_slug)) l1.push('barrio_slug: ' + cadena(p.barrio_slug));
    l.push('    ' + l1.join(', ') + ',');
    l.push('    destacada: ' + booleano(p.destacada) + ',');

    var l3 = [];
    if (texto(p.direccion)) l3.push('direccion: ' + cadena(p.direccion));
    l3.push('precio: ' + numeroLiteral(p.precio));
    l3.push('moneda: ' + cadena(p.moneda || 'USD'));
    l3.push('expensas: ' + numeroLiteral(p.expensas));
    l.push('    ' + l3.join(', ') + ',');

    l.push('    ambientes: ' + numeroLiteral(p.ambientes) + ', dormitorios: ' + numeroLiteral(p.dormitorios)
      + ', banios: ' + numeroLiteral(p.banios) + ', m2: ' + numeroLiteral(p.m2)
      + ', antiguedad: ' + numeroLiteral(p.antiguedad) + ',');
    l.push('    apto_credito: ' + booleano(p.apto_credito) + ', cochera: ' + booleano(p.cochera) + ',');
    l.push('    titulo: ' + cadena(p.titulo || '') + ', badge: ' + cadena(p.badge || '') + ',');
    l.push('    descripcion: ' + cadena(p.descripcion || '') + ',');

    var tags = Array.isArray(p.tags) ? p.tags.map(cadena) : [];
    l.push('    tags: [' + tags.join(', ') + '],');
    l.push('    wa: ' + cadena(texto(p.wa) || linkWhatsApp(p)) + ',');

    var lFoto = [];
    if (texto(p.carpeta)) {
      lFoto.push('carpeta: ' + cadena(p.carpeta));
      lFoto.push('fotos: ' + (Math.round(aNumero(p.fotos) || 0) || 0));
      if (aNumero(p.w)) lFoto.push('w: ' + Math.round(aNumero(p.w)));
      if (aNumero(p.h)) lFoto.push('h: ' + Math.round(aNumero(p.h)));
    }
    if (p.estado && p.estado !== 'publicada') lFoto.push('estado: ' + cadena(p.estado));

    if (lFoto.length) l.push('    ' + lFoto.join(', '));
    else l[l.length - 1] = l[l.length - 1].replace(/,$/, '');

    return '  {\n' + l.join('\n') + '\n  }';
  }

  function textoPublicable() {
    var publicables = lista.filter(function (p) { return p.estado !== 'vendida'; });
    var cabecera = [
      '/* Avisos publicados. Un objeto por propiedad:',
      '   - destacada: true  → se muestra en la portada (index.html) y también en el listado completo.',
      '   - destacada: false → se muestra solo en el listado completo (/propiedades).',
      "   - estado: 'reservada' → sigue publicada, marcada como reservada.",
      '   - carpeta: ruta de fotos relativa a la raíz del sitio (01.jpg, 02.jpg, …) · fotos: cantidad de fotos disponibles.',
      '',
      '   Generado por el panel de administración (demo) el ' + new Date().toLocaleDateString('es-AR') + '.',
      '   Las propiedades vendidas no se incluyen y las fotos agregadas desde el panel no se exportan.',
      '*/',
      'window.PROPIEDADES = ['
    ].join('\n');
    return {
      publicables: publicables,
      contenido: cabecera + '\n' + publicables.map(objetoExport).join(',\n') + '\n];\n'
    };
  }

  function publicar() {
    if (!datosBase) { toast('No se encontró ../propiedades.js: no hay datos para publicar.', 'error'); return; }
    var r = textoPublicable();
    if (!r.publicables.length) {
      toast('No hay propiedades publicables: todas están como vendidas.', 'error');
      return;
    }

    var blob = new Blob([r.contenido], { type: 'text/javascript;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'propiedades.js';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);

    var ocultas = lista.length - r.publicables.length;
    toast('Se descargó propiedades.js con ' + r.publicables.length + ' propiedades'
      + (ocultas ? ' (' + ocultas + ' vendidas quedaron afuera)' : '')
      + '. Reemplazá el archivo del sitio para publicar.', 'ok');
  }

  /* ── Arranque ────────────────────────────────────────── */
  function init() {
    toasts = $('#toasts');
    dlg = $('#propDialog');
    form = $('#propForm');

    cargarDiff();

    var fuente = window.PROPIEDADES;
    datosBase = Array.isArray(fuente)
      ? clonar(fuente).filter(function (p) { return p && typeof p === 'object' && texto(p.id); })
      : null;
    $('#alertDatos').hidden = !!datosBase;

    /* Sesión */
    $('#loginForm').addEventListener('submit', entrar);
    ['#loginUsuario', '#loginClave'].forEach(function (sel) {
      $(sel).addEventListener('input', function () { $('#loginError').hidden = true; });
    });
    $('#btnSalir').addEventListener('click', salir);

    /* Navegación */
    $$('.side-link').forEach(function (b) {
      b.addEventListener('click', function () { cambiarVista(b.getAttribute('data-view')); });
    });

    /* Listado */
    $('#fBuscar').addEventListener('input', renderLista);
    $('#fEstado').addEventListener('change', renderLista);
    $('#fOperacion').addEventListener('change', renderLista);
    $('#btnLimpiarFiltros').addEventListener('click', limpiarFiltros);
    $('#btnNueva').addEventListener('click', function () { abrirDialogo(); });
    $('#btnRestaurar').addEventListener('click', function (ev) {
      confirmarEnBoton(ev.currentTarget, '¿Restaurar todo?', restaurarDemo);
    });
    $('#btnPublicar').addEventListener('click', publicar);

    /* Rendimiento: cambiar la propiedad del gráfico */
    $('#perfSel').addEventListener('change', function () {
      if (vista === 'rendimiento') renderRendimiento();
    });

    /* Modal */
    form.addEventListener('submit', guardarFormulario);
    $('#dlgCerrar').addEventListener('click', cerrarDialogo);
    $('#dlgCancelar').addEventListener('click', cerrarDialogo);
    $('#fBarrio').addEventListener('change', sincronizarBarrio);
    form.addEventListener('input', function (ev) {
      if (ev.target && ev.target.id) limpiarErrorDe(ev.target.id);
    });
    form.addEventListener('change', function (ev) {
      if (ev.target && ev.target.id) limpiarErrorDe(ev.target.id);
    });
    $('#fFotos').addEventListener('change', function (ev) {
      agregarFotos(ev.target.files);
    });
    /* Clic fuera del cuadro (en el fondo del <dialog>): cerrar. */
    dlg.addEventListener('click', function (ev) {
      if (ev.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      var dentro = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
      if (!dentro) cerrarDialogo();
    });

    cambiarVista('propiedades');
    leerSesion();
    if (sesion) mostrarPanel();
    else {
      mostrarLogin();
      $('#loginUsuario').focus();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
