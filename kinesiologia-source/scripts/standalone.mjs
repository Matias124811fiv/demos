/**
 * Genera una copia "todo en uno" del sitio ya compilado:
 *
 *     dist/kinesiologia-palermo.html
 *
 * Un único archivo con el CSS y el JS incrustados que se abre con doble clic
 * (protocolo file://) y no necesita servidor ni Node.
 *
 * Corre al final de `npm run build`, después de scripts/prerender.mjs: necesita
 * `dist/index.html` ya prerenderizado para que el contenido esté en el HTML.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, copyFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(raiz, 'dist')
const htmlPath = join(dist, 'index.html')
const assetsDir = join(dist, 'assets')

if (!existsSync(htmlPath)) {
  throw new Error('No existe dist/index.html: corré "npm run build" antes de generar la versión de un archivo.')
}

const archivos = readdirSync(assetsDir)
const cssNombre = archivos.find((f) => f.endsWith('.css'))
const jsNombre = archivos.find((f) => f.endsWith('.js'))

if (!cssNombre || !jsNombre) {
  throw new Error('No encontré el CSS o el JS compilado en dist/assets.')
}

const css = readFileSync(join(assetsDir, cssNombre), 'utf8')
const js = readFileSync(join(assetsDir, jsNombre), 'utf8')

// Si el bundle trajera "</script" o el CSS "</style", al incrustarlos cerrarían la
// etiqueta antes de tiempo. Vite no lo genera, pero conviene fallar ruidosamente.
if (/<\/script/i.test(js) || /<\/style/i.test(css)) {
  throw new Error('El bundle contiene "</script" o "</style": no se puede incrustar tal cual.')
}

let html = readFileSync(htmlPath, 'utf8')

function quitar(buscar, descripcion) {
  if (!html.includes(buscar)) {
    throw new Error(`No encontré ${descripcion} en dist/index.html. ¿Cambió el formato del build?`)
  }
  html = html.replace(buscar, () => '')
}

// Sacamos las etiquetas con las rutas absolutas de /assets...
quitar(`<link rel="stylesheet" crossorigin href="/assets/${cssNombre}">`, 'la hoja de estilos compilada')
quitar(`<script type="module" crossorigin src="/assets/${jsNombre}"></script>`, 'el bundle de JavaScript')

// ...y las volvemos a poner incrustadas: el CSS en el <head> y el JS al final del
// <body>, como script clásico (un type="module" no carga desde file:// por CORS).
if (!html.includes('</head>') || !html.includes('</body>')) {
  throw new Error('dist/index.html no tiene </head> o </body>: no puedo incrustar los assets.')
}

html = html
  .replace('</head>', () => `  <style>\n${css}\n  </style>\n  </head>`)
  .replace('</body>', () => `  <script>\n${js}\n  </script>\n  </body>`)

// Rutas relativas para que el favicon y el manifest funcionen desde el disco.
html = html
  .replace('href="/favicon.svg"', 'href="favicon.svg"')
  .replace('href="/site.webmanifest"', 'href="site.webmanifest"')

// Los logos de obras sociales son archivos de `public/logos/`: los incrustamos como
// data URI para que el archivo único también los muestre abriéndolo desde el disco.
const logosDir = join(dist, 'logos')
const mimesImagen = {
  png: 'image/png',
  svg: 'image/svg+xml',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
}

let logosEmbebidos = 0

if (existsSync(logosDir)) {
  for (const nombre of readdirSync(logosDir)) {
    const mime = mimesImagen[nombre.split('.').pop().toLowerCase()]
    if (!mime) continue
    const datos = readFileSync(join(logosDir, nombre)).toString('base64')
    const ruta = `/logos/${nombre}`
    if (!html.includes(ruta)) continue
    html = html.replaceAll(ruta, `data:${mime};base64,${datos}`)
    logosEmbebidos += 1
  }
}

if (html.includes('/logos/')) {
  throw new Error('Quedaron referencias a /logos/ sin embeber: revisá public/logos y los nombres en ObraSocialLogo.jsx.')
}

const salida = join(dist, 'kinesiologia-palermo.html')
writeFileSync(salida, html, 'utf8')

// Copia de conveniencia en la raíz del proyecto (está en .gitignore): así se abre
// con doble clic sin tener que entrar a dist/.
const atajo = join(raiz, 'demo.html')
copyFileSync(salida, atajo)

const kb = (n) => `${(n / 1024).toFixed(0)} kB`
console.log('✓ Versión de un solo archivo lista')
console.log(`  logos embebidos: ${logosEmbebidos}`)
console.log(`  dist/kinesiologia-palermo.html  ${kb(statSync(salida).size)}`)
console.log(`  demo.html (raíz)                ${kb(statSync(atajo).size)} — doble clic y listo`)
