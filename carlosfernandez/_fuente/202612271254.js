// descargar-fotos.mjs  (v2 — galería completa)  →  node descargar-fotos.mjs
// Node 18+, sin dependencias. Salida: ./fotos/{venta|alquiler}/<id>-<barrio>-<tipo>-<amb>/01.jpg …

import { mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';

const DEST   = 'fotos';
const FORZAR = false;        // true = vuelve a bajar todo
const PAUSA  = 250;          // ms entre fotos
const BASE   = 'https://www.argenprop.com';

const HEADERS = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
  referer: 'https://www.argenprop.com/',
  accept: 'text/html,image/avif,image/webp,image/jpeg,*/*',
  // Si el endpoint devolviera 403, pegá acá la cookie de argenprop.com (DevTools → Network → cualquier request → Request Headers → cookie):
  // cookie: 'ACA_TU_COOKIE',
};

// [id, operación, tipo, barrio, precio, moneda, ambientes]
const AVISOS = [
  ['17468082','venta','depto','Liniers',78000,'USD',3],
  ['20357264','venta','depto','Flores',70000,'USD',2],
  ['20552537','venta','depto','Liniers',70000,'USD',3],
  ['18734269','venta','casa','Liniers',150000,'USD',4],
  ['13062672','venta','casa','Liniers',200000,'USD',5],
  ['21033231','venta','casa','Liniers',230000,'USD',4],
  ['18607506','venta','casa','Liniers',280000,'USD',4],
  ['18607507','venta','terreno','Liniers',280000,'USD',0],
  ['18628089','alquiler','depto','Floresta',1000000,'ARS',4],
  ['21019246','alquiler','depto','Liniers',750000,'ARS',2],
  ['20881568','alquiler','depto','Liniers',700000,'ARS',2],
  ['20892717','alquiler','depto','Liniers',680000,'ARS',1],
  ['19459535','alquiler','depto','Liniers',400000,'ARS',2],
  ['18314734','alquiler','galpon','Villa Santa Rita',3500,'USD',0],
];

const slug   = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const dormir = ms => new Promise(r => setTimeout(r, ms));
const existe = async p => { try { await stat(p); return true; } catch { return false; } };

async function texto(url) {
  for (let i = 1; i <= 3; i++) {
    try {
      const r = await fetch(url, { headers: HEADERS });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    } catch (e) { if (i === 3) throw e; await dormir(700 * i); }
  }
}

async function bajar(url, destino) {
  for (let i = 1; i <= 3; i++) {
    try {
      const r = await fetch(url, { headers: HEADERS });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 5000) throw new Error('archivo inválido (' + buf.length + ' bytes)');
      await writeFile(destino, buf);
      return buf.length;
    } catch (e) { if (i === 3) throw e; await dormir(800 * i); }
  }
}

const manifest = [];
let ok = 0, saltadas = 0, bytes = 0;
const fallos = [];

for (const [i, a] of AVISOS.entries()) {
  const [id, op, tipo, barrio, precio, moneda, amb] = a;
  const carpeta = path.join(DEST, op, `${id}-${slug(barrio)}-${tipo}${amb ? '-' + amb + 'amb' : ''}`);
  await mkdir(carpeta, { recursive: true });

  // 1) galería completa del aviso
  let urls = [];
  try {
    const html = await texto(`${BASE}/aviso/gallerypartial?idAviso=${id}&tipo=fotos`);
    urls = [...new Set(
      (html.match(/static-content\/[0-9]+_?[a-z]*\/[a-f0-9-]+(?:_u_[a-z]+)?\.jpg/g) || [])
        .map(u => u.replace(/_u_[a-z]+/, ''))
    )].map(u => u.startsWith('http') ? u : BASE + '/' + u);
  } catch (e) {
    console.log(`   ! no pude leer la galería de ${id}: ${e.message}`);
    fallos.push({ id, motivo: e.message });
    continue;
  }

  // 2) descargar
  const archivos = [];
  for (const [k, url] of urls.entries()) {
    const nombre = String(k + 1).padStart(2, '0') + '.jpg';
    const destino = path.join(carpeta, nombre);
    if (!FORZAR && await existe(destino)) { saltadas++; archivos.push(nombre); continue; }
    try { bytes += await bajar(url, destino); ok++; archivos.push(nombre); }
    catch (e) { fallos.push({ url, motivo: e.message }); console.log(`      x ${nombre}: ${e.message}`); }
    await dormir(PAUSA);
  }

  console.log(`[${String(i + 1).padStart(2)}/${AVISOS.length}] ${id} · ${barrio} · ${moneda} ${precio.toLocaleString('es-AR')} → ${archivos.length} fotos`);
  manifest.push({ id, operacion: op, tipo, barrio, precio, moneda, ambientes: amb || null,
    carpeta: carpeta.split(path.sep).join('/'), archivos, urls });
}

await writeFile(path.join(DEST, 'manifest.json'), JSON.stringify(manifest, null, 2));

console.log('\n────────────────────────────────────────────');
console.log(`Descargadas: ${ok} · ya existían: ${saltadas} · fallidas: ${fallos.length}`);
console.log(`Peso total: ${(bytes / 1024 / 1024).toFixed(1)} MB · Índice: ${DEST}/manifest.json`);
if (fallos.length) console.log('Fallos:\n' + fallos.map(f => ' - ' + (f.url || f.id) + '  (' + f.motivo + ')').join('\n'));